import "server-only";
import type Stripe from "stripe";
import { escapeHtml, sendEmail } from "./email";
import { formatChf, getShopProduct } from "./shop-products";
import { SHOP_COPY } from "./i18n/shop-copy";
import { takeShopStock } from "./shop-stock";

const OWNER_ADDRESS = "info@zelloo.ch";

function rows(lines: [string, string][]) {
  return lines
    .map(
      ([label, value]) =>
        `<tr><td style="padding:6px 12px 6px 0;color:#71717a;vertical-align:top;">${escapeHtml(label)}</td><td style="padding:6px 0;font-weight:600;">${value}</td></tr>`
    )
    .join("");
}

function wrap(title: string, body: string) {
  return `<!doctype html><html lang="de"><body style="margin:0;padding:0;background:#f4f4f5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#18181b;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f5;padding:24px 12px;"><tr><td align="center"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:16px;padding:32px 24px;"><tr><td><p style="margin:0 0 20px;font-size:22px;font-weight:800;letter-spacing:1px;">ZELLOO</p><h1 style="margin:0 0 16px;font-size:22px;line-height:1.3;">${escapeHtml(title)}</h1>${body}</td></tr></table></td></tr></table></body></html>`;
}

// Sends the internal order mail first (throws, so Stripe retries) and then the customer confirmation.
export async function handleShopOrder(session: Stripe.Checkout.Session) {
  const meta = session.metadata ?? {};
  const product = getShopProduct(meta.product);
  const quantity = Number(meta.quantity);
  if (!product || !Number.isInteger(quantity) || quantity < 1) {
    console.error("Zelloo shop order: invalid metadata", session.id);
    return;
  }

  await takeShopStock(session.id, product, quantity);

  const productName = SHOP_COPY.de.products[product.slug].name;
  const total = formatChf(product.priceCents * quantity);
  const amountPaid = typeof session.amount_total === "number" ? formatChf(session.amount_total) : total;
  const address = `${meta.street}, ${meta.zip} ${meta.city}, Schweiz`;

  const lines: [string, string][] = [
    ["Produkt", `${escapeHtml(productName)} × ${quantity}`],
    ["Bezahlt", escapeHtml(amountPaid)],
    ["Restaurant", escapeHtml(meta.restaurantName ?? "")],
    ["Google-Link", `<a href="${escapeHtml(meta.reviewLink ?? "")}">${escapeHtml(meta.reviewLink ?? "")}</a>`],
    [
      "Logo",
      meta.logoUrl
        ? `<a href="${escapeHtml(meta.logoUrl)}">${escapeHtml(meta.logoUrl)}</a>`
        : "Kein Logo",
    ],
    ["Name", escapeHtml(meta.fullName ?? "")],
    ["E-Mail", escapeHtml(meta.email ?? "")],
    ["Lieferadresse", escapeHtml(address)],
    ["AGB akzeptiert", escapeHtml(meta.termsAccepted ?? "")],
    ["Stripe-Session", escapeHtml(session.id)],
  ];

  const ownerText = lines.map(([label, value]) => `${label}: ${value.replace(/<[^>]+>/g, "")}`).join("\n");
  const ownerSent = await sendEmail({
    to: OWNER_ADDRESS,
    subject: `Neue Shop-Bestellung: ${productName} × ${quantity} (${meta.restaurantName})`,
    html: wrap(
      "Neue Shop-Bestellung",
      `<table role="presentation" cellpadding="0" cellspacing="0" style="font-size:15px;line-height:1.5;">${rows(lines)}</table>`
    ),
    text: ownerText,
  });
  if (!ownerSent) throw new Error("Shop order notification email failed");

  const customerLines: [string, string][] = [
    ["Produkt", `${escapeHtml(productName)} × ${quantity}`],
    ["Bezahlt (Versand inbegriffen)", escapeHtml(amountPaid)],
    ["Lieferadresse", escapeHtml(address)],
  ];

  await sendEmail({
    to: meta.email ?? "",
    subject: "Ihre Zelloo-Bestellung",
    html: wrap(
      "Vielen Dank für Ihre Bestellung",
      `<p style="margin:0 0 16px;font-size:16px;line-height:1.6;">Hallo ${escapeHtml(meta.fullName ?? "")}, wir haben Ihre Bestellung erhalten und fertigen Ihr personalisiertes Produkt an. Die Lieferung dauert ca. 7–10 Werktage.</p><table role="presentation" cellpadding="0" cellspacing="0" style="font-size:15px;line-height:1.5;">${rows(customerLines)}</table><p style="margin:24px 0 0;font-size:14px;line-height:1.6;color:#71717a;">Bei Fragen antworten Sie einfach auf diese E-Mail.<br />Ihr Zelloo-Team</p>`
    ),
    text: [
      `Hallo ${meta.fullName},`,
      "",
      "wir haben Ihre Bestellung erhalten. Die Lieferung dauert ca. 7–10 Werktage.",
      "",
      `Produkt: ${productName} × ${quantity}`,
      `Bezahlt (Versand inbegriffen): ${amountPaid}`,
      `Lieferadresse: ${address}`,
      "",
      "Ihr Zelloo-Team",
    ].join("\n"),
  }).catch((error) => console.error("Zelloo shop customer email error:", error));
}

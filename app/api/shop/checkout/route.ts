import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { stripe } from "../../../../lib/stripe";
import { getSupabaseAdmin } from "../../../../lib/supabase-server";
import { getShopProduct } from "../../../../lib/shop-products";
import { getShopStatus, isShopOpen } from "../../../../lib/shop-stock";
import { SHOP_COPY } from "../../../../lib/i18n/shop-copy";
import {
  MAX_LOGO_BYTES,
  cleanEmail,
  cleanReviewLink,
  cleanSwissZip,
  cleanText,
  detectLogoKind,
} from "../../../../lib/shop-validation";

export const runtime = "nodejs";

const BUCKET = "shop-logos";

function fail(code: string, status = 400) {
  return NextResponse.json({ code }, { status });
}

async function ensureBucket() {
  const admin = getSupabaseAdmin();
  const { data: existing } = await admin.storage.getBucket(BUCKET);
  if (existing) return;
  const { error } = await admin.storage.createBucket(BUCKET, {
    public: true,
    fileSizeLimit: MAX_LOGO_BYTES,
  });
  if (error && !error.message?.toLowerCase().includes("already exists")) throw error;
}

export async function POST(request: Request) {
  try {
    if (!isShopOpen()) return fail("closed", 403);

    const form = await request.formData().catch(() => null);
    if (!form) return fail("invalid_input");

    const product = getShopProduct(form.get("product"));
    if (!product) return fail("invalid_input");

    const quantity = Number(form.get("quantity"));
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > product.maxQuantity) {
      return fail("invalid_input");
    }

    const status = await getShopStatus();
    if (quantity > (status.available[product.slug] ?? 0)) return fail("sold_out", 409);

    if (form.get("terms") !== "true") return fail("terms");

    const restaurantName = cleanText(form.get("restaurantName"), 100);
    const fullName = cleanText(form.get("fullName"), 100);
    const email = cleanEmail(form.get("email"));
    const street = cleanText(form.get("street"), 150);
    const city = cleanText(form.get("city"), 80);
    if (!restaurantName || !fullName || !email || !street || !city) return fail("invalid_input");

    const zip = cleanSwissZip(form.get("zip"));
    if (!zip) return fail("zip");

    const reviewLink = cleanReviewLink(form.get("reviewLink"));
    if (!reviewLink) return fail("review_link");

    let logoUrl = "";
    const logo = form.get("logo");
    const hasLogo = logo instanceof File && logo.size > 0;

    if (!hasLogo && product.logo === "required") return fail("logo_required");

    if (hasLogo) {
      if (logo.size > MAX_LOGO_BYTES) return fail("logo_too_large");
      const bytes = new Uint8Array(await logo.arrayBuffer());
      const kind = detectLogoKind(bytes);
      if (!kind) return fail("logo_invalid");

      await ensureBucket();
      const admin = getSupabaseAdmin();
      const path = `${randomUUID()}.${kind.extension}`;
      const { error: uploadError } = await admin.storage
        .from(BUCKET)
        .upload(path, bytes, { contentType: kind.contentType, upsert: false });
      if (uploadError) {
        console.error("Zelloo shop logo upload error:", uploadError.message);
        return fail("server", 500);
      }
      logoUrl = admin.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
    }

    const productName = SHOP_COPY.de.products[product.slug].name;
    const origin = new URL(request.url).origin;

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      allowed_payment_method_types: ["card", "twint"],
      customer_email: email,
      line_items: [
        {
          price_data: {
            currency: "chf",
            product_data: { name: `Zelloo – ${productName}` },
            unit_amount: product.priceCents,
          },
          quantity,
        },
      ],
      metadata: {
        kind: "shop",
        product: product.slug,
        quantity: String(quantity),
        restaurantName,
        reviewLink,
        logoUrl,
        fullName,
        email,
        street,
        zip,
        city,
        termsAccepted: new Date().toISOString(),
      },
      success_url: `${origin}/shop/danke`,
      cancel_url: `${origin}/shop/${product.slug}`,
    });

    if (!session.url) return fail("server", 500);
    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("Zelloo shop checkout error:", error);
    return fail("server", 500);
  }
}

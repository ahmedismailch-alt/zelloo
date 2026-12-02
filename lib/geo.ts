export type LatLng = { lat: number; lng: number };

export function readLatLng(lat: unknown, lng: unknown): LatLng | null {
  const latNumber = typeof lat === "string" ? Number(lat) : lat;
  const lngNumber = typeof lng === "string" ? Number(lng) : lng;
  if (typeof latNumber !== "number" || typeof lngNumber !== "number") return null;
  if (!Number.isFinite(latNumber) || !Number.isFinite(lngNumber)) return null;
  if (latNumber < -90 || latNumber > 90 || lngNumber < -180 || lngNumber > 180) return null;
  return { lat: latNumber, lng: lngNumber };
}

const EARTH_RADIUS_KM = 6371;

function toRadians(degrees: number) {
  return (degrees * Math.PI) / 180;
}

export function distanceKm(from: LatLng, to: LatLng): number {
  const dLat = toRadians(to.lat - from.lat);
  const dLng = toRadians(to.lng - from.lng);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRadians(from.lat)) * Math.cos(toRadians(to.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * EARTH_RADIUS_KM * Math.asin(Math.sqrt(a));
}

export function formatDistance(km: number): string {
  if (km < 1) return `${Math.max(50, Math.round(km * 10) * 100)} m`;
  if (km < 10) return `${km.toFixed(1)} km`;
  return `${Math.round(km)} km`;
}

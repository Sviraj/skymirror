export function siteUrl() {
  return (
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000")
  );
}

export function whatsappNumber(value = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER) {
  const digits = value?.replace(/\D/g, "") ?? "";
  return digits.length >= 8 && digits.length <= 15 ? digits : null;
}

const mapHosts = ["google.com", "maps.app.goo.gl", "goo.gl"];

// Only https Google Maps links are accepted so a misconfigured value can't inject another scheme.
export function villaMapUrl(value = process.env.NEXT_PUBLIC_MAP_URL) {
  if (!value) return null;
  try {
    const url = new URL(value);
    const host = url.hostname.replace(/^www\./, "");
    const allowed = mapHosts.some(
      (item) => host === item || host.endsWith(`.${item}`),
    );
    return url.protocol === "https:" && allowed ? url.toString() : null;
  } catch {
    return null;
  }
}

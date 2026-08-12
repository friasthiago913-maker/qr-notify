// api/ig.js
// Este endpoint recibe la visita del QR, manda una notificación push
// gratuita vía ntfy.sh, y redirige al instante al perfil de Instagram.

const NTFY_TOPIC = "the2ndcloset-scans-01a269dc2a92"; // canal privado, no lo compartas
const INSTAGRAM_URL = "https://instagram.com/the2ndcloset___";

module.exports = async function handler(req, res) {
  // Intentamos mandar la notificación, pero si falla no queremos
  // que la persona que escaneó se quede trabada sin redirigir.
  try {
    const now = new Date().toLocaleString("es-AR", {
      timeZone: "America/Argentina/Buenos_Aires",
      dateStyle: "short",
      timeStyle: "short",
    });

    // Datos opcionales del visitante (aproximados, sin invadir privacidad)
    const country = req.headers["x-vercel-ip-country"] || "";
    const city = req.headers["x-vercel-ip-city"] || "";
    const location = [city, country].filter(Boolean).join(", ");

    await fetch(`https://ntfy.sh/${NTFY_TOPIC}`, {
      method: "POST",
      headers: {
        Title: "📸 Escanearon tu QR",
        Priority: "default",
        Tags: "camera_flash",
      },
      body: `${now}${location ? " · " + location : ""}`,
    });
  } catch (err) {
    console.error("No se pudo enviar la notificación:", err);
  }

  res.writeHead(302, { Location: INSTAGRAM_URL });
  res.end();
}

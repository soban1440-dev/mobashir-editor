// Replace this placeholder with your WhatsApp number including country code.
// Pakistan example format: 923001234567 (no + sign, spaces or dashes).
const OWNER_WHATSAPP_NUMBER = "923127189523";

document.getElementById("orderForm").addEventListener("submit", function(event) {
  event.preventDefault();
  const name = document.getElementById("clientName").value.trim();
  const service = document.getElementById("service").value;
  const details = document.getElementById("details").value.trim();
  const error = document.getElementById("formError");
  if (!name || !service || !details) {
    error.textContent = "Please complete all fields.";
    return;
  }
  if (OWNER_WHATSAPP_NUMBER.includes("X") || OWNER_WHATSAPP_NUMBER.length < 10) {
    error.textContent = "Website owner: Add your WhatsApp number in script.js first.";
    return;
  }
  const message = "Hello Mobashir Editor! I want to place an order.\\n\\nClient name: " + name +
    "\\nSelected service: " + service + "\\nProject details: " + details;
  window.open("https://wa.me/" + OWNER_WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message), "_blank", "noopener,noreferrer");
  error.textContent = "";
});
document.getElementById("year").textContent = new Date().getFullYear();
const toggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
toggle.addEventListener("click", () => nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));

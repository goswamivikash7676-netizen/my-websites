// Apna WhatsApp number yahan likhiye (country code ke saath, bina + ke)
const WHATSAPP_NUMBER = "919876543210";

// Mobile menu
const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector(".nav nav");
menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});
nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => nav.classList.remove("open")));

// Product filter
document.querySelectorAll(".chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    document.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    const f = chip.dataset.filter;
    document.querySelectorAll(".product").forEach((p) => {
      p.classList.toggle("hidden", f !== "all" && p.dataset.cat !== f);
    });
  });
});

function openWhatsApp(text) {
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
}

// "Order on WhatsApp" buttons
document.querySelectorAll(".add").forEach((btn) =>
  btn.addEventListener("click", () => openWhatsApp(`Hi! I want to order: ${btn.dataset.item}`))
);

// Contact form -> WhatsApp
document.getElementById("order-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const d = new FormData(e.target);
  openWhatsApp(`Name: ${d.get("name")}\nPhone: ${d.get("phone")}\n\n${d.get("message")}`);
});

document.getElementById("year").textContent = new Date().getFullYear();

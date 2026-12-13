// Mobile menu
const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector(".nav nav");
menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});
nav.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => nav.classList.remove("open"))
);

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Contact form: opens the visitor's email app with the message filled in.
// Change this to your own email address.
const MY_EMAIL = "you@example.com";
document.getElementById("contact-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(e.target);
  const subject = encodeURIComponent("Website enquiry from " + data.get("name"));
  const body = encodeURIComponent(data.get("message") + "\n\nReply to: " + data.get("email"));
  window.location.href = `mailto:${MY_EMAIL}?subject=${subject}&body=${body}`;
});

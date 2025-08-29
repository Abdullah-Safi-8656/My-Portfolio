// Hamburger toggle
const menuBtn = document.getElementById("menu-btn");
const mobileMenu = document.getElementById("mobile-menu");
const overlay = document.getElementById("overlay");
menuBtn.addEventListener("click", () => {
  if (mobileMenu.style.right === "0px") {
    mobileMenu.style.right = "-100%";
    overlay.style.display = "none"; overlay.style.opacity = "0";
  } else {
    mobileMenu.style.right = "0"; overlay.style.display = "block"; overlay.style.opacity = "1";
  }
});
overlay.addEventListener("click", () => { menuBtn.click(); });

// Gradient Toggle Button
const darkBtn = document.getElementById("dark-btn");
const gradients = [
  "linear-gradient(270deg, #f472b6, #a78bfa, #facc15)",
  "linear-gradient(270deg, #34d399, #3b82f6, #f43f5e)",
  "linear-gradient(270deg, #fbbf24, #f97316, #ec4899)"
];
let gradientIndex = 0;
darkBtn.addEventListener("click", () => {
  gradientIndex = (gradientIndex + 1) % gradients.length;
  document.body.style.background = gradients[gradientIndex];
});

// Tilt
VanillaTilt.init(document.querySelectorAll(".tilt"), { max: 15, speed: 400, glare: true, "max-glare": 0.5 });

// ScrollReveal
ScrollReveal().reveal(".project-card", { distance: "50px", duration: 1000, interval: 200, origin: "bottom" });

// Project Filter
const filterBtns = document.querySelectorAll(".filter-btn");
const projectGrid = document.getElementById("project-grid");
filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const category = btn.dataset.category;
    projectGrid.querySelectorAll(".project-card").forEach(card => {
      card.style.display = (category === "all" || card.dataset.category === category) ? "block" : "none";
    });
  });
});

// EmailJS Contact Form
emailjs.init("RqX7aVaVsD2uMrePe"); // Replace with your EmailJS Public Key
const contactForm = document.getElementById("contact-form");
const statusMsg = document.getElementById("status-msg");
const sendBtn = document.getElementById("send-btn");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  
  sendBtn.disabled = true;
  sendBtn.textContent = "Sending..."; // show sending state

  emailjs.sendForm('service_ah4qx0j','template_o0eg55s', contactForm)
    .then(() => {
      statusMsg.textContent = "✅ Message sent successfully!";
      sendBtn.textContent = "Sent";        
      contactForm.reset();
      setTimeout(() => { 
        sendBtn.textContent = "Send";      
        sendBtn.disabled = false;
        statusMsg.textContent = "";        
      }, 4000);
    }, (err) => {
      statusMsg.textContent = "❌ Error sending message.";
      sendBtn.textContent = "Send";        
      sendBtn.disabled = false;
      console.error(err);
    });
});
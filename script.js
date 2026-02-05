// Smooth scroll to booking
function scrollToBooking() {
  document.getElementById("booking").scrollIntoView({
    behavior: "smooth"
  });
}

// Gallery image popup
const modal = document.getElementById("imageModal");
const modalImg = document.getElementById("modalImg");

function openImage(src) {
  modal.style.display = "flex";
  modalImg.src = src;
}

function closeImage() {
  modal.style.display = "none";
}

// Booking form validation
document.getElementById("bookingForm").addEventListener("submit", function(e){
  e.preventDefault();

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let destination = document.getElementById("destination").value.trim();
  let date = document.getElementById("date").value;

  if(name === "" || email === "" || destination === "" || date === ""){
    alert("Please fill all details ❗");
  } else {
    alert("🎉 Booking Successful! We will contact you soon.");
    this.reset();
  }
});

// Active navbar highlight on scroll
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (pageYOffset >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
});

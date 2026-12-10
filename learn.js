






const menuIcon = document.getElementById('menu-icon');
const navLinks = document.getElementById('navlinks');

menuIcon.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

const reviewForm = document.getElementById("review-form");
const reviewNote = document.getElementById("r-note");

reviewForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  reviewNote.textContent = "Sending...";

  try {
    const response = await fetch(reviewForm.action, {
      method: "POST",
      body: new FormData(reviewForm),
      headers: { Accept: "application/json" }
    });

    if (response.ok) {
      reviewNote.textContent = "Thank you! Your review has been sent.";
      reviewForm.reset();
    } else {
      reviewNote.textContent = "Something went wrong. Please try again.";
    }
  } catch (error) {
    reviewNote.textContent = "No connection. Please try again.";
  }
});

const nav = document.getElementById("navlinks");
document.getElementById("close-menu").onclick = () => nav.classList.remove("active");
nav.querySelectorAll("a").forEach(a => {
  a.onclick = () => nav.classList.remove("active");
});

// ===== EDIT THIS PART WHEN A ROOM IS BOOKED =====
// from = first night, to = checkout day (that day is free for the next guest)
// Format: "YYYY-MM-DD". Put a comma after every line except the last.
const rooms = [
  {
    name: "Studio Apartment 11",
    form: "https://forms.gle/A5K48pyzVfW6joCf7",
    booked: [
      { from: "", to: "" }
    ]
  },
  {
    name: "Studio Apartment 12",
    form: "https://forms.gle/A5K48pyzVfW6joCf7",
    booked: [
      { from: "", to: "" }
    ]
  }
];
// =================================================

const checkinEl = document.getElementById("checkin");
const checkoutEl = document.getElementById("checkout");
const resultEl = document.getElementById("avail-result");

// Block past dates
const today = new Date().toISOString().split("T")[0];
checkinEl.min = today;
checkoutEl.min = today;

// Checkout can't be before check-in
checkinEl.addEventListener("change", () => {
  checkoutEl.min = checkinEl.value || today;
});

document.getElementById("check-btn").addEventListener("click", () => {
  const cin = checkinEl.value;
  const cout = checkoutEl.value;

  if (!cin || !cout) {
    resultEl.innerHTML = `<p class="avail-msg">Please choose both dates.</p>`;
    return;
  }
  if (cout <= cin) {
    resultEl.innerHTML = `<p class="avail-msg">Check-out must be after check-in.</p>`;
    return;
  }

  let html = "";

  rooms.forEach(room => {
    const taken = room.booked.some(r => cin < r.to && cout > r.from);

    if (taken) {
      html += `
        <div class="room-result no">
          <h4>${room.name}</h4>
          <p>Not available for these dates</p>
        </div>`;
    } else {
      html += `
        <div class="room-result yes">
          <h4>${room.name}</h4>
          <p>Available</p>
          <a class="form-btn" href="${room.form}" target="_blank" rel="noopener">Book this room</a>
        </div>`;
    }
  });

  html += `<p class="avail-note">We will call you to confirm your booking.</p>`;
  resultEl.innerHTML = html;
});


  const heroSection = document.querySelector(".hero");
const heroButtons = document.querySelector(".hero-buttons");

if (heroSection && heroButtons) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      heroButtons.classList.toggle("show", entry.isIntersecting);
    });
  }, { threshold: 0.6 });

  observer.observe(heroSection);
}


// ===== GALLERY PICTURE VIEWER =====
const lb = document.getElementById("lightbox");
const galleryPics = Array.from(document.querySelectorAll(".gallery-grid img"));

if (lb && galleryPics.length) {
  const lbImg = document.getElementById("lb-img");
  let current = 0;

  function showPic(i) {
    current = (i + galleryPics.length) % galleryPics.length;
    lbImg.src = galleryPics[current].src;
    lb.classList.add("open");
  }

  galleryPics.forEach((p, i) => p.addEventListener("click", () => showPic(i)));

  document.getElementById("lb-close").onclick = () => lb.classList.remove("open");
  document.getElementById("lb-next").onclick = () => showPic(current + 1);
  document.getElementById("lb-prev").onclick = () => showPic(current - 1);
  lb.addEventListener("click", (e) => {
    if (e.target === lb) lb.classList.remove("open");
  });
}

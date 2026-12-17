const BANK_NAME = "PROVIDUS BANK";
const ACCOUNT_NAME = "Merchant Renix Apartment";
const ACCOUNT_NUMBER = "9655424975";
const CAUTION_FEE = 10000;
const WHATSAPP_NUMBER = "+2348039648082";

// ===== MOBILE MENU & REVIEW FORM (HOME PAGE) =====
const menuIcon = document.getElementById("menu-icon");
const navLinks = document.getElementById("navlinks");
const closeMenu = document.getElementById("close-menu");

if (menuIcon && navLinks) {
  menuIcon.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });
}

if (closeMenu && navLinks) {
  closeMenu.onclick = () => navLinks.classList.remove("active");
  navLinks.querySelectorAll("a").forEach(a => {
    a.onclick = () => navLinks.classList.remove("active");
  });
}

const reviewForm = document.getElementById("review-form");
const reviewNote = document.getElementById("r-note");

if (reviewForm && reviewNote) {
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
}

// ===== EDIT THIS PART WHEN A ROOM IS BOOKED =====
// from = first night, to = checkout day (that day is free for the next guest)
// Format: "YYYY-MM-DD". Put a comma after every line except the last.
const rooms = [
  {
    name: "Studio Apartment 11",
    form: "booking.html?room=Studio+Apartment+11",
    booked: [
      { from: "", to: "" }
    ]
  },
  {
    name: "Studio Apartment 12",
    form: "booking.html?room=Studio+Apartment+12",
    booked: [
      { from: "", to: "" }
    ]
  }
];
// =================================================

// ===== AVAILABILITY CHECKER (HOME PAGE) =====
const checkinEl = document.getElementById("checkin");
const checkoutEl = document.getElementById("checkout");
const resultEl = document.getElementById("avail-result");
const checkBtn = document.getElementById("check-btn");
const bookingForm = document.getElementById("booking-form");

const today = new Date().toISOString().split("T")[0];

if (checkinEl && checkoutEl && !bookingForm) {
  checkinEl.min = today;
  checkoutEl.min = today;

  checkinEl.addEventListener("change", () => {
    checkoutEl.min = checkinEl.value || today;
  });
}

if (checkBtn && checkinEl && checkoutEl && resultEl) {
  checkBtn.addEventListener("click", () => {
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
}

// ===== HERO BUTTONS VISIBILITY =====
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

// ===== BOOKING FORM, ESTIMATE & PAYMENT SCREEN =====
if (bookingForm && checkinEl && checkoutEl) {
  const estimateEl = document.getElementById("estimate");
  const roomInput = document.getElementById("room");
  const durationSelect = document.getElementById("duration");
  const sendBtn = document.getElementById("send");
  const noteEl = document.getElementById("note");

  const params = new URLSearchParams(window.location.search);
  const selectedRoom = params.get("room");
  if (selectedRoom && roomInput) {
    roomInput.value = selectedRoom;
  }

  checkinEl.min = today;
  checkoutEl.min = today;

  let totalAmount = 0;
  let nights = 0;

  function updateEstimate() {
    if (!checkinEl.value || !checkoutEl.value) {
      if (estimateEl) estimateEl.style.display = "none";
      return;
    }

    const cin = new Date(checkinEl.value + "T00:00:00");
    const cout = new Date(checkoutEl.value + "T00:00:00");
    nights = Math.round((cout - cin) / (1000 * 60 * 60 * 24));

    if (nights <= 0) {
      totalAmount = 0;
      if (estimateEl) {
        estimateEl.style.display = "block";
        estimateEl.textContent = "Check-out must be after check-in.";
      }
      return;
    }

    const rate = nights === 1 ? 30000 : nights === 2 ? 27000 : 25000;
    totalAmount = nights * rate;

    if (estimateEl) {
      estimateEl.style.display = "block";
      estimateEl.innerHTML = `${nights} night${nights > 1 ? "s" : ""} × ₦${rate.toLocaleString()} = <strong>₦${totalAmount.toLocaleString()}</strong>`;
    }

    if (durationSelect) {
      durationSelect.value = nights === 1 ? "1 day" : nights === 2 ? "2 days" : "3 days and more";
    }
  }

  checkinEl.addEventListener("change", () => {
    checkoutEl.min = checkinEl.value || today;
    updateEstimate();
  });
  checkoutEl.addEventListener("change", updateEstimate);

  bookingForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    if (nights <= 0) {
      noteEl.className = "bad";
      noteEl.textContent = "Please choose a valid check-in and check-out date.";
      return;
    }

    sendBtn.disabled = true;
    noteEl.className = "";
    noteEl.textContent = "Submitting your booking...";

    try {
      const response = await fetch(bookingForm.action, {
        method: "POST",
        body: new FormData(bookingForm),
        headers: { Accept: "application/json" }
      });

      if (response.ok) {
        const guestName = document.getElementById("name").value;
        const roomName = (roomInput && roomInput.value) || "Studio Apartment";
        const grandTotal = totalAmount + CAUTION_FEE;
        const waText = encodeURIComponent(
          `Hello Renix Residence, I just submitted a booking.\nName: ${guestName}\nRoom: ${roomName}\nCheck-in: ${checkinEl.value}\nCheck-out: ${checkoutEl.value}\nEstimated Total: ₦${totalAmount.toLocaleString()}`
        );

        bookingForm.innerHTML = `
          <h2 class="ok">Booking Request Sent!</h2>
          <p style="margin:10px 0 14px">Please transfer <strong>₦${totalAmount.toLocaleString()}</strong> to complete your reservation:</p>
          <p style="margin: 4px 0 0;">Caution Fee: <strong>₦${CAUTION_FEE.toLocaleString()}</strong></p>
          <div class="pay-box">
            <div class="pay-title">Bank Transfer Details</div>
            <div>Bank: <strong>${BANK_NAME}</strong></div>
            <div>Account Name: <strong>${ACCOUNT_NAME}</strong></div>
            <div>Account Number: <strong>${ACCOUNT_NUMBER}</strong>
              <button type="button" class="copy-btn" id="copy-acct">Copy</button>
            </div>
          </div>
          <a class="wa-btn" href="https://wa.me/${+2348039648082}?text=${waText}" target="_blank" rel="noopener">
            Send Payment Receipt on WhatsApp
          </a>
        `;

        const copyBtn = document.getElementById("copy-acct");
        if (copyBtn) {
          copyBtn.addEventListener("click", () => {
            navigator.clipboard.writeText(ACCOUNT_NUMBER);
            copyBtn.textContent = "Copied!";
          });
        }
      } else {
        noteEl.className = "bad";
        noteEl.textContent = "Something went wrong. Please try again.";
        sendBtn.disabled = false;
      }
    } catch (error) {
      noteEl.className = "bad";
      noteEl.textContent = "No connection. Please try again.";
      sendBtn.disabled = false;
    }
  });
}
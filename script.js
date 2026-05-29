const contactForm = document.getElementById("contactForm");
const newsletterForm = document.getElementById("newsletterForm");
const volunteerForm = document.getElementById("volunteerForm");

const darkToggle = document.getElementById("darkToggle");
const counters = document.querySelectorAll(".counter");

const zones = document.querySelectorAll(".zone");
const zoneTitle = document.getElementById("zoneTitle");
const zoneText = document.getElementById("zoneText");

const causeSelect = document.getElementById("causeSelect");
const amountInput = document.getElementById("amountInput");
const impactResult = document.getElementById("impactResult");

const galleryGrid = document.getElementById("galleryGrid");
const viewMoreBtn = document.getElementById("viewMoreBtn");

const volunteerModal = document.getElementById("volunteerModal");
const openVolunteerBtns = document.querySelectorAll(".openVolunteer");
const closeModal = document.getElementById("closeModal");

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const closeLightbox = document.getElementById("closeLightbox");

const testimonialText = document.getElementById("testimonialText");
const testimonialName = document.getElementById("testimonialName");

/* DARK MODE */
darkToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    darkToggle.innerHTML = `<i class="fa-solid fa-sun"></i>`;
  } else {
    darkToggle.innerHTML = `<i class="fa-solid fa-moon"></i>`;
  }
});

/* CONTACT FORM */
contactForm.addEventListener("submit", function (e) {
  e.preventDefault();
  alert("Thank you for contacting HopeHands Impact Map!");
  contactForm.reset();
});

/* NEWSLETTER FORM */
newsletterForm.addEventListener("submit", function (e) {
  e.preventDefault();
  alert("Thank you for subscribing to HopeHands updates!");
  newsletterForm.reset();
});

/* VOLUNTEER MODAL */
openVolunteerBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    volunteerModal.classList.add("active");
  });
});

closeModal.addEventListener("click", () => {
  volunteerModal.classList.remove("active");
});

volunteerModal.addEventListener("click", (e) => {
  if (e.target === volunteerModal) {
    volunteerModal.classList.remove("active");
  }
});

volunteerForm.addEventListener("submit", function (e) {
  e.preventDefault();
  alert("Thank you for registering as a volunteer!");
  volunteerForm.reset();
  volunteerModal.classList.remove("active");
});

/* IMPACT ZONE CLICK CONTENT */
zones.forEach((zone) => {
  zone.addEventListener("click", () => {
    zoneTitle.textContent = zone.getAttribute("data-title");
    zoneText.textContent = zone.getAttribute("data-text");
  });
});

/* ANIMATED COUNTERS */
let counterStarted = false;

function startCounters() {
  counters.forEach((counter) => {
    const target = Number(counter.getAttribute("data-target"));
    let count = 0;
    const speed = Math.ceil(target / 100);

    const updateCounter = () => {
      count += speed;

      if (count < target) {
        counter.textContent = count.toLocaleString() + "+";
        requestAnimationFrame(updateCounter);
      } else {
        counter.textContent = target.toLocaleString() + "+";
      }
    };

    updateCounter();
  });
}

window.addEventListener("scroll", () => {
  const counterSection = document.querySelector(".counter-section");
  const sectionTop = counterSection.getBoundingClientRect().top;

  if (sectionTop < window.innerHeight - 100 && !counterStarted) {
    startCounters();
    counterStarted = true;
  }
});

/* DONATION CALCULATOR */
function updateDonationImpact() {
  const cause = causeSelect.value;
  const amount = Number(amountInput.value);

  let message = "";

  if (cause === "food") {
    const meals = Math.floor(amount / 100);
    message = `₹${amount} can support ${meals} meals.`;
  }

  if (cause === "education") {
    const kits = Math.floor(amount / 500);
    message = `₹${amount} can provide ${kits} school supply kit(s).`;
  }

  if (cause === "health") {
    const people = Math.floor(amount / 250);
    message = `₹${amount} can support basic health checkups for ${people} people.`;
  }

  if (cause === "green") {
    const trees = Math.floor(amount / 100);
    message = `₹${amount} can help plant ${trees} tree(s).`;
  }

  impactResult.textContent = message;
}

causeSelect.addEventListener("change", updateDonationImpact);
amountInput.addEventListener("input", updateDonationImpact);

/* TESTIMONIAL CAROUSEL */
const testimonials = [
  {
    text: `"Volunteering with HopeHands helped me understand how small actions can create real change."`,
    name: "— Volunteer Story"
  },
  {
    text: `"The education support program helped children in our area continue their studies with confidence."`,
    name: "— Community Member"
  },
  {
    text: `"HopeHands made donation and volunteering feel simple, transparent, and meaningful."`,
    name: "— Donor Story"
  },
  {
    text: `"The cleanliness and plantation drives encouraged many young people to care for the environment."`,
    name: "— Green Zone Volunteer"
  }
];

let testimonialIndex = 0;

function changeTestimonial() {
  testimonialIndex++;

  if (testimonialIndex >= testimonials.length) {
    testimonialIndex = 0;
  }

  testimonialText.textContent = testimonials[testimonialIndex].text;
  testimonialName.textContent = testimonials[testimonialIndex].name;
}

setInterval(changeTestimonial, 3500);

/* GALLERY VIEW MORE */
const moreImages = [
  {
    src: "https://images.unsplash.com/photo-1559027615-cd4628902d4a",
    alt: "Community Support"
  },
  {
    src: "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b",
    alt: "Volunteer Work"
  },
  {
    src: "https://images.unsplash.com/photo-1593113630400-ea4288922497",
    alt: "Helping Hands"
  },
  {
    src: "https://images.unsplash.com/photo-1556761175-4b46a572b786",
    alt: "Team Work"
  },
  {
    src: "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6",
    alt: "Donation Activity"
  },
  {
    src: "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846",
    alt: "Volunteer Group"
  }
];

let imagesAdded = false;

viewMoreBtn.addEventListener("click", function () {
  if (!imagesAdded) {
    moreImages.forEach((image) => {
      const img = document.createElement("img");
      img.src = image.src;
      img.alt = image.alt;
      galleryGrid.appendChild(img);
    });

    imagesAdded = true;
    viewMoreBtn.textContent = "Show Less";
    addLightboxEvents();
  } else {
    const allImages = galleryGrid.querySelectorAll("img");

    for (let i = allImages.length - 1; i >= 4; i--) {
      allImages[i].remove();
    }

    imagesAdded = false;
    viewMoreBtn.textContent = "View More";
    addLightboxEvents();
  }
});

/* GALLERY LIGHTBOX */
function addLightboxEvents() {
  const galleryImages = galleryGrid.querySelectorAll("img");

  galleryImages.forEach((img) => {
    img.addEventListener("click", () => {
      lightbox.classList.add("active");
      lightboxImg.src = img.src;
    });
  });
}

addLightboxEvents();

closeLightbox.addEventListener("click", () => {
  lightbox.classList.remove("active");
});

lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) {
    lightbox.classList.remove("active");
  }
});

/* INITIAL DONATION RESULT */
updateDonationImpact();
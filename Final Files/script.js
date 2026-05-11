const navbar = document.querySelector(".navbar");
const navbarOffsetTop = navbar.offsetTop;
const sections = document.querySelectorAll("section");
const navbarLinks = document.querySelectorAll(".navbar-link");
const progress = document.querySelector(".progress-bars-wrapper");
const progressBarPercents = [97, 89, 85, 87, 80, 70, 50];
const scrollIndicator = document.getElementById("scrollIndicator");

// Contact Form functionality
const contactForm = document.getElementById("contactForm");
const successMessage = document.getElementById("successMessage");

if (contactForm) {
  contactForm.addEventListener("submit", async function(e) {
    e.preventDefault();
    
    // Show success message
    successMessage.classList.add("active");
    
    // Hide form temporarily
    contactForm.style.opacity = "0";
    contactForm.style.pointerEvents = "none";
    
    try {
      // Submit form data via fetch to Formspree
      const formData = new FormData(this);
      const response = await fetch(this.action, {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });
      
      if (response.ok) {
        console.log('Message sent successfully to caraghiaurionela7@gmail.com');
      }
    } catch (error) {
      console.error('Error sending message:', error);
    }
    
    // Reset form after 3 seconds
    setTimeout(() => {
      contactForm.reset();
      contactForm.style.opacity = "1";
      contactForm.style.pointerEvents = "auto";
      successMessage.classList.remove("active");
    }, 3000);
  });
}

// Creative Modal functionality
const creativeModal = document.getElementById("creativeModal");
const creativeBtnModal = document.getElementById("creativeBtnModal");
const modalClose = document.getElementById("modalClose");

if (creativeBtnModal && creativeModal) {
  creativeBtnModal.addEventListener("click", (e) => {
    e.preventDefault();
    creativeModal.classList.add("active");
  });

  modalClose.addEventListener("click", () => {
    creativeModal.classList.remove("active");
  });

  // Close modal when clicking outside
  creativeModal.addEventListener("click", (e) => {
    if (e.target === creativeModal) {
      creativeModal.classList.remove("active");
    }
  });

  // Close modal with Escape key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && creativeModal.classList.contains("active")) {
      creativeModal.classList.remove("active");
    }
  });
}

// Scroll indicator functionality
if (scrollIndicator) {
  // Hide scroll indicator when user scrolls
  window.addEventListener("scroll", () => {
    if (window.pageYOffset > 100) {
      scrollIndicator.style.opacity = "0";
      scrollIndicator.style.pointerEvents = "none";
    } else {
      scrollIndicator.style.opacity = "1";
      scrollIndicator.style.pointerEvents = "auto";
    }
  });

  // Click to scroll to About section smoothly
  scrollIndicator.addEventListener("click", () => {
    const aboutSection = document.querySelector("#section-2");
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: "smooth" });
    }
  });

  // Add hover effect
  scrollIndicator.style.cursor = "pointer";
  scrollIndicator.addEventListener("mouseover", () => {
    scrollIndicator.style.transform = "scale(1.1)";
  });
  scrollIndicator.addEventListener("mouseout", () => {
    scrollIndicator.style.transform = "scale(1)";
  });
}

window.addEventListener("scroll", () => {
  mainFn();
});

const mainFn = () => {
  if (window.pageYOffset >= navbarOffsetTop) {
    navbar.classList.add("sticky");
  } else {
    navbar.classList.remove("sticky");
  }

  sections.forEach((section, i) => {
    if (window.pageYOffset >= section.offsetTop - 10) {
      navbarLinks.forEach((navbarLink) => {
        navbarLink.classList.remove("change");
      });
      navbarLinks[i].classList.add("change");
    }
  });

  if (window.pageYOffset + window.innerHeight >= progress.offsetTop) {
    document.querySelectorAll(".progress-percent").forEach((el, i) => {
      el.style.width = `${progressBarPercents[i]}%`;
      el.previousElementSibling.firstElementChild.textContent =
        progressBarPercents[i];
    });
  }
};

mainFn();

window.addEventListener("resize", () => {
  window.location.reload();
});

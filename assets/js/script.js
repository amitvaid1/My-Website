const ctaButton = document.getElementById("cta-button");

if (ctaButton) {
  ctaButton.addEventListener("click", () => {
    window.location.href = "templates.html";
  });
}

const templateButtons = document.querySelectorAll("[data-template]");

if (templateButtons.length) {
  templateButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-template");
      if (target) {
        window.location.href = `${target}.html`;
      }
    });
  });
}

// Profile modal
const profileButton = document.getElementById("profile-button");
const profileModal = document.getElementById("profile-modal");
const profileClose = document.getElementById("profile-close");

const openProfile = () => {
  if (profileModal) {
    profileModal.classList.add("active");
    profileModal.setAttribute("aria-hidden", "false");
  }
};

const closeProfile = () => {
  if (profileModal) {
    profileModal.classList.remove("active");
    profileModal.setAttribute("aria-hidden", "true");
  }
};

if (profileButton && profileModal && profileClose) {
  profileButton.addEventListener("click", openProfile);
  profileClose.addEventListener("click", closeProfile);
  profileModal.addEventListener("click", (e) => {
    if (e.target === profileModal) {
      closeProfile();
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && profileModal.classList.contains("active")) {
      closeProfile();
    }
  });
}


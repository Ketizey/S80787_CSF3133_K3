document.addEventListener("DOMContentLoaded", () => {
  // 1. Dynamic copyright year
  const yearEl = document.getElementById("footerYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // 2. Close mobile menu after tapping a nav link
  const navCollapseEl = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll("#navMenu .nav-link");
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navCollapseEl && navCollapseEl.classList.contains("show")) {
        const collapse = bootstrap.Collapse.getOrCreateInstance(navCollapseEl);
        collapse.hide();
      }
    });
  });

  // 3. Room "Book" buttons pre-select the room and show a toast
  const toastEl = document.getElementById("resortToast");
  const toastMsgEl = document.getElementById("toastMessage");
  const toast = toastEl ? new bootstrap.Toast(toastEl, { delay: 2400 }) : null;
  const roomSelect = document.getElementById("roomType");

  document.querySelectorAll(".book-room-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const roomName = btn.dataset.room;
      if (roomSelect && roomName) {
        roomSelect.value = roomName;
      }
      if (toast && toastMsgEl && roomName) {
        toastMsgEl.textContent = `${roomName} selected in Booking Enquiry.`;
        toast.show();
      }
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    });
  });

  // 4. Bootstrap validation + alert on valid submission
  const form = document.getElementById("enquiryForm");
  const alertEl = document.getElementById("enquiryAlert");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      event.stopPropagation();

      if (!form.checkValidity()) {
        form.classList.add("was-validated");
        return;
      }

      form.classList.add("was-validated");
      if (alertEl) {
        alertEl.classList.remove("d-none");
        alertEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
      if (toast && toastMsgEl) {
        toastMsgEl.textContent = "Enquiry submitted successfully.";
        toast.show();
      }
    });
  }
});
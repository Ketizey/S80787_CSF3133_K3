document.addEventListener("DOMContentLoaded", () => {
  const cart = [];
  const badgeEl = document.getElementById("cart-badge");
  const itemsEl = document.getElementById("cart-items");
  const totalEl = document.getElementById("cart-total");
  const clearBtn = document.getElementById("clear-cart-btn");
  const toastEl = document.getElementById("cartToast");
  const toastMsgEl = document.getElementById("toast-message");
  const toast = toastEl ? new bootstrap.Toast(toastEl, { delay: 2000 }) : null;

  function renderCart() {
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    if (badgeEl) {
      badgeEl.textContent = String(totalQty);
    }

    if (!itemsEl || !totalEl) return;

    if (cart.length === 0) {
      itemsEl.innerHTML = '<li class="list-group-item text-muted">Your cart is empty.</li>';
    } else {
      itemsEl.innerHTML = cart
        .map(
          (item) => `
            <li class="list-group-item d-flex justify-content-between align-items-center">
              <div>
                <strong>${item.name}</strong>
                <div class="small text-muted">RM ${item.price.toFixed(2)} x ${item.qty}</div>
              </div>
              <span>RM ${(item.price * item.qty).toFixed(2)}</span>
            </li>
          `
        )
        .join("");
    }

    totalEl.textContent = `RM ${totalPrice.toFixed(2)}`;
  }

  document.querySelectorAll(".add-to-cart-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const name = btn.dataset.name;
      const price = Number.parseFloat(btn.dataset.price);
      if (!name || Number.isNaN(price)) return;

      const existing = cart.find((item) => item.name === name);
      if (existing) {
        existing.qty += 1;
      } else {
        cart.push({ name, price, qty: 1 });
      }

      renderCart();

      if (toast && toastMsgEl) {
        toastMsgEl.textContent = `Added "${name}" to cart.`;
        toast.show();
      }
    });
  });

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      cart.length = 0;
      renderCart();
    });
  }

  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      contactForm.reset();
      if (toast && toastMsgEl) {
        toastMsgEl.textContent = "Message sent!";
        toast.show();
      }
    });
  }

  renderCart();
});
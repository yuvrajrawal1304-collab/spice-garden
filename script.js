const DISHES = [
  { id: "paneer-butter-masala", name: "Paneer Butter Masala", category: "Main Course", price: 220 },
  { id: "masala-dosa", name: "Masala Dosa", category: "South Indian", price: 120 },
  { id: "veg-biryani", name: "Veg Biryani", category: "Rice", price: 180 },
  { id: "paneer-tikka", name: "Paneer Tikka", category: "Starter", price: 210 },
  { id: "veg-hakka-noodles", name: "Veg Hakka Noodles", category: "Chinese", price: 150 },
  { id: "butter-naan", name: "Butter Naan", category: "Breads", price: 40 },
  { id: "gulab-jamun", name: "Gulab Jamun", category: "Dessert", price: 60 }
];

const DELIVERY_FEE = 30;
const quantities = Object.fromEntries(DISHES.map((d) => [d.id, 0]));

// 1. Render Menu Table & Delivery Dish Inputs
function renderMenuAndDelivery() {
  const menuBody = document.getElementById("menu-table-body");
  const deliveryList = document.getElementById("delivery-dish-list");

  menuBody.innerHTML = DISHES.map(
    (dish) => `
      <tr>
        <td>${dish.name}</td>
        <td>${dish.category}</td>
        <td>Pure Veg</td>
        <td>₹${dish.price}</td>
      </tr>
    `
  ).join("");

  deliveryList.innerHTML = DISHES.map(
    (dish) => `
      <div class="dish-row">
        <div>
          <div class="dish-name">${dish.name}</div>
          <div class="dish-cat">${dish.category}</div>
        </div>
        <div class="dish-controls">
          <span class="dish-price">₹${dish.price}</span>
          <input
            type="number"
            min="0"
            max="50"
            value="0"
            class="qty-input"
            aria-label="Quantity for ${dish.name}"
            data-dish-id="${dish.id}"
          />
        </div>
      </div>
    `
  ).join("");

  deliveryList.querySelectorAll(".qty-input").forEach((input) => {
    input.addEventListener("input", (e) => {
      const id = e.target.getAttribute("data-dish-id");
      const val = Math.max(0, parseInt(e.target.value, 10) || 0);
      e.target.value = val;
      quantities[id] = val;
      updateBill();
    });
  });
}

// 2. Update Subtotal, Delivery Fee & Total
function updateBill() {
  let subtotal = 0;
  let itemCount = 0;

  for (const dish of DISHES) {
    const qty = quantities[dish.id] || 0;
    subtotal += dish.price * qty;
    itemCount += qty;
  }

  const fee = itemCount > 0 ? DELIVERY_FEE : 0;
  const total = subtotal + fee;

  document.getElementById("subtotal-amount").textContent = `₹${subtotal}`;
  document.getElementById("delivery-fee-amount").textContent = `₹${fee}`;
  document.getElementById("total-amount").textContent = `₹${total}`;
  document.getElementById("order-status-note").textContent =
    itemCount > 0
      ? `${itemCount} item(s) selected for home delivery.`
      : "Select at least one dish to begin.";
}

// 3. Scroll & Active Nav Buttons
function setupNavigationButtons() {
  document.querySelectorAll("[data-scroll]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const targetId = btn.getAttribute("data-scroll");
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  const navLinks = document.querySelectorAll(".nav-links a");
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.forEach((l) => l.classList.remove("active"));
      link.classList.add("active");
    });
  });
}

// 4. Demo Order & Table Booking Handlers
function setupForms() {
  const placeOrderBtn = document.getElementById("place-order-btn");
  const orderFeedback = document.getElementById("order-feedback");

  placeOrderBtn.addEventListener("click", () => {
    const selected = DISHES.filter((d) => quantities[d.id] > 0).map(
      (d) => `${d.name} x${quantities[d.id]}`
    );

    orderFeedback.classList.remove("hidden");
    if (selected.length === 0) {
      orderFeedback.textContent = "Please select at least one dish first.";
      return;
    }

    const totalText = document.getElementById("total-amount").textContent;
    orderFeedback.textContent = `Demo order prepared (${selected.join(", ")}) — Total: ${totalText}.`;
  });

  const bookingForm = document.getElementById("booking-form");
  const bookingFeedback = document.getElementById("booking-feedback");

  bookingForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("guest-name").value.trim();
    const date = document.getElementById("booking-date").value;
    const guests = document.getElementById("guest-count").value;

    bookingFeedback.classList.remove("hidden");
    bookingFeedback.textContent = `Table request noted for ${name} (${guests} guests) on ${date}.`;
    bookingForm.reset();
    document.getElementById("booking-date").value = "2026-12-06";
    document.getElementById("guest-count").value = "2";
  });
}

renderMenuAndDelivery();
updateBill();
setupNavigationButtons();
setupForms();
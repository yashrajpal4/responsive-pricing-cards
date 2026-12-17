const billingButtons = document.querySelectorAll(".billing-button");
const prices = document.querySelectorAll(".price");
const periods = document.querySelectorAll(".period");
const notes = document.querySelectorAll(".yearly-note");

function setPeriod(period) {
  prices.forEach((price) => { price.textContent = price.dataset[period]; });
  periods.forEach((label) => { label.textContent = period === "monthly" ? "per month" : "per year"; });
  notes.forEach((note) => { note.textContent = period === "monthly" ? "Billed monthly" : "Billed yearly"; });
  billingButtons.forEach((button) => {
    const active = button.dataset.period === period;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}

billingButtons.forEach((button) => button.addEventListener("click", () => setPeriod(button.dataset.period)));
setPeriod("monthly");

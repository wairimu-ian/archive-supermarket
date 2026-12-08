const controls = document.querySelector(".shop-controls");
const search = document.querySelector("#product-search");
const filter = document.querySelector("#department-filter");
const count = document.querySelector("#basket-count");
const emptyMessage = document.querySelector("#empty-message");
const products = [...document.querySelectorAll(".shop-item")];

controls.hidden = false;
document.querySelectorAll(".add-button").forEach((button) => {
  button.hidden = false;
});

function updateProducts() {
  const query = search.value.trim().toLowerCase();
  const department = filter.value;
  let visibleCount = 0;

  products.forEach((product) => {
    const matchesText = product.dataset.name.toLowerCase().includes(query);
    const matchesDepartment = department === "all" || product.dataset.department === department;
    const visible = matchesText && matchesDepartment;
    product.hidden = !visible;
    if (visible) visibleCount += 1;
  });

  emptyMessage.hidden = visibleCount > 0;
}

search.addEventListener("input", updateProducts);
filter.addEventListener("change", updateProducts);

let basketCount = 0;
document.querySelectorAll(".add-button").forEach((button) => {
  button.addEventListener("click", () => {
    basketCount += 1;
    count.textContent = basketCount;
    button.textContent = "Added ✓";
    window.setTimeout(() => {
      button.textContent = "Add to basket";
    }, 900);
  });
});

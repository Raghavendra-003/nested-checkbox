const selectAll = document.getElementById("selectAll");
const categoryCheckboxes = document.querySelectorAll(".category-checkbox");
const fruits = document.querySelectorAll(".fruit");
const vegetables = document.querySelectorAll(".vegetable");

// Handle "Select All"
selectAll.addEventListener("change", (e) => {
  const checked = e.target.checked;
  [...categoryCheckboxes, ...fruits, ...vegetables].forEach(cb => cb.checked = checked);
});

// Handle category (Fruits / Vegetables)
categoryCheckboxes.forEach(cb => {
  cb.addEventListener("change", (e) => {
    const category = e.target.dataset.category;
    if (category === "fruits") {
      fruits.forEach(f => f.checked = cb.checked);
    } else if (category === "vegetables") {
      vegetables.forEach(v => v.checked = cb.checked);
    }
    updateSelectAll();
  });
});

// Handle individual fruit/vegetable checkboxes
[...fruits, ...vegetables].forEach(cb => {
  cb.addEventListener("change", () => {
    updateCategory("fruits", fruits);
    updateCategory("vegetables", vegetables);
    updateSelectAll();
  });
});

// Utility functions
function updateCategory(category, items) {
  const categoryBox = document.querySelector(`.category-checkbox[data-category="${category}"]`);
  categoryBox.checked = [...items].every(i => i.checked);
}

function updateSelectAll() {
  selectAll.checked =
    [...fruits].every(f => f.checked) &&
    [...vegetables].every(v => v.checked);
}

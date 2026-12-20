// brhoyy — تفاعلات الصفحة

const countEl = document.getElementById("count");
let count = 0;

document.getElementById("increment").addEventListener("click", () => {
  count += 1;
  countEl.textContent = count;
});

document.getElementById("decrement").addEventListener("click", () => {
  count -= 1;
  countEl.textContent = count;
});

const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", () => {
  const isLight = document.body.classList.toggle("light");
  themeToggle.textContent = isLight ? "☀️" : "🌙";
});

document.getElementById("year").textContent = new Date().getFullYear();

const filterButtons = document.querySelectorAll(".filter-bar button");
const workItems = document.querySelectorAll(".work-item");
const topButton = document.querySelector(".back-top");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((item) => item.classList.toggle("is-active", item === button));
    workItems.forEach((item) => {
      const kinds = item.dataset.kind.split(" ");
      item.classList.toggle("is-hidden", filter !== "all" && !kinds.includes(filter));
    });
  });
});

window.addEventListener("scroll", () => {
  topButton.classList.toggle("is-visible", window.scrollY > window.innerHeight * 0.8);
});

topButton.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

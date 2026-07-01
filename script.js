const filters = document.querySelectorAll(".filter");
const projects = document.querySelectorAll(".project");

filters.forEach((filter) => {
  filter.addEventListener("click", () => {
    const selected = filter.dataset.filter;

    filters.forEach((item) => item.classList.remove("active"));
    filter.classList.add("active");

    projects.forEach((project) => {
      const categories = project.dataset.category.split(" ");
      const visible = selected === "all" || categories.includes(selected);
      project.classList.toggle("hidden", !visible);
    });
  });
});

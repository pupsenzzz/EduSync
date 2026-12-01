
document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("courseSearch");
  const cards = Array.from(document.querySelectorAll(".course-card"));
  const emptyState = document.getElementById("emptyState");
  const courseCount = document.getElementById("courseCount");

  function updateCourses() {
    const query = searchInput.value.trim().toLocaleLowerCase("ru");
    let visibleCount = 0;

    cards.forEach((card) => {
      const searchableText = `${card.dataset.search} ${card.textContent}`.toLocaleLowerCase("ru");
      const isVisible = searchableText.includes(query);
      card.hidden = !isVisible;

      if (isVisible) visibleCount += 1;
    });

    emptyState.hidden = visibleCount !== 0;
    courseCount.textContent = `${visibleCount} ${visibleCount === 1 ? "курс" : visibleCount >= 2 && visibleCount <= 4 ? "курса" : "курсов"}`;
  }

  searchInput.addEventListener("input", updateCourses);

  searchInput.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      searchInput.value = "";
      updateCourses();
    }
  });

  updateCourses();
});

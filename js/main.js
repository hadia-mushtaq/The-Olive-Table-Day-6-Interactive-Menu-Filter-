// Day 6: filter menu cards by category without reloading the page.
document.addEventListener("DOMContentLoaded", () => {
    const filterButtons = document.querySelectorAll(".menu-filter");
    const menuCards = document.querySelectorAll(".menu-card[data-category]");
    const status = document.getElementById("filter-status");

    if (!filterButtons.length || !menuCards.length) return;

    function applyMenuFilter(category) {
        let visibleCount = 0;

        menuCards.forEach((card) => {
            const shouldShow = category === "all" || card.dataset.category === category;
            card.hidden = !shouldShow;
            if (shouldShow) visibleCount += 1;
        });

        filterButtons.forEach((button) => {
            const isActive = button.dataset.filter === category;
            button.classList.toggle("is-active", isActive);
            button.setAttribute("aria-pressed", String(isActive));
        });

        const categoryName = category === "all"
            ? "all"
            : category.charAt(0).toUpperCase() + category.slice(1);
        status.textContent = category === "all"
            ? `Showing all ${visibleCount} menu items.`
            : `Showing ${visibleCount} ${categoryName.toLowerCase()} menu item${visibleCount === 1 ? "" : "s"}.`;
    }

    filterButtons.forEach((button) => {
        button.addEventListener("click", () => {
            applyMenuFilter(button.dataset.filter);
        });
    });

    // Ensure the initial state matches the highlighted All button.
    applyMenuFilter("all");
});

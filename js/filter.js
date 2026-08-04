function setupFilter(inputId, cardSelector) {
    const filterInput = document.getElementById(inputId);
    const noResultsMessage = document.getElementById("no-results");

    if (!filterInput) {
        return;
    }

    filterInput.addEventListener("input", () => {
        const searchQuery = filterInput.value.toLowerCase().trim();
        const cards = document.querySelectorAll(cardSelector);

        let visibleCardCount = 0;

        cards.forEach((card) => {
            const title = card.dataset.title || "";
            const category = card.dataset.category || "";
            const description = card.dataset.description || "";

            const searchableText = `${title} ${category} ${description}`
                .toLowerCase();

            const matchesSearch = searchableText.includes(searchQuery);

            card.hidden = !matchesSearch;

            if (matchesSearch) {
                visibleCardCount += 1;
            }
        });

        if (noResultsMessage) {
            noResultsMessage.hidden = visibleCardCount !== 0;
        }
    });
}

document.addEventListener("DOMContentLoaded", () => {
    setupFilter("filter-input", ".project-card");
});

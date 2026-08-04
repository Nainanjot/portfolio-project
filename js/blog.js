document.addEventListener("DOMContentLoaded", async () => {
    const blogList = document.getElementById("blog-list");

    if (!blogList) {
        return;
    }

    try {
        const response = await fetch("data/posts.json");

        if (!response.ok) {
            throw new Error("Blog posts could not be loaded");
        }

        const posts = await response.json();

        // Display the newest post first.
        posts.sort((firstPost, secondPost) => {
            return new Date(secondPost.date) - new Date(firstPost.date);
        });

        posts.forEach((post, index) => {
            const article = document.createElement("article");

            article.className = "post-card";
            article.dataset.title = post.title;
            article.dataset.category = post.category;
            article.dataset.description = post.summary;

            const publicationDate = new Date(
                `${post.date}T12:00:00`
            ).toLocaleDateString("en-CA", {
                year: "numeric",
                month: "long",
                day: "numeric"
            });

            const latestPostBadge = index === 0
                ? '<span class="badge">Latest post</span>'
                : "";

            article.innerHTML = `
                <div class="tags">
                    <span class="tag">${post.category}</span>
                    ${latestPostBadge}
                </div>

                <h2>${post.title}</h2>
                <p class="post-meta">${publicationDate}</p>
                <p>${post.summary}</p>

                <button
                    class="read-more"
                    type="button"
                    aria-expanded="false"
                >
                    Read more
                </button>

                <div class="post-content" hidden>
                    <p>${post.content}</p>
                </div>
            `;

            const readMoreButton = article.querySelector(".read-more");
            const postContent = article.querySelector(".post-content");

            readMoreButton.addEventListener("click", () => {
                const isExpanded =
                    readMoreButton.getAttribute("aria-expanded") === "true";

                readMoreButton.setAttribute("aria-expanded", !isExpanded);
                readMoreButton.textContent = isExpanded
                    ? "Read more"
                    : "Show less";

                postContent.hidden = isExpanded;
            });

            blogList.appendChild(article);
        });

        // Start filtering after the dynamically generated cards are available.
        setupFilter("filter-input", ".post-card");
    } catch (error) {
        blogList.innerHTML = `
            <p class="no-results">${error.message}</p>
        `;
    }
});

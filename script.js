document.addEventListener("DOMContentLoaded", function () {
    // 1. Kërkimi dhe filtrimi
    const searchInput = document.getElementById("searchInput");
    const genreFilter = document.getElementById("genreFilter");
    const resetBtn = document.getElementById("resetBtn");
    const cards = document.querySelectorAll(".movie-card");
    const noResults = document.getElementById("noResultsMessage");

    if (searchInput && genreFilter && cards.length > 0) {
        function filterCards() {
            const query = searchInput.value.trim().toLowerCase();
            const genre = genreFilter.value;
            let shown = 0;

            cards.forEach(function (card) {
                const title = card.getAttribute("data-title").toLowerCase();
                const cardGenre = card.getAttribute("data-genre");

                const matchTitle = title.includes(query);
                const matchGenre = genre === "all" || cardGenre === genre;

                if (matchTitle && matchGenre) {
                    card.style.display = "block";
                    shown++;
                } else {
                    card.style.display = "none";
                }
            });

            if (shown === 0) {
                noResults.classList.remove("hidden");
            } else {
                noResults.classList.add("hidden");
            }
        }

        searchInput.addEventListener("input", filterCards);
        genreFilter.addEventListener("change", filterCards);
        resetBtn.addEventListener("click", function () {
            searchInput.value = "";
            genreFilter.value = "all";
            filterCards();
        });
    }

    // 2. Lista e preferuarave
    const favButtons = document.querySelectorAll(".btn-fav");
    const favList = document.getElementById("favoritesList");
    const favCount = document.getElementById("favCount");
    const emptyMsg = document.getElementById("emptyFavMsg");
    let favorites = [];

    if (favButtons.length > 0 && favList) {
        function renderFavorites() {
            favList.innerHTML = "";
            favCount.textContent = favorites.length;
            emptyMsg.style.display = favorites.length === 0 ? "block" : "none";

            favorites.forEach(function (movie) {
                const li = document.createElement("li");
                li.textContent = movie;

                const removeBtn = document.createElement("button");
                removeBtn.textContent = "Hiq";
                removeBtn.className = "btn-remove";
                removeBtn.addEventListener("click", function () {
                    favorites = favorites.filter(function (item) {
                        return item !== movie;
                    });
                    renderFavorites();
                });

                li.appendChild(removeBtn);
                favList.appendChild(li);
            });
        }

        favButtons.forEach(function (btn) {
            btn.addEventListener("click", function () {
                const movie = btn.getAttribute("data-movie");
                if (!favorites.includes(movie)) {
                    favorites.push(movie);
                    renderFavorites();
                }
            });
        });
    }

    // 3. Validimi i formularit
    const form = document.getElementById("contactForm");
    const formMsg = document.getElementById("formMessage");

    if (form && formMsg) {
        form.addEventListener("submit", function (e) {
            e.preventDefault();

            const emri = document.getElementById("emri").value.trim();
            const email = document.getElementById("email").value.trim();
            const zhanri = document.getElementById("zhanri").value;
            const komenti = document.getElementById("komenti").value.trim();

            if (emri.length < 3) {
                formMsg.textContent = "Emri duhet të ketë të paktën 3 karaktere.";
                formMsg.className = "msg error";
                return;
            }

            if (komenti.length < 10) {
                formMsg.textContent = "Sugjerimi duhet të ketë të paktën 10 karaktere.";
                formMsg.className = "msg error";
                return;
            }

            formMsg.textContent = "U regjistrua si demonstrues: " + emri + " (" + email + "), zhanri: " + zhanri + ".";
            formMsg.className = "msg success";
            form.reset();
        });
    }
});
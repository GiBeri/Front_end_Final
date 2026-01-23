const popular_moviesContainer = document.getElementById("movies_popular_movies")
const highest_ratingContainer = document.getElementById("movies_highest_rating")
const most_watchedContainer = document.getElementById("movies_most_watched")
const burgerBtn = document.getElementById("burger_menu")
const navUl = document.getElementById("nav_ul")
async function getMovies(x, container) {
    try {
        const response = await fetch("./Film.JSON")
        const data = await response.json()
        var counter = 0
        data.forEach(movie => {

            if (counter < Number(x) && Math.random() > 0.5) {
                const card = document.createElement("div")
                card.className = "movie1"

                card.innerHTML = `
                        <img class="movie_poster" src="${movie.Poster}" alt="movie poster">
                        <h4 class="movie_title">${movie.Title}</h4>
                        <div class="movie_details">
                            <h4 class="movie_rating">IMDB ${movie.imdbRating}</h4>
                            <h4 class="movie_quality">HD</h4>
                            <h4 class="movie_year">${movie.Year}</h4>
                        </div>`

                container.appendChild(card)
                counter += 1
            }
        });

    } catch (error) {
        console.log(error);

    }
}

getMovies(6, popular_moviesContainer)
getMovies(6, highest_ratingContainer)
getMovies(6, most_watchedContainer)

burgerBtn.addEventListener("click", () => {
    navUl.classList.toggle("active")
})

window.addEventListener("scroll", () => {
    const header = document.querySelector(".header")
    header.classList.toggle("sticky", window.scrollY > 50)
});
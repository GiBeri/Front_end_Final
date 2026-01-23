const moviesContainer = document.getElementById("movies")

const burgerBtn = document.getElementById("burger_menu")
const navUl = document.getElementById("nav_ul")

const params = new URLSearchParams(window.location.search);
const type = params.get("type");
const value = params.get("value");

async function getMovies(x) {
    try {
        const response = await fetch("./Film.JSON")
        const data = await response.json()
        var counter = 0
        data.forEach(movie => {

            if (counter < Number(x)) {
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

                moviesContainer.appendChild(card)
                counter += 1
            }
        });

    } catch (error) {
        console.log(error);

    }
}

getMovies(50)

burgerBtn.addEventListener("click", () => {
    navUl.classList.toggle("active")
})

window.addEventListener("scroll", () => {
    const header = document.querySelector(".header")
    header.classList.toggle("sticky", window.scrollY > 50)
});


document.getElementById(type).innerText = value;
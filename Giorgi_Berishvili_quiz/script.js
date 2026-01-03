const usersContainer = document.getElementById("users")
const loadingtext = document.getElementById("loading")
const showBtn = document.getElementById("showBtn")

async function getUsers() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users")
        const data = await response.json()

        loadingtext.style.display = "none"

        data.forEach(user => {
            const card = document.createElement("div")
            card.className = "card"

            card.innerHTML = `
                <p>${user.id}</p>
                <p>${user.username}</p>
                <p>${user.name}</p>
                <p>${user.email}</p>
                <p>${user.address.street}</p>
                <p>${user.address.suite}</p>
                <p>${user.address.city}</p>
                <p>${user.address.zipcode}</p>
                <p>${user.address.geo.lat}</p>
                <p>${user.address.geo.lng}</p>`

            usersContainer.appendChild(card)
        });

    } catch (error) {
        loadingtext.textContent = "error"
        console.log(error);

    }
}

showBtn.addEventListener("click", getUsers)
const apiKey = "9d32055a34mshff439ce267553e8p176ef9jsndfa5b5289b4"; // replace with your key
const apiUrl = "https://open-weather13.p.rapidapi.com/city?units=metric&lang=EN&city=";

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");

const weatherIcon = document.querySelector(".weather img");

// API options
const options = {
    method: "GET",
    headers: {
        "x-rapidapi-host": "open-weather13.p.rapidapi.com",
        "x-rapidapi-key": apiKey
    }
};

// Fetch weather
async function checkWeather(city) {
    try {
        const response = await fetch(apiUrl + city, options);

        // ❌ invalid city
        if (response.status === 404) {
            document.querySelector(".error").style.display = "block";
            document.querySelector(".weather").style.display = "none";
            return;
        }

        const data = await response.json();
        console.log(data);

        // ✅ update UI
        document.querySelector(".city").innerHTML = data.name;
        document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
        document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
        document.querySelector(".wind").innerHTML = data.wind.speed + " km/h";

        // Weather icon change
        const weatherMain = data.weather[0].main;

        if (weatherMain === "Clouds") {
            weatherIcon.src = "img/clouds.png";
        } else if (weatherMain === "Clear") {
            weatherIcon.src = "img/clear.png";
        } else if (weatherMain === "Rain") {
            weatherIcon.src = "img/rain.png";
        } else if (weatherMain === "Drizzle") {
            weatherIcon.src = "img/drizzle.png";
        } else if (weatherMain === "Mist") {
            weatherIcon.src = "img/mist.png";
        }

        document.querySelector(".weather").style.display = "block";
        document.querySelector(".error").style.display = "none";

    } catch (error) {
        console.error("Error:", error);
    }
}

// 🔍 button click
searchBtn.addEventListener("click", () => {
    checkWeather(searchBox.value);
});

// ⌨️ press Enter
searchBox.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        checkWeather(searchBox.value);
    }
});
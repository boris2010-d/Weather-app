// Вземаме елементите от HTML
const input = document.getElementById("city-input");
const searchBtn = document.getElementById("search-btn");
const errorMsg = document.getElementById("error-msg");

const cityName = document.getElementById("city-name");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");
const wind = document.getElementById("wind");
const weatherBox = document.getElementById("weather-box");

// Основна функция с fetch()
function getWeather(city) {
    const API_KEY = "39935ee879cea278a3a5f968eadce457";
    
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

    fetch(url)
        .then(res => res.json())
        .then(data => {
            console.log("Weather data:", data);

            // Тук по-късно ще добавим:
            // - проверка за грешки
            // - показване на данните в HTML
            // - премахване на .hidden
        })
        .catch(err => {
            console.error("Fetch error:", err);
            errorMsg.textContent = "An error occurred. Try again.";
        });
}

// Когато натиснем бутона
searchBtn.addEventListener("click", () => {
    const city = input.value.trim();

    if (city === "") {
        errorMsg.textContent = "Please enter a city name.";
        return;
    }

    errorMsg.textContent = ""; // изчистваме грешката
    getWeather(city);
});

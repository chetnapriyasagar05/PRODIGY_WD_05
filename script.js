const API_KEY = "fec6532648e56d2dd973cef0ff4df619";


// Search weather by city
async function searchWeather() {

    const city = document.getElementById("cityInput").value;

    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    const url =
    `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message);
        }

        showWeather(data);

    } catch (error) {
        alert("City not found!");
    }
}

async function getWeather() {

    const city = document.getElementById("city").value;

    if (city === "") {
        document.getElementById("error").innerText =
            "Please enter a city name";
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${fec6532648e56d2dd973cef0ff4df619}&units=metric`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message);
        }

        showWeather(data);

    } catch (error) {
        document.getElementById("error").innerText =
            "City not found or API error!";
    }
}

function showWeather(data) {

    document.getElementById("error").innerText = "";

    document.getElementById("cityName").innerText =
        data.name;

    document.getElementById("temp").innerText =
        Math.round(data.main.temp) + " °C";

    document.getElementById("description").innerText =
        data.weather[0].description;

    document.getElementById("humidity").innerText =
        "Humidity: " + data.main.humidity + "%";

    document.getElementById("wind").innerText =
        "Wind Speed: " + data.wind.speed + " m/s";
}

function getLocation() {

    if (navigator.geolocation) {

        navigator.geolocation.getCurrentPosition(
            async function(position) {

                const lat = position.coords.latitude;
                const lon = position.coords.longitude;

                const url =
                    `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;

                try {
                    const response = await fetch(url);
                    const data = await response.json();

                    if (!response.ok) {
                        throw new Error(data.message);
                    }

                    showWeather(data);

                } catch (error) {
                    document.getElementById("error").innerText =
                        "Unable to fetch weather data.";
                }
            },
            function() {
                document.getElementById("error").innerText =
                    "Location permission denied.";
            }
        );

    } else {
        alert("Geolocation is not supported!");
    }
}
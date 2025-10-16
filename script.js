document.addEventListener('DOMContentLoaded', () => {
    const searchButton = document.getElementById('search-button');
    const cityInput = document.getElementById('city-input');
    const weatherInfo = document.querySelector('.weather-info');

    searchButton.addEventListener('click', () => {
        const cityName = cityInput.value.trim();
        if (cityName) {
            getWeather(cityName);
        } else {
            alert('Lütfen bir şehir adı girin.');
        }
    });

    function getWeather(city) {
        // Geliştirme için sahte veri
        const fakeData = {
            name: city,
            main: {
                temp: 22,
                humidity: 55
            },
            weather: [
                {
                    description: 'açık'
                }
            ]
        };

        // Gerçek API çağrısı yerine sahte veriyi kullan
        displayWeather(fakeData);
    }

    function displayWeather(data) {
        const { name, main, weather } = data;
        weatherInfo.innerHTML = `
            <h2>${name}</h2>
            <p>Sıcaklık: ${main.temp}°C</p>
            <p>Nem: %${main.humidity}</p>
            <p>Durum: ${weather[0].description}</p>
        `;
    }
});
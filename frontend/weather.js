const searchBtn = document.getElementById('search-btn');
const cityInput = document.getElementById('city-input');




searchBtn.addEventListener('click', async() => {
    const city = cityInput.value.trim();
    if (!city) return alert('Please enter a city');

    try {
        const { data } = await axios.get(`/weather/${city}`);

        if (data.cod !== 200) {
            alert(data.message || 'City not found');
            return;
        }
        //  console.log(data);
        //  // Update UI
        document.getElementById('city-name').textContent = data.name, data.;
        document.getElementById('temperature').textContent = `${data.main.temp} °C`;
        document.getElementById('description').textContent = data.weather[0].description;

        //  // Weather icon
        const iconCode = data.weather[0].icon;
        document.getElementById('weather-icon').src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
        document.getElementById('weather-icon').alt = data.weather[0].description;

    } catch (error) {

        alert('Error fetching weather');
    }
});
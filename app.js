const API_KEY = "b213e5c992a74562a07162625260501";

async function getWeather() {
  const city = document.getElementById("cityInput").value;
  const error = document.getElementById("error");
  const box = document.getElementById("weatherBox");

  if (city === "") {
    error.innerText = "Please enter a city name";
    box.style.display = "none";
    return;
  }

  try {
    const response = await fetch(
      `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}`
    );

    if (!response.ok) {
      throw new Error("City not found");
    }

    const data = await response.json();

    document.getElementById("city").innerText =
      `${data.location.name}, ${data.location.country}`;

    document.getElementById("temp").innerText =
      `${data.current.temp_c}°C`;

    document.getElementById("condition").innerText =
      data.current.condition.text;

    document.getElementById("humidity").innerText =
      data.current.humidity;

    document.getElementById("wind").innerText =
      data.current.wind_kph;

    document.getElementById("feels").innerText =
      data.current.feelslike_c;

    document.getElementById("icon").src =
      "https:" + data.current.condition.icon;

    box.style.display = "block";
    error.innerText = "";

  } catch (err) {
    error.innerText = "City not found or API error";
    box.style.display = "none";
  }
}

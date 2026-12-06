"use strict";

const CONDITIONS = [
  [0, "clear sky", "sun"],
  [2, "partly cloudy", "cloud-sun"],
  [3, "overcast", "cloud"],
  [48, "fog", "smog"],
  [57, "drizzle", "cloud-rain"],
  [67, "rain", "cloud-rain"],
  [77, "snow", "snowflake"],
  [82, "rain showers", "cloud-sun-rain"],
  [86, "snow showers", "snowflake"],
  [99, "thunderstorm", "bolt"],
];

function describe(code, isDay = true) {
  const [, text, icon] = CONDITIONS.find(([max]) => code <= max) ?? CONDITIONS.at(-1);
  return { text, src: `static/assets/icons/${isDay ? icon : icon.replace("sun", "moon")}.png` };
}

const weatherIcon = (src, className) => el("img", { src, alt: "", className });
const degrees = (value) => `${Math.round(value)}°`;

function renderWeather({ current, daily }) {
  const now = describe(current.weather_code, current.is_day);
  const temperature = `${degrees(current.temperature_2m)}C`;

  $("#temp").append(weatherIcon(now.src, "temp-icon"), temperature);
  $("#weather-now").append(
    el("h2", { className: "location", textContent: CONFIG.weather.location }),
    el("p", { className: "condition" }, weatherIcon(now.src, "icon"), now.text),
    el("p", {}, el("span", { className: "muted", textContent: "Temperature " }), temperature),
    el("p", { className: "stats" },
      `Humidity ${Math.round(current.relative_humidity_2m)}%`, el("br"),
      `Wind ${Math.round(current.wind_speed_10m)} km/h`),
  );

  const days = daily.time.slice(1).map((date, i) => {
    const day = describe(daily.weather_code[i + 1]);
    return el("li", { title: day.text },
      el("span", { textContent: new Date(date).toLocaleDateString("en-US", { weekday: "short", timeZone: "UTC" }) }),
      weatherIcon(day.src, "icon-small"),
      el("span", {},
        `${degrees(daily.temperature_2m_max[i + 1])} `,
        el("span", { className: "muted", textContent: degrees(daily.temperature_2m_min[i + 1]) })),
    );
  });
  $("#forecast").append(...days);
}

const { latitude, longitude } = CONFIG.weather;
fetch(
  `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}` +
    "&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code,is_day" +
    "&daily=weather_code,temperature_2m_max,temperature_2m_min&forecast_days=6&timezone=auto",
)
  .then((response) => response.json())
  .then(renderWeather)
  .catch(() => {
    $("#weather-now").textContent = "Couldn't load the weather. Check the coordinates in config.js.";
  });

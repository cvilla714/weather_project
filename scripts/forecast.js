// Weather data by Open-Meteo.com, which does not need an API key.
const cityUrl = "https://geocoding-api.open-meteo.com/v1/search";
const weatherUrl = "https://api.open-meteo.com/v1/forecast";

// WMO weather code: [description, day icon, night icon]
const conditions = {
  0: ["Clear sky", 1, 33],
  1: ["Mainly clear", 2, 34],
  2: ["Partly cloudy", 3, 35],
  3: ["Overcast", 7, 7],
  45: ["Fog", 11, 11],
  48: ["Freezing fog", 11, 11],
  51: ["Light drizzle", 12, 12],
  53: ["Drizzle", 12, 12],
  55: ["Heavy drizzle", 12, 12],
  56: ["Light freezing drizzle", 26, 26],
  57: ["Freezing drizzle", 26, 26],
  61: ["Light rain", 18, 18],
  63: ["Rain", 18, 18],
  65: ["Heavy rain", 18, 18],
  66: ["Light freezing rain", 26, 26],
  67: ["Freezing rain", 26, 26],
  71: ["Light snow", 22, 22],
  73: ["Snow", 22, 22],
  75: ["Heavy snow", 22, 22],
  77: ["Snow grains", 22, 22],
  80: ["Light showers", 12, 12],
  81: ["Showers", 12, 12],
  82: ["Heavy showers", 12, 12],
  85: ["Light snow showers", 19, 19],
  86: ["Heavy snow showers", 19, 19],
  95: ["Thunderstorm", 15, 15],
  96: ["Thunderstorm with hail", 15, 15],
  97: ["Heavy thunderstorm", 15, 15],
  99: ["Thunderstorm with heavy hail", 15, 15],
};

const getData = async (url) => {
  const response = await fetch(url).catch(() => null);
  if (!response || !response.ok) {
    throw new Error("Could not get the weather. Please try again later.");
  }
  return response.json();
};

const getCity = async (city) => {
  const query = `?name=${encodeURIComponent(city)}&count=1&language=en`;
  const { results } = await getData(cityUrl + query);
  if (!results || !results.length) {
    throw new Error(`No city found for "${city}".`);
  }
  return results[0];
};

const getWeather = async ({ latitude, longitude }) => {
  const query = `?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code,is_day&timeformat=unixtime`;
  const { current } = await getData(weatherUrl + query);
  const isDayTime = current.is_day === 1;
  const [text, dayIcon, nightIcon] = conditions[current.weather_code] || ["Unknown", 7, 7];
  return {
    text,
    icon: isDayTime ? dayIcon : nightIcon,
    isDayTime,
    celsius: current.temperature_2m,
    time: new Date(current.time * 1000),
  };
};

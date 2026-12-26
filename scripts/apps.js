const cityForm = document.querySelector("form");
const card = document.querySelector(".card");
const details = document.querySelector(".details");
const time = document.querySelector("img.time");
const icon = document.querySelector(".icon img");
const message = document.querySelector(".message");
const updateUI = (data) => {
  const { cityDetails, weatherDetails } = data;

  details.innerHTML = `
    <h5 class="my-3">${cityDetails.name}</h5>
    <div class="my-3">${weatherDetails.text}</div>
    <div class="display-4 my-4">
	    <span>${Math.round(weatherDetails.celsius)}</span>
	    <span>&deg;C</span>
    </div>
    `;

  const iconSrc = `img/icons/${weatherDetails.icon}.svg`;
  icon.setAttribute("src", iconSrc);
  let timeSrc = weatherDetails.isDayTime ? "img/day.svg" : "img/night.svg";
  time.setAttribute("src", timeSrc);

  if (card.classList.contains("d-none")) {
    card.classList.remove("d-none");
  }
};

const updateCity = async (city) => {
  const cityDetails = await getCity(city);
  const weatherDetails = await getWeather(cityDetails);
  return {
    cityDetails: cityDetails,
    weatherDetails: weatherDetails,
  };
};

const showCity = async (city) => {
  try {
    updateUI(await updateCity(city));
    message.textContent = "";
    localStorage.setItem("ultimaciudad", city);
  } catch (error) {
    card.classList.add("d-none");
    message.textContent = error.message;
  }
};

cityForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const city = cityForm.city.value.trim();
  cityForm.reset();
  if (city) showCity(city);
});

const lastCity = localStorage.getItem("ultimaciudad");
if (lastCity) showCity(lastCity);

    const apikey = "44b316562fa15b0184be7ceae1fdde7b";
const input = document.querySelector(".city");
const searchbtn = document.querySelector(".enterbtn");
const weatherInfo = document.querySelector(".weather-info");
const findoutMsg = document.querySelector(".findout-msg");
const notFoundMsg = document.querySelector(".not-found");

async function getweather(city){
    if (!city) {
        weatherInfo.style.display = "none";
        notFoundMsg.style.display = "none";
        findoutMsg.style.display = "block";
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?units=metric&q=${encodeURIComponent(city)}&appid=${apikey}`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "City not found");
        }

        document.querySelector(".city-name span").innerText = data.name;
        document.querySelector(".temp h2").innerText = Math.round(data.main.temp) + "°C";
        document.querySelector(".humidity p").innerText = "Humidity: " + data.main.humidity + "%";
        document.querySelector(".wind p").innerText = "Wind: " + data.wind.speed + " m/s";
        document.querySelector(".date").innerText = today;
        weatherIcon.src = getWeatherIcon(data.weather[0].main);
        weatherIcon.alt = data.weather[0].description;

        findoutMsg.style.display = "none";
        notFoundMsg.style.display = "none";
        weatherInfo.style.display = "block";
    } catch (error) {
        console.error(error);
        weatherInfo.style.display = "none";
        findoutMsg.style.display = "none";
        notFoundMsg.style.display = "block";
    }
}


//..................................................weather icon...........................................\\\
const weatherIcon = document.querySelector(".cond_img img");

function getWeatherIcon(weatherMain) {
    switch (weatherMain) {
        case "Clear":
            return "assets/weather/clear.svg";
        case "Clouds":
            return "assets/weather/clouds.svg";
        case "Rain":
        case "Drizzle":
            return "assets/weather/rain.svg";
        case "Thunderstorm":
            return "assets/weather/thunderstorm.svg";
        case "Snow":
            return "assets/weather/snow.svg";
        default:
            return "assets/weather/atmosphere.svg";
    }
}




///..................................................button-search...........................................\\\
searchbtn.addEventListener("click",()=>{
        getweather(input.value.trim());
    })

//..................................................enter key function ...........................................\\\
input.addEventListener("keydown",(e)=>{
    if(e.key==="Enter"){
        getweather(input.value.trim());
    }
}); 

//.............................................date for today................................................//
const getdate=new Date();
const options={
            weekday:"short",
            month:"short",
            day:"numeric",
            year:"numeric"
        }
const today=getdate.toLocaleString("en-US",options);

function updateInitialState() {
    if (input.value.trim() === "") {
        findoutMsg.style.display = "block";
        weatherInfo.style.display = "none";
        notFoundMsg.style.display = "none";
    } else {
        findoutMsg.style.display = "none";
        weatherInfo.style.display = "block";
        notFoundMsg.style.display = "none";
    }
}

updateInitialState();



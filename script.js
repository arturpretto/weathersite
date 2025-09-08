const city = document.querySelector('.searchbox')
const button = document.querySelector('.searchbtn')
const apiKey = '4aa21dba97a99f40ae8508d7562b9fd2'

const weatherInfoSection = document.querySelector('.weatherinfo')
const notFoundSection = document.querySelector('.citynotfound') 
const searchCitySection = document.querySelector('.searchcity')

const countrytxt = document.querySelector('.country')
const temptxt = document.querySelector('.temp')
const conditiontxt = document.querySelector('.conditiontxt')
const humidityvalue = document.querySelector('.humidityvalue')
const airvalue = document.querySelector('.airvalue')
const currentdate = document.querySelector('.currentdate')
const weatherImg = document.querySelector('.weatherimg')

button.addEventListener('click', verifyBox)

function verifyBox() {
    if (city.value.trim() != '') {
        searchCity(city.value)
    }
    return false
}

async function searchCity(city) {
    const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&lang=pt_br&units=metric`)
    const data = await response.json()

    changeInfo(data)
}

function getWeatherImg(id) {
    if (id <= 232) return 'thunderstorm.svg'
    if (id <= 321) return 'drizzle.svg'
    if (id <= 531) return 'rain.svg'
    if (id <= 622) return 'snow.svg'
    if (id <= 781) return 'atmosphere.svg'
    if (id <= 800) return 'clear.svg'
    if (id <= 804) return 'clouds.svg'
    else return 'clouds.svg'
}

function getCurrentDate() {
    const today = new Date()
    const options = {
        weekday: 'short',
        day: '2-digit',
        month: 'short'
    }

    return today.toLocaleDateString('pt-BR', options).toUpperCase()
}

function changeInfo(data) {
    if (data.cod != 200) {
        showDisplay(notFoundSection)
    }

    const {
        name: country,
        main: { temp, humidity },
        weather: [{ id, main, description }],
        wind: speed
    } = data

    countrytxt.textContent = country.toUpperCase()
    temptxt.textContent = Math.round(temp) + '°C'
    conditiontxt.textContent = description.toUpperCase()
    humidityvalue.textContent = humidity + '%'
    document.getElementsByClassName('.airvalue').innerHTML = speed + 'M/s'
    currentdate.textContent = getCurrentDate()

    weatherImg.src = `img/${getWeatherImg(id)}`

    showDisplay(weatherInfoSection)
}

function showDisplay(section) {
    [weatherInfoSection, notFoundSection, searchCitySection]
        .forEach(section => section.style.display = 'none')
      
    section.style.display = 'flex'
}
const input = document.querySelector('#input');
const btn = document.querySelector('#btn');
const imgResult = document.querySelector('#image-result');
const tempResult = document.querySelector('.temp');
const errorResult = document.querySelector('.error-message');
const displayContainer = document.querySelector('.display');

const apiUrl = async () => {

    // first clear the previous result
    errorResult.innerHTML = '';
    tempResult.innerHTML = '';
    imgResult.src = '';

    const cityName = input.value;
    const response = await fetch(`https://api.weatherapi.com/v1/current.json?key=0c80b2b56f1943ada19100744230103&q=${cityName}&aqi=no`);

    const result = await response.json();
    try {

        const temp = result.current.temp_c;
        const condition = result.current.condition.text;
        const name = result.location.name;
        const region = result.location.region;
        const country = result.location.country;

        // result showing in Frontend
        tempResult.innerHTML = `Temperature: ${temp}°C <br> City: ${name} <br> Region: ${region} <br> Country: ${country}`;
        displayContainer.style.backgroundColor = '#ffffff';
        console.log(result);
        console.log(condition);

        // Condition as per base on weather
        if (condition === 'Partly Cloudy') {
            
            imgResult.src = './images/cloudy.svg';
        }
        else if (condition === 'Sunny') {
            imgResult.src = './images/day.svg';
        }
        else if (condition === 'rain') {
            imgResult.src = './images/rainy-2.svg';
        }
        else if (condition === 'Patchy rain nearby') {
            imgResult.src = './images/rainy-1.svg';
        }
        else if (condition === 'snow') {
            imgResult.src = './images/snowy-1.svg';
        }
        else{
            imgResult.src = './images/thunder.svg';
        }

    }
    catch (error) {
        const message = result.error.message;
        errorResult.innerHTML = message;
    }
    input.value = '';
}

btn.addEventListener('click', apiUrl);

// On enter press 
input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        apiUrl();
    }
});

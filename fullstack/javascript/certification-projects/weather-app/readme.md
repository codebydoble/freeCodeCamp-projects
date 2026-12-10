# Build a Weather App

Build an app that is functionally similar to [this example project](https://www.freecodecamp.org/learn/javascript-v9/lab-weather-app/lab-weather-app). Try not to copy the example project, give it your own personal style.

In this lab, you'll build an app that provides weather information from different cities.

You will use a weather API. The output data has the following format:

```API
{
  "weather": [
    {
      "main": "Clear",
      "description": "clear sky",
      "icon": "https://cdn.freecodecamp.org/weather-icons/01n.png" // icon representing the weather
    }
  ],
  "main": {
    "temp": 2.62, // temperature in C
    "feels_like": 0.84, // temperature in C
    "temp_min": 1.72, // min temperature of the day in C
    "temp_max": 3.49, // max temperature of the day in C
    "pressure": 1010, // atmospheric pressure in hPa
    "humidity": 81 // humidity in %
  },
  "visibility": 10000, // distance in meters
  "wind": {
    "speed": 1.79, // speed of the wind in m/s
    "deg": 285, // orientation of the wind in degrees
    "gust": 3.13 // gust speed in m/s
  },
  "name": "London"
}
```

## Objective

Fulfill the user stories below and get all the tests to pass to complete the lab.

## User Stories

1. [x] You should have a <code>button</code> element with an `id` of `get-weather-btn`.

2. [x] You should have a <code>select</code> element with seven <code>option</code> elements nested within it. The first option should have an empty string as its text and `value` attribute. The rest should have the following for their text and values (with the value being lowercase):

   - `New York`
   - `Los Angeles`
   - `Chicago`
   - `Paris`
   - `Tokyo`
   - `London`

3. [x] If no city is selected, pressing the button should do nothing.

4. [x] If a city is selected, elements to show the weather should appear:

   - You should have an <code>img</code> element with the id `weather-icon` for displaying the weather icon.
   - You should have an element with the id `main-temperature` for displaying the main temperature.
   - You should have an element with the id `feels-like` for displaying what the temperature feels like.
   - You should have an element with the id `humidity` for displaying the amount of humidity in air.
   - You should have an element with the id `wind` for displaying the wind speed.
   - You should have an element with the id `wind-gust` for displaying the wind gust.
   - You should have an element with the id `weather-main` for displaying the main weather type.
   - You should have an element with the id `location` for displaying the current location.

5. [x] You should have an asynchronous function named <code>getWeather</code> that fetches the weather information from the <code>https://weather-proxy.freecodecamp.rocks/api/city/<CITY></code> API and returns it. Note that this API returns data using the metric system, that means m/s for wind speed, and Celsius for the temperature.
6. [x] The <code>getWeather</code> asynchronous function should accept a city as its argument.
7. [x] You should handle any errors that occur within the <code>getWeather</code> function and log them to the console.
8. [x] You should have an asynchronous <code>showWeather</code> function that accepts a city as parameter.
9. [x] The <code>showWeather</code> function should call the <code>getWeather</code> function to retrieve the weather data for the selected city from the dropdown.
10. [x] If the <code>getWeather</code> function had an error, the app should only show an alert that says `Something went wrong, please try again later`, without changing the displayed weather.
11. [x] If the data from <code>getWeather</code> are usable, the <code>showWeather</code> function should display the weather data in the corresponding elements. If a certain value from the API is <code>undefined</code>, you should write <code>N/A</code> in the corresponding element.

**Note**: Neither the <code>getWeather</code> function nor the <code>showWeather</code> function should be declared using const, since the tests need to reassign them. Also, the tests will take time to complete, so as long as you see // running tests in the console, they are being executed.

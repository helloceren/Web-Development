# Day 21 - Fetch API

## What is an API?

An **API (Application Programming Interface)** allows a web application to communicate with another service and receive data.

Example:

```text
Weather App
    ↓
API Request
    ↓
Weather API
    ↓
Weather Data
    ↓
JavaScript
    ↓
Web Page
```

APIs can provide:

* Weather data
* Movies
* News
* Maps
* Currency exchange rates
* Products
* User information

---

# What is Fetch API?

The **Fetch API** is used to make HTTP requests and retrieve data from APIs.

```javascript
fetch(url);
```

`fetch()` returns a **Promise**.

Example:

```javascript
fetch(url)
    .then(response => response.json())
    .then(data => {
        console.log(data);
    });
```

---

# HTTP Requests

Common HTTP methods:

```text
GET     → Get data
POST    → Send/create data
PUT     → Update data
PATCH   → Partially update data
DELETE  → Delete data
```

For a Weather App, we normally use:

```text
GET
```

because we are requesting weather data.

---

# API URL

An API request usually uses a URL.

Example:

```javascript
const API_URL = "https://api.example.com/weather";
```

An API URL can contain parameters:

```text
https://api.example.com/weather?q=London&units=metric
```

Here:

```text
q=London
```

means the city is London.

```text
units=metric
```

means metric units are requested.

---

# API Key

Many APIs require an API key.

```javascript
const API_KEY = "YOUR_API_KEY";
```

The key is usually added to the API URL:

```javascript
const API_URL =
    `https://api.example.com/weather?q=${city}&appid=${API_KEY}`;
```

API keys should normally be kept private.

---

# Promises

A **Promise** represents an asynchronous operation.

A Promise can be:

```text
Pending
   ↓
Fulfilled
   or
Rejected
```

`fetch()` returns a Promise because the server needs time to respond.

---

# async / await

`async/await` is a cleaner way to work with Promises.

Example:

```javascript
async function getWeather() {
    const response = await fetch(url);
    const data = await response.json();

    console.log(data);
}
```

---

# async

The `async` keyword makes a function asynchronous.

```javascript
async function getWeather() {

}
```

An `async` function returns a Promise.

---

# await

`await` waits for a Promise to finish.

```javascript
const response = await fetch(url);
```

The process is:

```text
Send request
    ↓
Wait for response
    ↓
Continue
```

Another example:

```javascript
const data = await response.json();
```

This waits for the response to be converted into JSON.

---

# response

The first result from `fetch()` is a **Response object**.

```javascript
const response = await fetch(url);
```

The response contains information about the request.

For example:

```javascript
response.ok
response.status
```

---

# response.ok

`response.ok` tells us whether the HTTP response was successful.

```javascript
if (!response.ok) {
    throw new Error("Request failed");
}
```

Successful HTTP responses are usually:

```text
200 - 299
```

---

# HTTP Status Codes

Common status codes:

```text
200 → OK
201 → Created
400 → Bad Request
401 → Unauthorized
403 → Forbidden
404 → Not Found
500 → Server Error
```

For example:

```text
401 Unauthorized
```

can mean that an API key is missing or invalid.

---

# response.status

We can also check the exact HTTP status:

```javascript
console.log(response.status);
```

For example:

```javascript
if (response.status === 404) {
    console.log("City not found");
}
```

---

# response.json()

APIs commonly return data in **JSON** format.

Example:

```json
{
    "main": {
        "temp": 20,
        "humidity": 70
    },
    "weather": [
        {
            "description": "clear sky"
        }
    ]
}
```

We convert the response into a JavaScript object:

```javascript
const data = await response.json();
```

After that, we can access the data:

```javascript
data.main.temp
```

```javascript
data.main.humidity
```

```javascript
data.weather[0].description
```

---

# JSON

**JSON (JavaScript Object Notation)** is a common format used to exchange data.

Example:

```json
{
    "city": "London",
    "temperature": 20
}
```

After `response.json()`, the JSON data can be used like a JavaScript object.

---

# Nested Data

API data can contain objects inside objects and arrays.

Example:

```json
{
    "main": {
        "temp": 20,
        "humidity": 70
    },
    "weather": [
        {
            "description": "clear sky"
        }
    ]
}
```

Temperature:

```javascript
data.main.temp
```

Humidity:

```javascript
data.main.humidity
```

Weather description:

```javascript
data.weather[0].description
```

---

# try / catch

API requests can fail, so we use `try/catch`.

```javascript
try {

} catch (error) {

}
```

Example:

```javascript
async function getWeather() {
    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Request failed");
        }

        const data = await response.json();

        console.log(data);

    } catch (error) {
        console.log(error);
    }
}
```

---

# throw new Error()

We can create our own error:

```javascript
throw new Error("Request failed");
```

Example:

```javascript
if (!response.ok) {
    throw new Error("City not found");
}
```

The error is then handled by `catch`.

---

# Getting Input from the User

HTML:

```html
<input id="cityInput" type="text">
```

JavaScript:

```javascript
const cityInput = document.getElementById("cityInput");
```

We can get what the user typed with:

```javascript
const city = cityInput.value;
```

---

# .value

`.value` gets the current value of an input.

Example:

```javascript
const city = cityInput.value;
```

If the user enters:

```text
London
```

then:

```javascript
city
```

contains:

```text
London
```

---

# .trim()

`trim()` removes unnecessary spaces from the beginning and end of a string.

Example:

```javascript
const city = cityInput.value.trim();
```

If the user enters:

```text
   London
```

the result becomes:

```text
London
```

It is especially useful when working with user input.

---

# Empty Input Check

Before sending an API request, we should check whether the user entered anything.

```javascript
const city = cityInput.value.trim();

if (city === "") {
    return;
}
```

This prevents an unnecessary API request.

A better version can also show an error message:

```javascript
if (city === "") {
    errorMessage.textContent = "Please enter a city.";
    return;
}
```

---

# Template Literals

Template literals allow us to insert variables into strings.

They use backticks:

```javascript
`Hello ${name}`
```

Example:

```javascript
const city = "London";

const message = `Weather in ${city}`;
```

Result:

```text
Weather in London
```

---

# Dynamic API URL

Template literals are useful for creating API URLs.

```javascript
const API_URL =
    `https://api.example.com/weather?q=${city}&appid=${API_KEY}`;
```

The values of `city` and `API_KEY` are inserted into the URL.

---

# encodeURIComponent()

`encodeURIComponent()` safely encodes user input before putting it into a URL.

Example:

```javascript
const encodedCity = encodeURIComponent(city);
```

Then:

```javascript
const API_URL =
    `https://api.example.com/weather?q=${encodedCity}&appid=${API_KEY}`;
```

This is useful because city names can contain spaces or special characters.

Example:

```text
New York
```

can be safely included in a URL.

---

# DOM + Fetch API

Fetch gets the data.

The DOM displays the data.

Example:

```javascript
temperature.textContent = data.main.temp;
```

The process is:

```text
API
 ↓
JavaScript
 ↓
DOM
 ↓
Web Page
```

---

# textContent

`textContent` changes the text inside an HTML element.

Example:

```javascript
temperature.textContent = data.main.temp;
```

Another example:

```javascript
message.textContent = "City not found";
```

It is useful for displaying API results and error messages.

---

# classList

`classList` allows us to work with CSS classes using JavaScript.

Example:

```javascript
element.classList.add("active");
```

We can dynamically change the appearance of an element.

---

# classList.add()

Adds a CSS class.

```javascript
element.classList.add("active");
```

Example:

```javascript
weatherCard.classList.add("show");
```

---

# classList.remove()

Removes a CSS class.

```javascript
element.classList.remove("active");
```

Example:

```javascript
errorMessage.classList.remove("show");
```

---

# classList.contains()

Checks whether an element has a specific class.

```javascript
element.classList.contains("active");
```

It returns:

```text
true
```

or:

```text
false
```

---

# style.display

JavaScript can also directly change the display property.

Example:

```javascript
element.style.display = "none";
```

This hides the element.

To show it:

```javascript
element.style.display = "block";
```

Example:

```javascript
errorMessage.style.display = "none";
```

and:

```javascript
errorMessage.style.display = "block";
```

---

# Click Event + Fetch

We can start the API request when the user clicks a button.

HTML:

```html
<button id="searchBtn">Search</button>
```

JavaScript:

```javascript
const searchBtn = document.getElementById("searchBtn");

searchBtn.addEventListener("click", getWeather);
```

When the button is clicked:

```text
Click
 ↓
getWeather()
 ↓
Fetch API
```

---

# Weather App Flow

The complete application works like this:

```text
User enters city
        ↓
Click Search
        ↓
getWeather()
        ↓
Get input value
        ↓
trim()
        ↓
Check if input is empty
        ↓
Create API URL
        ↓
fetch()
        ↓
await response
        ↓
Check response.ok
        ↓
response.json()
        ↓
Get weather data
        ↓
Update DOM
        ↓
Show weather
```

---

# Error Handling Flow

If something goes wrong:

```text
API Request
    ↓
Error
    ↓
throw new Error()
    ↓
catch
    ↓
Show error message
```

Example:

```javascript
try {
    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error("City not found");
    }

    const data = await response.json();

} catch (error) {
    errorMessage.textContent = error.message;
}
```

---

# Complete Weather Request

A basic structure for the Weather App:

```javascript
const API_KEY = "YOUR_API_KEY";

async function getWeather() {

    const city = cityInput.value.trim();

    if (city === "") {
        errorMessage.textContent = "Please enter a city.";
        return;
    }

    const encodedCity = encodeURIComponent(city);

    const API_URL =
        `https://api.example.com/weather?q=${encodedCity}&appid=${API_KEY}`;

    try {

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Weather data could not be retrieved.");
        }

        const data = await response.json();

        temperature.textContent = data.main.temp;
        humidity.textContent = data.main.humidity;
        description.textContent =
            data.weather[0].description;

    } catch (error) {

        errorMessage.textContent = error.message;

    }
}
```

---

# Important JavaScript Methods and Properties

## Input

```javascript
input.value
```

Gets the input value.

---

## trim()

```javascript
text.trim()
```

Removes spaces from the beginning and end of a string.

---

## textContent

```javascript
element.textContent = "Hello";
```

Changes the text of an element.

---

## classList.add()

```javascript
element.classList.add("active");
```

Adds a class.

---

## classList.remove()

```javascript
element.classList.remove("active");
```

Removes a class.

---

## classList.contains()

```javascript
element.classList.contains("active");
```

Checks whether a class exists.

---

## style.display

```javascript
element.style.display = "none";
```

Changes the display style.

---

## encodeURIComponent()

```javascript
encodeURIComponent(city)
```

Safely encodes text for use in a URL.

---

# Important Fetch Concepts

### fetch()

```javascript
fetch(url)
```

Sends an HTTP request.

### await

```javascript
await fetch(url)
```

Waits for the Promise.

### response.ok

```javascript
response.ok
```

Checks whether the response was successful.

### response.status

```javascript
response.status
```

Gets the HTTP status code.

### response.json()

```javascript
response.json()
```

Converts the response to JSON data.

### try/catch

```javascript
try {

} catch (error) {

}
```

Handles errors.

### throw

```javascript
throw new Error("Something went wrong");
```

Creates an error manually.

---

# API Error vs JavaScript Error

These are not always the same thing.

### API Error

The server responds with an unsuccessful status.

Example:

```text
401 Unauthorized
404 Not Found
```

We can detect this with:

```javascript
if (!response.ok) {
    throw new Error("Request failed");
}
```

### JavaScript Error

An error can also happen in our own code.

For example, trying to access something incorrectly:

```javascript
data.main.temp
```

when `data.main` does not exist.

`try/catch` helps us handle errors that occur during the request and processing.

---

# Day 21 Project - Weather App

The project combines everything learned today:

* HTML
* CSS
* JavaScript
* DOM
* Events
* API
* Fetch API
* HTTP requests
* API key
* Promises
* `async`
* `await`
* JSON
* `response.ok`
* `response.status`
* `response.json()`
* `try/catch`
* `throw new Error()`
* `.value`
* `.trim()`
* Empty input validation
* Template literals
* `${variable}`
* `encodeURIComponent()`
* `textContent`
* `classList`
* `classList.add()`
* `classList.remove()`
* `classList.contains()`
* `style.display`
* Nested API data
* Error messages
* DOM updates

---

# Final Mental Model

Remember the entire process:

```text
USER
 ↓
Enters city
 ↓
input.value
 ↓
trim()
 ↓
Empty input check
 ↓
encodeURIComponent()
 ↓
Create API URL
 ↓
fetch()
 ↓
await response
 ↓
response.ok
 ↓
response.json()
 ↓
JavaScript Object
 ↓
Read nested data
 ↓
textContent / classList / style.display
 ↓
DOM
 ↓
WEATHER APP
```

## Day 21 Summary

**Day 21 = Fetch API + APIs + HTTP + JSON + async/await + Promises + error handling + DOM + user input + Weather App**

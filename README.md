## Backend API Project
### Project Description

This project is a backend application built with Node.js and Express.
It demonstrates how to work with external APIs and return data to the user.

### The application uses:

OpenWeather API to get weather information

News API to get current news

All requests are handled on the server side.

Technologies Used

Node.js

Express

Axios

Dotenv

OpenWeather API

News API

### Project Structure
backend-project/
│
├── server.js
├── package.json
├── .env
├── public/
│   └── index.html
└── README.md

### Installation and Setup

Install dependencies:

npm install


Create a .env file and add:

PORT=3000
WEATHER_API_KEY=your_openweather_key
NEWS_API_KEY=your_newsapi_key


Start the server:

node server.js


If everything works correctly, you will see:

Server running on port 3000

##### API Usage
Weather API
GET http://localhost:3000/weather?city=Astana


##### Returns:

temperature

feels like temperature

weather description

wind speed

country

##### News API
GET http://localhost:3000/news


Returns a list of news articles.

Testing

You can test the API using:

Browser

Postman

Screenshots of successful requests are included in the project.

### Conclusion

This project demonstrates how to:

build a backend server with Express

work with external APIs

use environment variables securely

return structured JSON responses

All project requirements are completed.
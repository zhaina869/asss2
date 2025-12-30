const express = require("express");
const axios = require("axios");
require("dotenv").config();
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;


app.get("/", (req, res) => {
  res.send("Server is running");
});


app.get("/weather", async (req, res) => {
  const city = req.query.city || "Almaty";

  try {
    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${process.env.WEATHER_API_KEY}&units=metric`
    );

    const data = response.data;

    res.json({
      temperature: data.main.temp,
      feels_like: data.main.feels_like,
      description: data.weather[0].description,
      wind: data.wind.speed,
      country: data.sys.country,
      coordinates: data.coord,
      rain: data.rain ? data.rain["3h"] : 0
    });

  } catch (error) {
    res.status(500).json({ error: "Weather data not found" });
  }
});

app.get("/news", async (req, res) => {
  try {
    const response = await axios.get(
      `https://newsapi.org/v2/top-headlines?country=us&apiKey=${process.env.NEWS_API_KEY}`
    );
    res.json(response.data.articles.slice(0, 5));
  } catch (err) {
    res.status(500).json({ error: "News not available" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

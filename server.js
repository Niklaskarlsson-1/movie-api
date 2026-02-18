require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const Movie = require("./models/Movie");

const app = express();

app.use(cors());

app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error(err));

mongoose.connection.once("open", async () => {
  const count = await Movie.countDocuments();

  if (count === 0) {
    await Movie.insertMany([
      { title: "Matrix", year: 1999, rating: 10 },
      { title: "Inception", year: 2010, rating: 9 },
      { title: "Interstellar", year: 2014, rating: 9 },
      { title: "Gladiator", year: 2000, rating: 8 },
      { title: "Avatar", year: 2009, rating: 7 },
      { title: "The Dark Knight", year: 2008, rating: 9 },
      { title: "Pulp Fiction", year: 1994, rating: 9 },
      { title: "Fight Club", year: 1999, rating: 8 },
      { title: "Forrest Gump", year: 1994, rating: 8 },
      { title: "The Shawshank Redemption", year: 1994, rating: 10 },
    ]);

    console.log("Seed movies added");
  }
});

app.get("/", (req, res) => {
  res.send("Movie API running");
});

app.get("/movies", async (req, res) => {
  try {
    const movies = await Movie.find();
    res.json(movies);
  } catch (error) {
    res.status(500).json({ message: "Error fetching movies" });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log("Server running on port", PORT);
});

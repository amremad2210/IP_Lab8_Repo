const express = require('express');
const mongoose = require('mongoose');

const courseRouter = require("./routes/courseRouter");



const app = express();
const PORT = 3000;

app.use(express.json());

app.use("/courses", courseRouter);

app.get('/', (req, res) => {
  res.send('Course API is running');
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});


mongoose
  .connect("")
  .then(() => {
    console.log("MongoDB connected");

    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.log("MongoDB connection error:", err);
  });


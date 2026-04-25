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
  .connect("mongodb://amremad2210_db_user:aeFc1nIIaaZU5e5l@ac-gkggdbw-shard-00-00.vltzyqw.mongodb.net:27017,ac-gkggdbw-shard-00-01.vltzyqw.mongodb.net:27017,ac-gkggdbw-shard-00-02.vltzyqw.mongodb.net:27017/courseDB?ssl=true&replicaSet=atlas-pk3qd3-shard-0&authSource=admin&appName=Cluster0")
  .then(() => {
    console.log("MongoDB connected");

    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.log("MongoDB connection error:", err);
  });


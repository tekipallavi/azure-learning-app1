const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
let app = express();

const route1 = require("./src/routes/route1.js");

app.use(bodyParser.json());
  app.use(cors({
  origin: 'http://localhost:5173', // or your dev origin
  credentials: true
  }))

app.use(express.json()); // To parse JSON request bodies
//add routes
app.use("/api", route1);



app.listen(process.env.PORT || 3001, () => {
  console.log("start listening!!");
});
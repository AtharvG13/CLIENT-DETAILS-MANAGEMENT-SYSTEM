let express = require("express");
let mongoose = require("mongoose");
let cors = require("cors");
const enquiryroutes = require("./App/routes/web/enquiryroutes");
require("dotenv").config();

let app = express();
app.use(express.json());
app.use(cors());

// Importing routes

app.use("/api/website/enquiry", enquiryroutes);

//db connection
mongoose
  .connect(process.env.dbURL)
  .then(() => {
    console.log("Database connected successfully");
    app.listen(process.env.PORT, () => {
      console.log(`Server is running on port ${process.env.PORT}`);
    });
  })
  .catch((err) => {
    console.error("Database connection failed:", err);
  });

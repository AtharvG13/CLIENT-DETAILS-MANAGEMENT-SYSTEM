let express = require("express");
let enquiryroutes = express.Router();
let cors = require("cors");
const {
  enquiryInsert,
  enquirylist,
  enquiryDelete,
  enquiryUpdate,
  getenquiryRow,
} = require("../../controllers/web/enquiryController");

enquiryroutes.post("/insert", enquiryInsert);
enquiryroutes.get("/view", enquirylist);
enquiryroutes.delete("/delete/:id", enquiryDelete);
enquiryroutes.get("/single/:id", getenquiryRow);
enquiryroutes.put("/update/:id", enquiryUpdate);
module.exports = enquiryroutes;

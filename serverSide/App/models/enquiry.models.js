let mongoose = require("mongoose");
let enquirySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true, // Ensure unique names
  },
  email: {
    type: String,
    required: true,
    unique: true, // Ensure unique emails
  },
  phone: {
    type: String,
    required: true,
    unique: true, // Ensure unique phone numbers
  },
  gender: {
    type: String,
    required: true,
  },
  address: {
    type: String,
    required: true,
  },
});
let Enquiry = mongoose.model("Enquiry", enquirySchema);
module.exports = Enquiry;

const Enquiry = require("../../models/enquiry.models");

let enquiryInsert = (req, res) => {
  let { name, email, phone, gender, address } = req.body;
  let enquiry = new Enquiry({
    name: name,
    email: email,
    phone: phone,
    gender: gender,
    address: address,
  });

  enquiry
    .save()
    .then(() => {
      res.send({ status: 1, message: "enquiry saved successfully" });
    })
    .catch((err) => {
      res.send({
        status: 0,
        message: "error occured while saving enquiry",
        error: err,
      });
    });
};

enquirylist = async (req, res) => {
  await Enquiry.find()
    .then((enquiries) => {
      res.send({ status: 1, data: enquiries });
    })
    .catch((err) => {
      res.send({
        status: 0,
        message: "error occured while fetching enquiries",
        error: err,
      });
    });
};

enquiryDelete = async (req, res) => {
  let enquiryId = req.params.id;

  let enquiry = await Enquiry.deleteOne({ _id: enquiryId })
    .then(() => {
      res.send({ status: 1, message: "enquiry deleted successfully", enquiry });
    })
    .catch((err) => {
      res.send({
        status: 0,
        message: "error occured while deleting enquiry",
        error: err,
      });
    });
};

getenquiryRow = async (req, res) => {
  let enqId = req.params.id;
  let enquiry = await Enquiry.findOne({ _id: enqId });
  res.send({ status: 1, enquiry });
};

enquiryUpdate = async (req, res) => {
  let enquiryId = req.params.id;
  let { name, email, phone, gender, address } = req.body;
  let updateRes = await Enquiry.updateOne(
    { _id: enquiryId },
    {
      $set: {
        name: name,
        email: email,
        phone: phone,
        gender: gender,
        address: address,
      },
    }
  )
    .then(() => {
      res.send({
        status: 1,
        message: "enquiry updated successfully",
        updateRes,
      });
    })
    .catch((err) => {
      res.send({
        status: 0,
        message: "error occured while updating enquiry",
        error: err,
      });
    });
};

module.exports = {
  enquiryInsert,
  enquirylist,
  enquiryDelete,
  getenquiryRow,
  enquiryUpdate,
};

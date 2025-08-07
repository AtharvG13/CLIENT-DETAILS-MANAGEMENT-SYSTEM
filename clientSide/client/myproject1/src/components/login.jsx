import React, { useEffect } from "react";
import axios from "axios";
import "flowbite-react";
import { ToastContainer, toast } from "react-toastify";

import { Button, Textarea, Label, TextInput, Radio } from "flowbite-react";
import Enquirybook from "./enquirybook.jsx";
import { useState } from "react";

export default function Login() {
  let [gender, setGender] = useState("");
  let [enquirylist, setEnquirylist] = useState([]);
  let [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    gender: "",
    address: "",
    _id: "",
  });
  let handleSubmit = (event) => {
    event.preventDefault();

    if (formData._id) {
      axios
        .put(
          `http://localhost:8000/api/website/enquiry/update/${formData._id}`,
          formData
        )
        .then(() => {
          toast.success(`Form updated successfully `);
          setFormData({
            name: "",
            email: "",
            phone: "",
            gender: "",
            address: "",
            _id: "",
          });
          getAllEnquiry();
        });
    } else {
      axios
        .post("http://localhost:8000/api/website/enquiry/insert", formData)
        .then(() => {
          toast.success(`Form submitted successfully `);
          setFormData({
            name: "",
            email: "",
            phone: "",
            gender: "",
            address: "",
          });
          getAllEnquiry();
        });
    }
  };
  // Function to handle the change in
  let getAllEnquiry = () => {
    axios
      .get("http://localhost:8000/api/website/enquiry/view")
      .then((response) => {
        return response.data;
      })
      .then((finaldata) => {
        if (finaldata.status) {
          setEnquirylist(finaldata.data);
        }
      });
  };
  let oldData = {};
  let handleChange = (event) => {
    setGender(event.target.value);

    let inputName = event.target.name;
    let inputValue = event.target.value;
    oldData = { ...formData };
    oldData[inputName] = inputValue;
    setFormData(oldData);
  };

  useEffect(() => {
    getAllEnquiry();
  }, []);

  return (
    <div>
      <div className="grid grid-cols-[25%_auto]  height-[90%] screen ml-3 rounded-lg shadow-md border-dark:border-gray-700">
        <div className="bg-gray-100 py-4 mt-5 height-[90%] screen  rounded-lg shadow-md border-dark:border-gray-700 ">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">
            Please fill the form
          </h2>
          <form
            action=""
            onSubmit={handleSubmit}
            className="flex flex-col gap-4"
          >
            <div className="justify-start ">
              <label
                htmlFor="name"
                className="block mb-3  font-bold text-lg font-large text-gray-700 dark:text-gray-800"
              >
                Your name
              </label>
              <TextInput
                className="py-2"
                onChange={handleChange}
                value={formData.name}
                type="name"
                name="name"
                placeholder="Enter your name"
                required={true}
              />

              <label
                htmlFor="email"
                className="block py-2 font-bold text-lg font-large text-gray-700 dark:text-gray-800"
              >
                Your Email
              </label>
              <TextInput
                className="py-2"
                type="email"
                onChange={handleChange}
                value={formData.email}
                name="email"
                placeholder="yourname@gmail.com"
                unique="true"
                required={true}
              />

              <label
                className="block mb-3 font-bold text-lg font-large text-gray-700 dark:text-gray-800"
                htmlFor="phone"
              >
                mobile no.
              </label>
              <TextInput
                className="py-2"
                name="phone"
                onChange={handleChange}
                value={formData.phone}
                placeholder="Enter your mobile number"
                type="phone"
                unique="true"
                required={true}
              />

              <label
                className="block py-2 font-bold text-lg font-large text-gray-700 dark:text-gray-800"
                htmlFor="gender"
              >
                Gender
              </label>
              <div className="flex flex-col text inline-flex flex items-center gap-2 ">
                <div className="flex items-center gap-2">
                  <Radio
                    type="radio"
                    name="gender"
                    value="male"
                    onChange={handleChange}
                    checked={gender === "male"}
                  />
                  <Label
                    className="font-bold text-lg font-large text-gray-700 ml-1 mr-4 dark:text-gray-800"
                    htmlFor="male"
                  >
                    male
                  </Label>
                  <Radio
                    type="radio"
                    name="gender"
                    value="female"
                    onChange={handleChange}
                    checked={gender === "female"}
                  />
                  <Label
                    className="font-bold text-lg font-large text-gray-700 ml-1 mr-4 dark:text-gray-800"
                    htmlFor="female"
                  >
                    female
                  </Label>
                  <Radio
                    type="radio"
                    name="gender"
                    onChange={handleChange}
                    value="others"
                    checked={gender === "others"}
                  />
                  <Label
                    className="font-bold text-lg font-large text-gray-700 ml-1 mr-4 dark:text-gray-800"
                    htmlFor="others"
                  >
                    others
                  </Label>
                </div>
                <div className="flex items-center gap-2 mt-2 flex-wrap grid-cols-2">
                  <label
                    htmlFor="address"
                    className="block py-2 font-bold text-lg font-large text-align-left text-gray-700 dark:text-gray-800"
                  >
                    Your Address
                  </label>
                  <Textarea
                    className=" py-2 ml-2 w-[100%] flex justify-center-safe align-items-center"
                    name="address"
                    onChange={handleChange}
                    value={formData.address}
                    placeholder="Enter your address"
                    type="address"
                    required={true}
                  />
                </div>
                <Button
                  className="mt-4  ml-8 w-[100%] flex justify-center-safe align-items-center"
                  type="submit"
                >
                  {formData._id ? "Update" : "Submit"}
                </Button>
              </div>
            </div>
          </form>
        </div>

        <Enquirybook
          data={enquirylist}
          getAllEnquiry={getAllEnquiry}
          setformData={setFormData}
        />
      </div>
    </div>
  );
}

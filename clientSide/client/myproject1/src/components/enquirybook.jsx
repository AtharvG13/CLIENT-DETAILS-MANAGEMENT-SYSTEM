import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeadCell,
  TableRow,
} from "flowbite-react";
import { Button } from "flowbite-react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";

export default function Enquirybook({ data, getAllEnquiry, setformData }) {
  let deleteRow = (delId) => {
    axios
      .delete(`http://localhost:8000/api/website/enquiry/delete/${delId}`)
      .then((response) => {
        if (response.data.status === false) {
          toast.error("Entry deleted successfully");
        } else {
          toast.success("Entry deleted successfully");
          getAllEnquiry();
        }
      });
  };

  let editRow = (editId) => {
    axios
      .get(`http://localhost:8000/api/website/enquiry/single/${editId}`)
      .then((response) => {
        let data = response.data;
        setformData(data.enquiry);
      });
  };

  return (
    <div>
      <div className=" py-4 m-4 overflow-x-auto">
        <h1 className="font-bold text-[40px] underline py-2 text-center text-black-200">
          ENTRY BOOK
        </h1>
        <Table>
          <TableHead>
            <TableRow className="bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-300">
              <TableHeadCell>Sr.no</TableHeadCell>
              <TableHeadCell>Name</TableHeadCell>
              <TableHeadCell>Email</TableHeadCell>
              <TableHeadCell>Phone</TableHeadCell>
              <TableHeadCell>Gender</TableHeadCell>
              <TableHeadCell>Address</TableHeadCell>
              <TableHeadCell>
                <span className="sr-only">Edit</span>
              </TableHeadCell>

              <TableHeadCell>
                <span className="sr-only">delete</span>
              </TableHeadCell>
            </TableRow>
          </TableHead>

          <TableBody className="divide-y">
            {data.length >= 1 ? (
              data.map((item, index) => {
                return (
                  <TableRow key={index} className="bg-white dark:bg-gray-800">
                    <TableCell className="whitespace-nowrap font-medium text-gray-900 dark:text-white">
                      {index + 1}
                    </TableCell>
                    <TableCell>{item.name}</TableCell>
                    <TableCell>{item.email}</TableCell>
                    <TableCell>{item.phone}</TableCell>
                    <TableCell>{item.gender}</TableCell>
                    <TableCell>{item.address}</TableCell>
                    <TableCell>
                      <Button
                        onClick={() => {
                          editRow(item._id);
                        }}
                        className="bg-blue-400 hover:bg-blue-700 text-white font-bold py-2 px-3 rounded =[2rem 0.5rem]"
                      >
                        Edit
                      </Button>
                    </TableCell>
                    <TableCell>
                      <Button
                        onClick={() => {
                          deleteRow(item._id);
                          alert("Are you sure you want to delete this entry?");
                        }}
                        className="bg-red-400 hover:bg-red-700 text-white font-bold py-2 px-3 rounded=[2rem 0.5rem]"
                      >
                        Delete
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })
            ) : (
              <TableRow className="bg-white dark:bg-gray-800">
                <TableCell colSpan={7} className="text-center">
                  No entries found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

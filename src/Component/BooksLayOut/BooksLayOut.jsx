import React from "react";
import Navbar from "../../Pages/Navbar/Navbar";
import { Outlet } from "react-router";

const BooksLayOut = () => {
  return (
    <div>
      <Navbar></Navbar>
      <Outlet></Outlet>
    </div>
  );
};

export default BooksLayOut;

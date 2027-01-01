import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./components/Header/Navbar";
import EmployeeList from "./features/EmployeeList";

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/employees" element={<EmployeeList/>}></Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;

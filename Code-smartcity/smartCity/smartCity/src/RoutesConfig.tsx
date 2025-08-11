import React from "react";
import { Routes, Route } from "react-router-dom";
import TourismPage from "./pages/tourism";
import BusinessPage from "./pages/business";
import StudentsPage from "./pages/students";
import JobPage from "./pages/job";
import HomePage from "./pages/homepage";
import Login from "./pages/login";
import SignIn from "./pages/signin";
import AdminPage from "./pages/admin";

const RoutesConfig: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signin" element={<SignIn />} />
      <Route path="/tourism" element={<TourismPage />} />
      <Route path="/students" element={<StudentsPage />} />
      <Route path="/business" element={<BusinessPage />} />
      <Route path="/job" element={<JobPage />} />
      <Route path="/admin" element={<AdminPage />} />
    </Routes>
  );
};

export default RoutesConfig;

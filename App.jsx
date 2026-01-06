import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import NavBar from "./src/components/Navbar";        // ✅ updated path
import UseCase from "./src/pages/UseCase";
import Info from "./src/pages/Info";
import HealthyEating from "./src/pages/HealthyEating";

const HealthyHabitsApp = () => {
  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<Navigate to="/healthy-habits/usecase" replace />} />
        <Route path="/usecase" element={<UseCase />} />
        <Route path="/info" element={<Info />} />
        <Route path="/healthy-eating" element={<HealthyEating />} />
      </Routes>
    </>
  );
};

export default HealthyHabitsApp;

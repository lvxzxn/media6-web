import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Homepage from "./homepage";

import ManagementPage from "@/app/routes/management"; 
import ManagementDashboardPage from "@/app/routes/management/dashboard";

const RootElement = document.getElementById("root");
const Root = ReactDOM.createRoot(RootElement);

Root.render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Homepage />} />
        { /*  Media 6 - Gerenciamento */ }
        <Route path="/management" element={<ManagementPage />} />
        <Route path="/management/dashboard" element={<ManagementDashboardPage />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);

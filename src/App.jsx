// src/App.jsx

import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
} from "react-router-dom";

import {
  Home,
  Radio,
  Calendar,
  History,
  Trophy,
} from "lucide-react";

import HomePage from "./pages/HomePage";
import Live from "./pages/Live";
import Upcoming from "./pages/Upcoming";
import Recent from "./pages/Recent";

import "./App.css";

const App = () => {
  return (
    <BrowserRouter>
      <div className="app-layout">

        {/* SIDEBAR */}

        <div className="sidebar">

          <div className="brand">
            <Trophy size={30} />
            <h2>CricZone</h2>
          </div>

          <div className="nav-links">

            <NavLink to="/" className="nav-item">
              <Home size={22} />
              <span>Home</span>
            </NavLink>

            <NavLink to="/live" className="nav-item">
              <Radio size={22} />
              <span>Live</span>
            </NavLink>

            <NavLink to="/upcoming" className="nav-item">
              <Calendar size={22} />
              <span>Upcoming</span>
            </NavLink>

            <NavLink to="/recent" className="nav-item">
              <History size={22} />
              <span>Recent</span>
            </NavLink>

          </div>
        </div>

        {/* MAIN CONTENT */}

        <div className="main-content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/live" element={<Live />} />
            <Route path="/upcoming" element={<Upcoming />} />
            <Route path="/recent" element={<Recent />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
};

export default App;
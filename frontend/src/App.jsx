import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import { SHARED_TEST } from "./shared/example.js";
import "./App.css";

import { Routes, Route } from "react-router";

import Home from './Home.jsx'
import Finances from "./Finances.jsx";
import Forum from "./Forum.jsx";
import Create from "./Create.jsx";
import Profile from "./Profile.jsx";
import Login from "./Login.jsx";
import WebsiteLayout from "./WebsiteLayout.jsx";



function App() {
    return <Routes>
      <Route path="/" element={<WebsiteLayout />}>
        <Route index element={<Home />}/>
        <Route path="/Finances" element={<Finances />} />
        <Route path="/Forum" element={<Forum />} />
        <Route path="/Profile" element={<Profile />} />
        <Route path="/Login" element={<Login />} />
      </Route>

    </Routes>
}

export default App

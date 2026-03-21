import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import { SHARED_TEST } from "./shared/example.js";
import "./App.css";

import { Routes, Route } from "react-router";

import Home from './Home.jsx'
import Finances from "./Finances.jsx";
import Forum from "./Forum.jsx";
import Profile from "./Profile.jsx";
import Login from "./Login.jsx";
import WebsiteLayout from "./WebsiteLayout.jsx";
import { ProtectedRoute } from "./ProtectedRoute.jsx";
import { VALID_ROUTES } from "../../shared/ValidRoutes.js";



function App() {
    const [authToken, setAuthToken] = useState("");


    return <Routes>
      <Route path={VALID_ROUTES.HOME} element={<WebsiteLayout />}>

        <Route index element={<ProtectedRoute authToken={authToken}>
            <Home authToken={authToken}></Home>
        </ProtectedRoute>}/>

        <Route path={VALID_ROUTES.FINANCES} element={<ProtectedRoute authToken={authToken}>
            <Finances authToken={authToken}></Finances>
        </ProtectedRoute>} />

        <Route path={VALID_ROUTES.FORUM} element={<ProtectedRoute authToken={authToken}>
          <Forum authToken={authToken}></Forum>
        </ProtectedRoute>} />

        <Route path={VALID_ROUTES.PROFILE} element={<ProtectedRoute authToken={authToken}>
          <Profile authToken={authToken}></Profile>
        </ProtectedRoute>} />

        <Route path={VALID_ROUTES.LOGIN} element={<Login isRegistering={false} setAuthToken={setAuthToken}/>} />
        <Route path={VALID_ROUTES.REGISTER} element={<Login isRegistering={true} setAuthToken={setAuthToken}/>} />
      </Route>

    </Routes>
}

export default App

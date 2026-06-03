import React from 'react';
import { BrowserRouter as Router, Navigate, Route, Routes } from 'react-router-dom';
import AddPrd from "./components/Admin/AddProduct";
import ListPrd from "./components/Admin/ListProduct";
import UpdatePrd from "./components/Admin/UpdateProduct";
import Login from "./components/Common/Login";
import Register from "./components/Common/Register";
import Home from "./components/User/Home";
import UserProfile from "./components/User/Profile";
import ViewSpecificProduct from "./components/User/Viewproduct";

export default function App() {
    return (
        <Router>
            <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                
            </Routes>
        </Router>
    )
}
import React, { useEffect } from "react";
import Home from "./pages/Home";
import { Route, Routes } from "react-router-dom";
import Header from "./components/header/Header";
import SearchBikes from "./pages/SearchBikes";
import ReviewPage from "./pages/ReviewPage";
import ProtectedRoute from "./components/searchBikes/ProtectedRoute";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Detail from "./pages/Detail";
import BikeBookingCalender from "./pages/BikeBookingCalender";
import PaymentPage from "../src/pages/PaymentPage.jsx";
import TrackOrder from '../src/pages/TrackOrder.jsx'
import { Toaster } from "react-hot-toast";

const App = () => {
  useEffect(() => {
    const disableRightClick = (e) => e.preventDefault();
    document.addEventListener("contextmenu", disableRightClick);

    return () => {
      document.removeEventListener("contextmenu", disableRightClick);
    };
  }, []);

  return (
    <>
      <Toaster position="top-center" />
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<SearchBikes />} />
        <Route path="/review" element={<ReviewPage />} />
        <Route path="/bike/:id" element={<Detail />} />
        <Route path="/bikebooking/:id" element={<BikeBookingCalender />} />
        <Route path="/checkout/:id" element={<PaymentPage />} />
        <Route path="/Trackorder/:id" element={<TrackOrder />} />

        {/* <Route path="/login" element={<Login />} /> */}
        {/* <Route path="/signup" element={<Signup />} /> */}
      </Routes>
    </>
  );
};

export default App;

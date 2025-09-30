import React from "react";
import { AuthProvider } from "./components/AuthContext";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "font-awesome/css/font-awesome.min.css";
import {
  BrowserRouter as Router,
  Route,
  Routes,
  Navigate,
} from "react-router-dom";
import LoginPage from "./components/Login"; // Përditëso rrugën e importit siç është e nevojshme
import SignupPage from "./components/Signup"; // Përditëso rrugën e importit siç është e nevojshme
import ProfileUpdatePage from "./components/ProfileUpdatePage"; // Përditëso rrugën e importit siç është e nevojshme
import UploadDoc from "./components/UploadDoc"; // Komponenti për ngarkimin e dokumenteve
// import ShowDoc from "./components/ShowDoc"; // Komponenti për të shfaqur dokumentin e ngarkuar
import SetStamp from "./components/SetStamp"; // Komponenti për vendosjen e pozicionit të vulës
import StampedDoc from "./components/StampedDoc"; // Shfaq dokumentin e vulosur dhe ofron shkarkimin
import StampDocument from "./components/StampDocument"; // Komponenti për të stampuar dokumentin
import SealDoc from "./components/DocumentStamping";
import Target from "./components/Target";
import Home from "./components/Home";
import Profile from "./components/Profile";
import HomePage from "./components/Home2";
import ScanDoc from "./components/ScanDoc";
import SignDoc from "./components/SignDoc";
import ConvertDoc from "./components/ConvertDoc";
import PatentDoc from "./components/PatentDoc";
import PhotoToText from "./components/PhotoToText";
import ForgotPasswordForm from "./components/ForgotPasswordForm";
// Funksioni për rrugët private
function PrivateRoute({ children }) {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to="/login" />;
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Home Route - Accessible without login */}
          <Route path="/" element={<Home />} />
          <Route path="/Profile" element={<Profile />} />
          <Route path="/fpass" element={<ForgotPasswordForm />} />
          {/* Routes for Authentication */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />

          <Route
            path="/update-profile"
            element={
              <PrivateRoute>
                <ProfileUpdatePage />
              </PrivateRoute>
            }
          />

          {/* Routes for Document Management */}
          <Route
            path="/upload"
            element={
              <PrivateRoute>
                <UploadDoc />
              </PrivateRoute>
            }
          />
          <Route
            path="/HomePage"
            element={
              <PrivateRoute>
                <HomePage />
              </PrivateRoute>
            }
          />
          {/* <Route
            path="/show"
            element={
              <PrivateRoute>
                <ShowDoc />
              </PrivateRoute>
            }
          /> */}
          <Route
            path="/set-stamp"
            element={
              <PrivateRoute>
                <SetStamp />
              </PrivateRoute>
            }
          />
          <Route
            path="/stamped-doc"
            element={
              <PrivateRoute>
                <StampedDoc />
              </PrivateRoute>
            }
          />

          {/* New Route for Stamp Document */}
          <Route
            path="/stamp"
            element={
              <PrivateRoute>
                <StampDocument />
              </PrivateRoute>
            }
          />
          <Route
            path="/SealDoc"
            element={
              <PrivateRoute>
                <SealDoc />
              </PrivateRoute>
            }
          />
          <Route
            path="/Target"
            element={
              <PrivateRoute>
                <Target />
              </PrivateRoute>
            }
          />
          <Route
            path="/ScanDoc"
            element={
              <PrivateRoute>
                <ScanDoc />
              </PrivateRoute>
            }
          />
          <Route
            path="/SignDoc"
            element={
              <PrivateRoute>
                <SignDoc />
              </PrivateRoute>
            }
          />
          <Route
            path="/ConvertDoc"
            element={
              <PrivateRoute>
                <ConvertDoc />
              </PrivateRoute>
            }
          />
          <Route
            path="/PatentDoc"
            element={
              <PrivateRoute>
                <PatentDoc />
              </PrivateRoute>
            }
          />
          <Route
            path="/PhotoToText"
            element={
              <PrivateRoute>
                <PhotoToText />
              </PrivateRoute>
            }
          />
          {/* Catch-all route for 404 or redirect to login */}
          <Route path="*" element={<LoginPage />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;

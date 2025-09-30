// import React, { useState } from "react";
// import axios from "axios";
// import "bootstrap/dist/css/bootstrap.min.css"; // Import Bootstrap CSS
// import { useNavigate } from "react-router-dom"; // Import useNavigate

// const LoginForm = () => {
//   const [identifier, setIdentifier] = useState("");
//   const [password, setPassword] = useState("");
//   const [errorMessage, setErrorMessage] = useState("");
//   const [successMessage, setSuccessMessage] = useState("");
//   const navigate = useNavigate(); // Initialize useNavigate

//   const handleSubmit = async (event) => {
//     event.preventDefault();

//     if (!identifier || !password) {
//       setErrorMessage("Personal number or email and password are required");
//       return;
//     }

//     try {
//       const response = await axios.post("http://localhost:5000/login", {
//         identifier,
//         password,
//       });
//       setSuccessMessage(response.data.message);
//       setErrorMessage("");

//       // Ruaj tokenin në localStorage (për shembull një JWT)
//       localStorage.setItem("token", response.data.token); // Nëse merr një token nga serveri

//       // Ridrejto pas login-it në faqen e dokumenteve ose faqen kryesore
//       navigate("/HomePage");
//     } catch (error) {
//       console.error("Login error:", error);
//       if (error.response) {
//         setErrorMessage(
//           error.response.data.message || "An unexpected error occurred"
//         );
//       } else {
//         setErrorMessage("An unexpected error occurred");
//       }
//       setSuccessMessage("");
//     }
//   };

//   return (
//     <div className="container mt-5">
//       <div className="row justify-content-center">
//         <div className="col-md-6">
//           <div className="card">
//             <div className="card-body">
//               <h2 className="card-title mb-4 text-center">Login</h2>
//               <form onSubmit={handleSubmit}>
//                 <div className="form-group">
//                   <label htmlFor="identifier">Personal Number or Email</label>
//                   <input
//                     type="text"
//                     className="form-control"
//                     id="identifier"
//                     value={identifier}
//                     onChange={(e) => setIdentifier(e.target.value)}
//                   />
//                 </div>
//                 <div className="form-group mt-3">
//                   <label htmlFor="password">Password</label>
//                   <input
//                     type="password"
//                     className="form-control"
//                     id="password"
//                     value={password}
//                     onChange={(e) => setPassword(e.target.value)}
//                   />
//                 </div>
//                 <button type="submit" className="btn btn-primary mt-4 w-100">
//                   Login
//                 </button>
//               </form>
//               {errorMessage && (
//                 <div className="alert alert-danger mt-3">{errorMessage}</div>
//               )}
//               {successMessage && (
//                 <div className="alert alert-success mt-3">{successMessage}</div>
//               )}
//               <div className="mt-3 text-center">
//                 <p>
//                   Në qofte se nuk keni ende llogari, ju lutem{" "}
//                   <a href="/signup">regjistrohuni</a>.
//                 </p>
//                 <p>
//                   Haruat fjalëkalimin?{" "}
//                   <a href="/fpass">Resetoni fjalëkalimin</a>.
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default LoginForm;
import React, { useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import logo from "../upload/DokGuard1.png";

const LoginForm = () => {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!identifier || !password) {
      setErrorMessage("Duhet te shkruani numrin personal apo email-in");
      return;
    }

    try {
      const response = await axios.post("http://localhost:5000/login", {
        identifier,
        password,
      });
      localStorage.setItem("token", response.data.token);
      Cookies.set("user_id", response.data.user_id, { expires: 1 });
      setErrorMessage("");

      navigate("/HomePage");
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message || "Ndodhi nje gabim i papritur!"
      );
    }
  };

  return (
    <div
      className="d-flex align-items-center justify-content-center vh-100"
      style={{
        backgroundImage: "url('https://wallpaperaccess.com/full/2312654.jpg')", //https://th.bing.com/th/id/OIP.QcI9ClbWsPtet1XpRFfkswHaFL?rs=1&pid=ImgDetMain
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div
        className="card p-4 shadow-lg text-center"
        style={{
          width: "350px",
          borderRadius: "12px",
          background: "rgba(255, 255, 255, 0.9)",
        }}
      >
        <div className="d-flex justify-content-center mb-4">
          <img
            src={logo}
            alt="Logo"
            style={{ width: "100px", borderRadius: "20%" }}
          />
        </div>
        <h3 className="mt-2" style={{ fontWeight: "bold" }}>
          Kyçja
        </h3>
        <form onSubmit={handleSubmit}>
          <div className="mb-3 text-start">
            <label className="form-label">Numri Personal ose Email-i</label>
            <input
              type="text"
              className="form-control rounded-pill"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
            />
          </div>
          <div className="mb-3 text-start">
            <label className="form-label">Fjalekalimi</label>
            <input
              type="password"
              className="form-control rounded-pill"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          {errorMessage && (
            <div className="alert alert-danger text-center">{errorMessage}</div>
          )}
          <button type="submit" className="btn btn-dark w-100 rounded-pill">
            Login
          </button>
        </form>
        <div className="text-center mt-3">
          <p>
            Nuk keni ende llogari?{" "}
            <a href="/signup" className="text-dark fw-bold">
              Regjistrohuni
            </a>
          </p>
          <p>
            Haruat fjalëkalimin?{" "}
            <a href="/fpass" className="text-dark fw-bold">
              Resetoni
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;

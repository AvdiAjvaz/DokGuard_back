// import React, { useState } from "react";
// import axios from "axios";
// import "bootstrap/dist/css/bootstrap.min.css";
// import { useNavigate } from "react-router-dom";

// const ForgotPasswordForm = () => {
//   const [emailOrNumber, setEmailOrNumber] = useState("");
//   const [errorMessage, setErrorMessage] = useState("");
//   const [successMessage, setSuccessMessage] = useState("");
//   const navigate = useNavigate();

//   const handleSubmit = async (event) => {
//     event.preventDefault();

//     if (!emailOrNumber) {
//       setErrorMessage("Please enter your email or personal number.");
//       return;
//     }

//     try {
//       const response = await axios.post(
//         "http://localhost:5000/forgot-password",
//         {
//           identifier: emailOrNumber,
//         }
//       );

//       setSuccessMessage(
//         response.data.message || "Password reset instructions sent!"
//       );
//       setErrorMessage("");

//       // Optionally, redirect after showing success message
//       // navigate("/login");
//     } catch (error) {
//       console.error("Password reset error:", error);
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
//               <h2 className="card-title mb-4 text-center">Forgot Password</h2>
//               <form onSubmit={handleSubmit}>
//                 <div className="form-group">
//                   <label htmlFor="emailOrNumber">
//                     Email or Personal Number
//                   </label>
//                   <input
//                     type="text"
//                     className="form-control"
//                     id="emailOrNumber"
//                     value={emailOrNumber}
//                     onChange={(e) => setEmailOrNumber(e.target.value)}
//                   />
//                 </div>
//                 <button type="submit" className="btn btn-primary mt-4 w-100">
//                   Send Password Reset Link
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
//                   Remember your password? <a href="/login">Login</a>.
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ForgotPasswordForm;
import React, { useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate } from "react-router-dom";
import logo from "../upload/DokGuard1.png";

const ForgotPasswordForm = () => {
  const [emailOrNumber, setEmailOrNumber] = useState("");
  const [resetToken, setResetToken] = useState(""); // New state for reset token
  const [newPassword, setNewPassword] = useState(""); // New state for new password
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isResetting, setIsResetting] = useState(false); // State to toggle between request and reset
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!emailOrNumber) {
      setErrorMessage("Ju lutem shkruani email-in ose numrin personal.");
      return;
    }

    try {
      const response = await axios.post(
        "http://localhost:5000/forgot-password",
        {
          identifier: emailOrNumber,
        }
      );

      setSuccessMessage(
        response.data.message ||
          "U derguan instruksionet e resetimit te fjalekalimit!"
      );
      setErrorMessage("");
      setIsResetting(true); // Switch to reset mode
    } catch (error) {
      console.error("Gabim ne resetimin e fjalekalimit:", error);
      if (error.response) {
        setErrorMessage(
          error.response.data.message || "Ka ndodhur nje gabim i papritur"
        );
      } else {
        setErrorMessage("Ka ndodhur nje gabim i papritur");
      }
      setSuccessMessage("");
    }
  };

  const handleResetSubmit = async (event) => {
    event.preventDefault();

    if (!resetToken || !newPassword) {
      setErrorMessage("Ju lutem shkruani token-in dhe fjalekalimin e ri.");
      return;
    }

    try {
      const response = await axios.post(
        "http://localhost:5000/reset-password",
        {
          token: resetToken,
          newPassword: newPassword,
        }
      );

      setSuccessMessage(
        response.data.message || "Fjalekalimi u nderrua me sukses!"
      );

      setErrorMessage("");
      //back to login form
      // setIsResetting(false); // Switch back to request mode
      // navigate("/login"); // Redirect to login page
      // Optionally, you can show a success message and then redirect after a delay
      setTimeout(() => {
        navigate("/login");
      }, 2000); // Redirect after 2 seconds

      // Optionally, redirect to login page after resetting password
      // navigate("/login");
    } catch (error) {
      console.error("Gabim ne nderrimin e fjalekalimit:", error);
      if (error.response) {
        setErrorMessage(
          error.response.data.message || "Ka ndodhur nje gabim i papritur"
        );
      } else {
        setErrorMessage("Ka ndodhur nje gabim i papritur");
      }
      setSuccessMessage("");
    }
  };

  //   return (
  //     <div className="container mt-5">
  //       <div className="row justify-content-center">
  //         <div className="col-md-6">
  //           <div className="card">
  //             <div className="card-body">
  //               <h2 className="card-title mb-4 text-center">
  //                 {isResetting ? "Reseto Fjalekalimin" : "Harruat Fjalekalimin"}
  //               </h2>
  //               <form onSubmit={isResetting ? handleResetSubmit : handleSubmit}>
  //                 {!isResetting ? (
  //                   <>
  //                     <div className="form-group">
  //                       <label htmlFor="emailOrNumber">
  //                         Email ose Numri Personal:
  //                       </label>
  //                       <input
  //                         type="text"
  //                         className="form-control"
  //                         id="emailOrNumber"
  //                         value={emailOrNumber}
  //                         onChange={(e) => setEmailOrNumber(e.target.value)}
  //                       />
  //                     </div>
  //                   </>
  //                 ) : (
  //                   <>
  //                     <div className="form-group">
  //                       <label htmlFor="resetToken">Tokeni per Resetim</label>
  //                       <input
  //                         type="text"
  //                         className="form-control"
  //                         id="resetToken"
  //                         value={resetToken}
  //                         onChange={(e) => setResetToken(e.target.value)}
  //                       />
  //                     </div>
  //                     <div className="form-group">
  //                       <label htmlFor="newPassword">Fjalekalimi i ri:</label>
  //                       <input
  //                         type="password"
  //                         className="form-control"
  //                         id="newPassword"
  //                         value={newPassword}
  //                         onChange={(e) => setNewPassword(e.target.value)}
  //                       />
  //                     </div>
  //                   </>
  //                 )}
  //                 <button type="submit" className="btn btn-primary mt-4 w-100">
  //                   {isResetting
  //                     ? "Reseto Fjalekalimin"
  //                     : "Dërgo Linkun e Resetimit"}
  //                 </button>
  //               </form>
  //               {errorMessage && (
  //                 <div className="alert alert-danger mt-3">{errorMessage}</div>
  //               )}
  //               {successMessage && (
  //                 <div className="alert alert-success mt-3">{successMessage}</div>
  //               )}
  //               <div className="mt-3 text-center">
  //                 {isResetting ? (
  //                   <p>
  //                     Kujtuat Fjalekalimin? <a href="/login">Kycu</a>.
  //                   </p>
  //                 ) : (
  //                   <p>
  //                     Kujtuat Fjalekalimin? <a href="/login">Kycu</a>.
  //                   </p>
  //                 )}
  //               </div>
  //             </div>
  //           </div>
  //         </div>
  //       </div>
  //     </div>
  //   );
  // };

  // export default ForgotPasswordForm;
  return (
    <div
      className="d-flex align-items-center justify-content-center min-vh-100 bg-light"
      style={{
        backgroundImage: "url('https://wallpaperaccess.com/full/2312654.jpg')", //https://th.bing.com/th/id/OIP.QcI9ClbWsPtet1XpRFfkswHaFL?rs=1&pid=ImgDetMain
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div
        className="card shadow-lg rounded-3 p-4"
        style={{ maxWidth: "400px", width: "100%" }}
      >
        <div className="text-center mb-3">
          <div className="d-flex justify-content-center mb-4">
            <img
              src={logo}
              alt="Logo"
              style={{ width: "100px", borderRadius: "25%" }}
            />
          </div>
          <h2 className="h4">
            {isResetting ? "Reseto Fjalëkalimin" : "Harruat Fjalëkalimin?"}
          </h2>
        </div>
        <div className="card-body">
          <form onSubmit={isResetting ? handleResetSubmit : handleSubmit}>
            {!isResetting ? (
              <div className="mb-3">
                <label htmlFor="emailOrNumber" className="form-label">
                  Numri Personal ose Email-i:
                </label>
                <input
                  type="text"
                  id="emailOrNumber"
                  value={emailOrNumber}
                  onChange={(e) => setEmailOrNumber(e.target.value)}
                  className="form-control"
                />
              </div>
            ) : (
              <>
                <div className="mb-3">
                  <label htmlFor="resetToken" className="form-label">
                    Tokeni për Resetim:
                  </label>
                  <input
                    type="text"
                    id="resetToken"
                    value={resetToken}
                    onChange={(e) => setResetToken(e.target.value)}
                    className="form-control"
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="newPassword" className="form-label">
                    Fjalëkalimi i ri:
                  </label>
                  <input
                    type="password"
                    id="newPassword"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="form-control"
                  />
                </div>
              </>
            )}
            <button type="submit" className="btn btn-dark w-100">
              {isResetting ? "Reseto Fjalëkalimin" : "Dërgo Linkun e Resetimit"}
            </button>
          </form>
          {errorMessage && (
            <div className="alert alert-danger mt-3">{errorMessage}</div>
          )}
          {successMessage && (
            <div className="alert alert-success mt-3">{successMessage}</div>
          )}
          <div className="text-center mt-3">
            <p className="mb-0">
              Kujtuat Fjalëkalimin?{" "}
              <a href="/login" className="text-primary fw-bold">
                Kyçu
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPasswordForm;

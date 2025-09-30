// import React, { useState } from "react";
// import axios from "axios";
// import "bootstrap/dist/css/bootstrap.min.css"; // Import Bootstrap CSS
//  // Importo foton nga dosja e projektit

// const SignupPage = () => {
//   const [emri, setEmri] = useState("");
//   const [mbiemri, setMbiemri] = useState("");
//   const [nr_personal, setNrPersonal] = useState("");
//   const [email, setEmail] = useState("");
//   const [nr_tel, setNrTel] = useState("");
//   const [vendbanimi, setVendbanimi] = useState("");
//   const [password, setPassword] = useState("");
//   const [message, setMessage] = useState("");

//   const handleSignup = async (e) => {
//     e.preventDefault();
//     setMessage("");

//     try {
//       const response = await axios.post("http://localhost:5000/signup", {
//         emri,
//         mbiemri,
//         nr_personal,
//         email,
//         nr_tel,
//         vendbanimi,
//         password,
//       });
//       setMessage(response.data.message);
//     } catch (error) {
//       setMessage(
//         error.response?.data?.message || "An unexpected error occurred"
//       );
//     }
//   };

//   return (
//     <div className="container mt-5">
//       <div className="row justify-content-center">
//         <div className="col-md-8 col-lg-6">
//           <div className="card">
//             <div className="card-body text-center">
//               {/* Fotoja si ikonë para titullit */}
//               {/* <div className="row">
//                 <div className="col-md-6"> */}
//               {/* <img
//                     src={photo}
//                     alt="Sign Up Icon"
//                     style={{ width: "80%", height: "70px" }} // Madhësia e ikonës
//                     className="mb-3"
//                   /> */}
//               {/* </div>
//                 <div className="col-md-6"> */}
//               <h3 className="card-title mb-4">Regjistrohuni</h3>
//               {/* </div>
//               </div> */}
//               <form onSubmit={handleSignup}>
//                 {/* Emri dhe Mbiemri në të njëjtin rresht */}
//                 <div className="row">
//                   <div className="col-md-6">
//                     <div className="form-group">
//                       <label htmlFor="emri">First Name:</label>
//                       <input
//                         type="text"
//                         className="form-control"
//                         id="emri"
//                         value={emri}
//                         onChange={(e) => setEmri(e.target.value)}
//                         required
//                       />
//                     </div>
//                   </div>
//                   <div className="col-md-6">
//                     <div className="form-group">
//                       <label htmlFor="mbiemri">Last Name:</label>
//                       <input
//                         type="text"
//                         className="form-control"
//                         id="mbiemri"
//                         value={mbiemri}
//                         onChange={(e) => setMbiemri(e.target.value)}
//                         required
//                       />
//                     </div>
//                   </div>
//                 </div>
//                 {/* Phone Number dhe Address në të njëjtin rresht */}
//                 <div className="row mt-3">
//                   <div className="col-md-6">
//                     <div className="form-group">
//                       <label htmlFor="nr_tel">Phone Number:</label>
//                       <input
//                         type="text"
//                         className="form-control"
//                         id="nr_tel"
//                         value={nr_tel}
//                         onChange={(e) => setNrTel(e.target.value)}
//                         required
//                       />
//                     </div>
//                   </div>
//                   <div className="col-md-6">
//                     <div className="form-group">
//                       <label htmlFor="vendbanimi">Address:</label>
//                       <input
//                         type="text"
//                         className="form-control"
//                         id="vendbanimi"
//                         value={vendbanimi}
//                         onChange={(e) => setVendbanimi(e.target.value)}
//                         required
//                       />
//                     </div>
//                   </div>
//                 </div>

//                 {/* Personal Number dhe Email në të njëjtin rresht */}
//                 <div className="row mt-3">
//                   <div className="col-md-6">
//                     <div className="form-group">
//                       <label htmlFor="nr_personal">Personal Number:</label>
//                       <input
//                         type="text"
//                         className="form-control"
//                         id="nr_personal"
//                         value={nr_personal}
//                         onChange={(e) => setNrPersonal(e.target.value)}
//                         required
//                       />
//                     </div>
//                   </div>
//                   <div className="col-md-6">
//                     <div className="form-group">
//                       <label htmlFor="email">Email:</label>
//                       <input
//                         type="email"
//                         className="form-control"
//                         id="email"
//                         value={email}
//                         onChange={(e) => setEmail(e.target.value)}
//                         required
//                       />
//                     </div>
//                   </div>
//                 </div>

//                 {/* Password */}
//                 <div className="row mt-3">
//                   <div className="col-12">
//                     <div className="form-group">
//                       <label htmlFor="password">Password:</label>
//                       <input
//                         type="password"
//                         className="form-control"
//                         id="password"
//                         value={password}
//                         onChange={(e) => setPassword(e.target.value)}
//                         required
//                       />
//                     </div>
//                   </div>
//                 </div>

//                 <button type="submit" className="btn btn-primary mt-4 w-100">
//                   Sign Up
//                 </button>
//               </form>

//               {/* Link për login */}
//               <div className="mt-3">
//                 <p>
//                   Already have an account?{" "}
//                   <a href="/login" className="text-primary">
//                     Login here
//                   </a>
//                 </p>
//               </div>

//               {message && (
//                 <div
//                   className={`alert mt-3 ${
//                     message.startsWith("Error")
//                       ? "alert-danger"
//                       : "alert-success"
//                   }`}
//                 >
//                   {message}
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default SignupPage;
import React, { useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate } from "react-router-dom";

const SignupPage = () => {
  const [emri, setEmri] = useState("");
  const [mbiemri, setMbiemri] = useState("");
  const [nr_personal, setNrPersonal] = useState("");
  const [email, setEmail] = useState("");
  const [nr_tel, setNrTel] = useState("");
  const [vendbanimi, setVendbanimi] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const response = await axios.post("http://localhost:5000/signup", {
        emri,
        mbiemri,
        nr_personal,
        email,
        nr_tel,
        vendbanimi,
        password,
      });
      setMessage(response.data.message);
      navigate("/login");
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Ka ndodhur nje gabim i papritur!"
      );
    }
  };

  return (
    <div
      className="d-flex align-items-center justify-content-center vh-100"
      style={{
        background:
          "url('https://wallpaperaccess.com/full/2312654.jpg') center/cover no-repeat",
      }}
    >
      <div
        className="card p-4 shadow-lg text-center"
        style={{
          width: "500px",
          borderRadius: "12px",
          backgroundColor: "rgba(255, 255, 255, 0.9)",
        }}
      >
        <h3 className="mb-4" style={{ fontWeight: "bold" }}>
          Regjistrohuni
        </h3>
        <form onSubmit={handleSignup}>
          <div className="row">
            <div className="col-6 mb-3">
              <label className="form-label">Emri:</label>
              <input
                type="text"
                className="form-control rounded-pill shadow-sm"
                value={emri}
                onChange={(e) => setEmri(e.target.value)}
                required
              />
            </div>
            <div className="col-6 mb-3">
              <label className="form-label">Mbiemri:</label>
              <input
                type="text"
                className="form-control rounded-pill shadow-sm"
                value={mbiemri}
                onChange={(e) => setMbiemri(e.target.value)}
                required
              />
            </div>
          </div>
          <div className="row">
            <div className="col-6 mb-3">
              <label className="form-label">Numri i telefonit:</label>
              <input
                type="text"
                className="form-control rounded-pill shadow-sm"
                value={nr_tel}
                onChange={(e) => setNrTel(e.target.value)}
                required
              />
            </div>
            <div className="col-6 mb-3">
              <label className="form-label">Adresa:</label>
              <input
                type="text"
                className="form-control rounded-pill shadow-sm"
                value={vendbanimi}
                onChange={(e) => setVendbanimi(e.target.value)}
                required
              />
            </div>
          </div>
          <div className="row">
            <div className="col-6 mb-3">
              <label className="form-label">Numri Personal:</label>
              <input
                type="text"
                className="form-control rounded-pill shadow-sm"
                value={nr_personal}
                onChange={(e) => setNrPersonal(e.target.value)}
                required
              />
            </div>
            <div className="col-6 mb-3">
              <label className="form-label">Email:</label>
              <input
                type="email"
                className="form-control rounded-pill shadow-sm"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>
          <div className="mb-3">
            <label className="form-label">Fjalekalimi:</label>
            <input
              type="password"
              className="form-control rounded-pill shadow-sm"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          {message && (
            <div className="alert alert-danger text-center">{message}</div>
          )}
          <button
            type="submit"
            className="btn btn-primary w-100 rounded-pill shadow-sm"
          >
            Regjistrohu
          </button>
        </form>
        <div className="text-center mt-3">
          <p>
            Veçse keni llogari?{" "}
            <a href="/login" className="text-primary">
              Kyçu këtu
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;

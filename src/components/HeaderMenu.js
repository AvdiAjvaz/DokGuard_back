// import React, { useState, useContext } from "react";
// import AuthContext from "./AuthContext";
// import { useNavigate } from "react-router-dom";
// import Button from "react-bootstrap/Button";
// import Modal from "react-bootstrap/Modal";
// import Profile from "./Profile";
// import Logout from "./Logout";
// import photo from "../upload/DokGuard1.png";

// const HeaderMenu = () => {
//   const navigate = useNavigate();
//   // State for modal visibility
//   const [show, setShow] = useState(false);

//   // Handlers for opening and closing the modal
//   const handleClose = () => setShow(false);
//   const handleShow = () => setShow(true);
//   const { logout } = useContext(AuthContext); // Merr funksionin logout nga AuthContext

//   const handleLogout = () => {
//     logout(); // Bëj logout (fshi token-in)
//     navigate("/"); // Ridrejto pas logout te faqja e login
//   };
//   return (
//     <>
//       <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-b-[#f0f2f5] px-10 py-3">
//         <div className="flex items-center gap-4 text-[#111518]">
//           <div className="size-4">
//             <img
//               src={photo}
//               alt="DokGuard"
//               style={{ width: "100px", height: "58px" }}
//             />
//           </div>

//           {/* <h2 className="text-[#111518] text-lg font-bold leading-tight tracking-[-0.015em]">
//             DokGuard
//           </h2> */}
//         </div>

//         <div className="flex flex-1 justify-end gap-8">
//           <div className="flex items-center gap-9">
//             <a
//               className="text-black text-sm font-medium leading-normal cursor-pointer"
//               onClick={() => navigate("/HomePage")}
//               style={{ textDecoration: "none" }}
//             >
//               Home
//             </a>
//             <a
//               className="text-black text-sm font-medium leading-normal cursor-pointer"
//               onClick={() => navigate("/ScanDoc")}
//               style={{ textDecoration: "none" }}
//             >
//               ScanDoc
//             </a>
//             <a
//               className="text-black text-sm font-medium leading-normal cursor-pointer"
//               onClick={() => navigate("/SignDoc")}
//               style={{ textDecoration: "none" }}
//             >
//               SignDoc
//             </a>
//             <a
//               className="text-black text-sm font-medium leading-normal cursor-pointer"
//               onClick={() => navigate("/SealDoc")}
//               style={{ textDecoration: "none" }}
//             >
//               SealDoc
//             </a>
//             <a
//               className="text-black text-sm font-medium leading-normal cursor-pointer"
//               onClick={() => navigate("/ConvertDoc")}
//               style={{ textDecoration: "none" }}
//             >
//               ConvertDoc
//             </a>
//             <a
//               className="text-black text-sm font-medium leading-normal cursor-pointer"
//               onClick={() => navigate("/PatentDoc")}
//               style={{ textDecoration: "none" }}
//             >
//               PatentDoc
//             </a>
//             <a
//               className="text-black text-sm font-medium leading-normal cursor-pointer"
//               onClick={() => navigate("/PhotoToText")}
//               style={{ textDecoration: "none" }}
//             >
//               PhotoToText
//             </a>
//           </div>
//           <button
//             className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-10 px-4 bg-black text-white text-sm font-bold leading-normal tracking-[0.015em]"
//             onClick={handleLogout}
//           >
//             <span className="truncate">Log out</span>
//           </button>
//           {/* Clickable image div that triggers the modal */}
//           <div
//             className="bg-center bg-no-repeat bg-cover rounded-full cursor-pointer"
//             style={{
//               backgroundImage:
//                 'url("https://cdn.usegalileo.ai/sdxl10/ae4b98f4-a12d-4e5b-98c0-129018d37026.png")',
//               width: "40px",
//               height: "40px",
//             }}
//             onClick={handleShow} // Trigger modal on click
//           ></div>
//         </div>
//       </header>

//       {/* Modal */}
//       <Modal
//         size="lg"
//         show={show}
//         onHide={handleClose}
//         backdrop="static"
//         keyboard={false}
//       >
//         <Modal.Header className="d-flex justify-content-between">
//           <Modal.Title id="example-modal-sizes-title-lg">Profili</Modal.Title>

//           <Button variant="outline-secondary" onClick={handleClose}>
//             X
//           </Button>
//         </Modal.Header>
//         <Modal.Body>
//           <Profile />
//         </Modal.Body>
//         <Modal.Footer>
//           <Button variant="secondary" onClick={handleClose}>
//             Close
//           </Button>
//           <Button variant="primary">Ruaj Ndryshimet</Button>
//         </Modal.Footer>
//       </Modal>
//     </>
//   );
// };

// export default HeaderMenu;
import React, { useState, useContext, useEffect } from "react";
import AuthContext from "./AuthContext";
import { useNavigate, useLocation } from "react-router-dom";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import Profile from "./Profile";
import photo from "../upload/DokGuard1.png";
import axios from "axios";
import useUserId from "./useUserId"; // Importo hook-un për ID-në e përdoruesit

const HeaderMenu = () => {
  const navigate = useNavigate();
  const location = useLocation(); // Get the current location
  const [show, setShow] = useState(false); // State for modal visibility
  const { logout } = useContext(AuthContext); // Get logout function from AuthContext
  const [activeTab, setActiveTab] = useState("HomePage"); // State for active tab
  const [user, setUser] = useState({}); // State for user data
  const userId = useUserId(); // Get user ID from the custom hook
  const [errorMessage, setErrorMessage] = useState(""); // State for error messages

  // Handlers for opening and closing the modal
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const handleLogout = () => {
    logout(); // Log out (remove token)
    navigate("/"); // Redirect to login page
  };

  // Function to handle tab click
  const handleTabClick = (tab) => {
    setActiveTab(tab); // Set active tab
    navigate(`/${tab}`); // Navigate to the corresponding route
  };

  // Update active tab based on current location
  useEffect(() => {
    const path = location.pathname.replace("/", ""); // Get the path without the leading slash
    setActiveTab(path || "HomePage"); // Default to "HomePage" if path is empty
  }, [location]);

  useEffect(() => {
    const id = userId.getUserId();
    axios
      .get(`http://127.0.0.1:5000/user/${id}`) // Fetch user data from the backend
      .then((response) => {
        console.log("User data:", response.data);
        setUser(response.data);
      })
      .catch((error) => {
        console.error("Error fetching user data:", error);
        alert("Ndodhi një gabim gjatë marrjes së të dhënave të përdoruesit.");
      });
  }, []);
  const defaultProfilePicture =
    "https://mdbcdn.b-cdn.net/img/Photos/new-templates/bootstrap-profiles/avatar-1.webp";
  const profilePicture = user.profilePicture
    ? `data:image/jpeg;base64,${user.profilePicture}`
    : defaultProfilePicture;

  return (
    <>
      <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-b-[#f0f2f5] px-10 py-3">
        <div className="flex items-center gap-4 text-[#111518]">
          <div className="size-4">
            <img
              src={photo}
              alt="DokGuard"
              style={{ width: "100px", height: "58px", borderRadius: "20%" }}
            />
          </div>
        </div>

        <div className="flex flex-1 justify-end gap-8">
          <div className="flex items-center gap-9">
            {[
              "HomePage",
              "ScanDoc",
              "SignDoc",
              "SealDoc",
              "ConvertDoc",
              "PatentDoc",
              "PhotoToText",
            ].map((tab) => (
              <a
                key={tab}
                className={`text-black text-sm font-medium leading-normal cursor-pointer ${
                  activeTab === tab ? "font-bold underline" : ""
                }`}
                onClick={() => handleTabClick(tab)}
                style={{ textDecoration: "none" }}
              >
                {tab}
              </a>
            ))}
          </div>
          <button
            className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-10 px-4 bg-black text-white text-sm font-bold leading-normal tracking-[0.015em]"
            onClick={handleLogout}
          >
            <span className="truncate">Log out</span>
          </button>
          {/* Clickable image div that triggers the modal */}
          <div
            className="bg-center bg-no-repeat bg-cover rounded-full cursor-pointer"
            style={{
              backgroundImage: `url(${profilePicture}
              )`,
              width: "40px",
              height: "40px",
            }}
            onClick={handleShow} // Trigger modal on click
          ></div>
        </div>
      </header>

      {/* Modal */}
      <Modal
        size="lg"
        show={show}
        onHide={handleClose}
        backdrop="static"
        keyboard={false}
      >
        <Modal.Header className="d-flex justify-content-between">
          <Modal.Title id="example-modal-sizes-title-lg">Profili</Modal.Title>

          <Button variant="outline-secondary" onClick={handleClose}>
            X
          </Button>
        </Modal.Header>
        <Modal.Body
          style={{
            backgroundImage:
              "url('https://wallpaperaccess.com/full/2312654.jpg')", //https://th.bing.com/th/id/OIP.QcI9ClbWsPtet1XpRFfkswHaFL?rs=1&pid=ImgDetMain
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <Profile />
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          {/* <Button variant="primary">Ruaj Ndryshimet</Button> */}
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default HeaderMenu;

// // // import React from "react";
// // // import {
// // //   MDBCol,
// // //   MDBContainer,
// // //   MDBRow,
// // //   MDBCard,
// // //   MDBCardText,
// // //   MDBCardBody,
// // //   MDBCardImage,
// // //   MDBBtn,
// // //   MDBTypography,
// // // } from "mdb-react-ui-kit";

// // // export default function EditButton() {
// // //   return (
// // //     // <div className="gradient-custom-2" style={{ backgroundColor: "black" }}>
// // //     <MDBContainer className="py-5 h-100">
// // //       <MDBRow className="justify-content-center align-items-center h-100">
// // //         <MDBCol lg="9" xl="7">
// // //           <MDBCard>
// // //             <div
// // //               className="rounded-top text-white d-flex flex-row"
// // //               style={{ backgroundColor: "#000", height: "200px" }}
// // //             >
// // //               <div
// // //                 className="ms-4 mt-5 d-flex flex-column"
// // //                 style={{ width: "150px" }}
// // //               >
// // //                 <MDBCardImage
// // //                   src="https://mdbcdn.b-cdn.net/img/Photos/new-templates/bootstrap-profiles/avatar-1.webp"
// // //                   alt="Generic placeholder image"
// // //                   className="mt-4 mb-2 img-thumbnail"
// // //                   fluid
// // //                   style={{ width: "150px", zIndex: "1" }}
// // //                 />
// // //                 <MDBBtn
// // //                   outline
// // //                   color="dark"
// // //                   style={{ height: "36px", overflow: "visible" }}
// // //                 >
// // //                   Edit profile
// // //                 </MDBBtn>
// // //               </div>
// // //               <div
// // //                 className="ms-3"
// // //                 style={{ marginTop: "130px", marginLeft: "10%" }}
// // //               >
// // //                 <MDBTypography tag="h5">Andy Horwitz</MDBTypography>
// // //                 <MDBCardText>New York</MDBCardText>
// // //               </div>
// // //             </div>
// // //             <div
// // //               className="p-4 text-black"
// // //               style={{ backgroundColor: "#f8f9fa" }}
// // //             >
// // //               <div className="d-flex justify-content-end text-center py-1">
// // //                 <div>
// // //                   <MDBCardText className="mb-1 h5">253</MDBCardText>
// // //                   <MDBCardText className="small text-muted mb-0">
// // //                     Photos
// // //                   </MDBCardText>
// // //                 </div>
// // //                 <div className="px-3">
// // //                   <MDBCardText className="mb-1 h5">1026</MDBCardText>
// // //                   <MDBCardText className="small text-muted mb-0">
// // //                     Followers
// // //                   </MDBCardText>
// // //                 </div>
// // //                 <div>
// // //                   <MDBCardText className="mb-1 h5">478</MDBCardText>
// // //                   <MDBCardText className="small text-muted mb-0">
// // //                     Following
// // //                   </MDBCardText>
// // //                 </div>
// // //               </div>
// // //             </div>
// // //             <MDBCardBody className="text-black p-4">
// // //               <div className="mb-5">
// // //                 <p className="lead fw-normal mb-1">About</p>
// // //                 <div className="p-4" style={{ backgroundColor: "#f8f9fa" }}>
// // //                   <MDBCardText className="font-italic mb-1">
// // //                     Web Developer
// // //                   </MDBCardText>
// // //                   <MDBCardText className="font-italic mb-1">
// // //                     Lives in New York
// // //                   </MDBCardText>
// // //                   <MDBCardText className="font-italic mb-0">
// // //                     Photographer
// // //                   </MDBCardText>
// // //                 </div>
// // //               </div>
// // //               <div className="d-flex justify-content-between align-items-center mb-4">
// // //                 <MDBCardText className="lead fw-normal mb-0">
// // //                   Recent photos
// // //                 </MDBCardText>
// // //                 <MDBCardText className="mb-0">
// // //                   <a href="#!" className="text-muted">
// // //                     Show all
// // //                   </a>
// // //                 </MDBCardText>
// // //               </div>
// // //               <MDBRow>
// // //                 <MDBCol className="mb-2">
// // //                   <MDBCardImage
// // //                     src="https://mdbcdn.b-cdn.net/img/Photos/Lightbox/Original/img%20(112).webp"
// // //                     alt="image 1"
// // //                     className="w-100 rounded-3"
// // //                   />
// // //                 </MDBCol>
// // //                 <MDBCol className="mb-2">
// // //                   <MDBCardImage
// // //                     src="https://mdbcdn.b-cdn.net/img/Photos/Lightbox/Original/img%20(107).webp"
// // //                     alt="image 1"
// // //                     className="w-100 rounded-3"
// // //                   />
// // //                 </MDBCol>
// // //               </MDBRow>
// // //               <MDBRow className="g-2">
// // //                 <MDBCol className="mb-2">
// // //                   <MDBCardImage
// // //                     src="https://mdbcdn.b-cdn.net/img/Photos/Lightbox/Original/img%20(108).webp"
// // //                     alt="image 1"
// // //                     className="w-100 rounded-3"
// // //                   />
// // //                 </MDBCol>
// // //                 <MDBCol className="mb-2">
// // //                   <MDBCardImage
// // //                     src="https://mdbcdn.b-cdn.net/img/Photos/Lightbox/Original/img%20(114).webp"
// // //                     alt="image 1"
// // //                     className="w-100 rounded-3"
// // //                   />
// // //                 </MDBCol>
// // //               </MDBRow>
// // //             </MDBCardBody>
// // //           </MDBCard>
// // //         </MDBCol>
// // //       </MDBRow>
// // //     </MDBContainer>
// // //     // </div>
// // //   );
// // // }
// // import React, { useState, useEffect } from "react";
// // import {
// //   MDBCol,
// //   MDBContainer,
// //   MDBRow,
// //   MDBCard,
// //   MDBCardText,
// //   MDBCardBody,
// //   MDBCardImage,
// //   MDBBtn,
// //   MDBTypography,
// //   MDBInput,
// //   MDBIcon,
// // } from "mdb-react-ui-kit";
// // import axios from "axios";

// // export default function EditButton() {
// //   const [user, setUser] = useState({
// //     Emri: "",
// //     Mbiemri: "",
// //     NrPersonal: "",
// //     Email: "",
// //     NrTel: "",
// //     Vendbanimi: "",
// //     PasswordHash: "",
// //     reset_token: "",
// //     profile_image: "",
// //   });

// //   const [editFields, setEditFields] = useState({
// //     Emri: false,
// //     Mbiemri: false,
// //     NrPersonal: false,
// //     Email: false,
// //     NrTel: false,
// //     Vendbanimi: false,
// //     PasswordHash: false,
// //   });

// //   // Fetch user data on component load
// //   useEffect(() => {
// //     axios
// //       .get("http://127.0.0.1:5000/user/1")
// //       .then((response) => {
// //         setUser(response.data);
// //       })
// //       .catch((error) => console.error("Error fetching user data:", error));
// //   }, []);

// //   // Handle input changes
// //   const handleChange = (e) => {
// //     const { name, value } = e.target;
// //     setUser({ ...user, [name]: value });
// //   };

// //   // Toggle edit mode for a specific field
// //   const toggleEditField = (fieldName) => {
// //     setEditFields({ ...editFields, [fieldName]: !editFields[fieldName] });
// //   };

// //   // Handle saving the updated user details
// //   const handleSave = () => {
// //     axios
// //       .put("http://127.0.0.1:5000/user/1", user)
// //       .then((response) => {
// //         console.log("User updated successfully:", response);
// //         setEditFields({
// //           Emri: false,
// //           Mbiemri: false,
// //           NrPersonal: false,
// //           Email: false,
// //           NrTel: false,
// //           Vendbanimi: false,
// //           PasswordHash: false,
// //         });
// //       })
// //       .catch((error) => console.error("Error updating user:", error));
// //   };

// //   // Default profile picture if the user doesn't have one
// //   const defaultProfilePicture =
// //     "https://mdbcdn.b-cdn.net/img/Photos/new-templates/bootstrap-profiles/avatar-1.webp";
// //   const profilePicture = user.profile_image
// //     ? `data:image/jpeg;base64,${user.profile_image}`
// //     : defaultProfilePicture;

// //   return (
// //     <MDBContainer className="py-5 h-100">
// //       <MDBRow className="justify-content-center align-items-center h-100">
// //         <MDBCol lg="9" xl="7">
// //           <MDBCard>
// //             <div
// //               className="rounded-top text-white d-flex flex-row"
// //               style={{ backgroundColor: "#000", height: "200px" }}
// //             >
// //               <div
// //                 className="ms-4 mt-5 d-flex flex-column"
// //                 style={{ width: "150px" }}
// //               >
// //                 <MDBCardImage
// //                   src={profilePicture}
// //                   alt="User profile"
// //                   className="mt-4 mb-2 img-thumbnail"
// //                   fluid
// //                   style={{ width: "150px", zIndex: "1" }}
// //                 />
// //               </div>
// //               <div className="ms-3" style={{ marginTop: "130px" }}>
// //                 <MDBTypography tag="h5">
// //                   {user.Emri} {user.Mbiemri}
// //                 </MDBTypography>
// //                 <MDBCardText>{user.Vendbanimi}</MDBCardText>
// //               </div>
// //             </div>
// //             <MDBCardBody className="text-black p-4">
// //               <div className="mb-5">
// //                 <p className="lead fw-normal mb-1"></p>
// //                 <br></br>
// //                 <div className="p-4" style={{ backgroundColor: "#f8f9fa" }}>
// //                   <center className="lead fw-normal mb-1">Te dhenat:</center>
// //                   <div className="d-flex justify-content-between">
// //                     {editFields.Emri ? (
// //                       <MDBInput
// //                         label="Emri"
// //                         name="Emri"
// //                         value={user.Emri}
// //                         onChange={handleChange}
// //                         className="mb-2"
// //                       />
// //                     ) : (
// //                       <MDBCardText className="font-italic mb-1">
// //                         Emri: {user.Emri}
// //                       </MDBCardText>
// //                     )}
// //                     <MDBIcon
// //                       fas
// //                       icon="pencil-alt"
// //                       onClick={() => toggleEditField("Emri")}
// //                       style={{ cursor: "pointer" }}
// //                     />
// //                   </div>

// //                   <div className="d-flex justify-content-between">
// //                     {editFields.Mbiemri ? (
// //                       <MDBInput
// //                         label="Mbiemri"
// //                         name="Mbiemri"
// //                         value={user.Mbiemri}
// //                         onChange={handleChange}
// //                         className="mb-2"
// //                       />
// //                     ) : (
// //                       <MDBCardText className="font-italic mb-1">
// //                         Mbiemri: {user.Mbiemri}
// //                       </MDBCardText>
// //                     )}
// //                     <MDBIcon
// //                       fas
// //                       icon="pencil-alt"
// //                       onClick={() => toggleEditField("Mbiemri")}
// //                       style={{ cursor: "pointer" }}
// //                     />
// //                   </div>

// //                   <div className="d-flex justify-content-between">
// //                     {editFields.NrPersonal ? (
// //                       <MDBInput
// //                         label="Nr Personal"
// //                         name="NrPersonal"
// //                         value={user.NrPersonal}
// //                         onChange={handleChange}
// //                         className="mb-2"
// //                       />
// //                     ) : (
// //                       <MDBCardText className="font-italic mb-1">
// //                         Nr Personal: {user.NrPersonal}
// //                       </MDBCardText>
// //                     )}
// //                     <MDBIcon
// //                       fas
// //                       icon="pencil-alt"
// //                       onClick={() => toggleEditField("NrPersonal")}
// //                       style={{ cursor: "pointer" }}
// //                     />
// //                   </div>

// //                   <div className="d-flex justify-content-between">
// //                     {editFields.Email ? (
// //                       <MDBInput
// //                         label="Email"
// //                         name="Email"
// //                         value={user.Email}
// //                         onChange={handleChange}
// //                         className="mb-2"
// //                       />
// //                     ) : (
// //                       <MDBCardText className="font-italic mb-1">
// //                         Email: {user.Email}
// //                       </MDBCardText>
// //                     )}
// //                     <MDBIcon
// //                       fas
// //                       icon="pencil-alt"
// //                       onClick={() => toggleEditField("Email")}
// //                       style={{ cursor: "pointer" }}
// //                     />
// //                   </div>

// //                   <div className="d-flex justify-content-between">
// //                     {editFields.NrTel ? (
// //                       <MDBInput
// //                         label="Nr Tel"
// //                         name="NrTel"
// //                         value={user.NrTel}
// //                         onChange={handleChange}
// //                         className="mb-2"
// //                       />
// //                     ) : (
// //                       <MDBCardText className="font-italic mb-1">
// //                         Nr Tel: {user.NrTel}
// //                       </MDBCardText>
// //                     )}
// //                     <MDBIcon
// //                       fas
// //                       icon="pencil-alt"
// //                       onClick={() => toggleEditField("NrTel")}
// //                       style={{ cursor: "pointer" }}
// //                     />
// //                   </div>

// //                   <div className="d-flex justify-content-between">
// //                     {editFields.Vendbanimi ? (
// //                       <MDBInput
// //                         label="Vendbanimi"
// //                         name="Vendbanimi"
// //                         value={user.Vendbanimi}
// //                         onChange={handleChange}
// //                         className="mb-2"
// //                       />
// //                     ) : (
// //                       <MDBCardText className="font-italic mb-1">
// //                         Vendbanimi: {user.Vendbanimi}
// //                       </MDBCardText>
// //                     )}
// //                     <MDBIcon
// //                       fas
// //                       icon="pencil-alt"
// //                       onClick={() => toggleEditField("Vendbanimi")}
// //                       style={{ cursor: "pointer" }}
// //                     />
// //                   </div>

// //                   <div className="d-flex justify-content-between">
// //                     {editFields.PasswordHash ? (
// //                       <MDBInput
// //                         label="Password"
// //                         name="PasswordHash"
// //                         value={user.PasswordHash}
// //                         onChange={handleChange}
// //                         type="password"
// //                         className="mb-2"
// //                       />
// //                     ) : (
// //                       <MDBCardText className="font-italic mb-1">
// //                         Password: ******
// //                       </MDBCardText>
// //                     )}
// //                     <MDBIcon
// //                       fas
// //                       icon="pencil-alt"
// //                       onClick={() => toggleEditField("PasswordHash")}
// //                       style={{ cursor: "pointer" }}
// //                     />
// //                   </div>

// //                   <div className="text-center">
// //                     <MDBBtn
// //                       className="scale-button" // Add class for scaling effect
// //                       onClick={handleSave}
// //                     >
// //                       Ruaj Nryshimet
// //                     </MDBBtn>
// //                   </div>
// //                 </div>
// //               </div>
// //             </MDBCardBody>
// //           </MDBCard>
// //         </MDBCol>
// //       </MDBRow>
// //       <style>
// //         {`
// //       .scale-button {
// //         transition: transform 0.2s; /* Smooth transition */
// //       }

// //       .scale-button:active {
// //         transform: scale(1.1); /* Scale up when clicked */
// //       }
// //     `}
// //       </style>
// //     </MDBContainer>
// //   );
// // }
// import React, { useState, useEffect, useRef } from "react";
// import backgroundImage from "../upload/DokGuard2.png";
// import Button from "react-bootstrap/Button";
// import {
//   MDBCol,
//   MDBContainer,
//   MDBRow,
//   MDBCard,
//   MDBCardText,
//   MDBCardBody,
//   MDBCardImage,
//   MDBBtn,
//   MDBTypography,
//   MDBInput,
//   MDBIcon,
// } from "mdb-react-ui-kit";
// import axios from "axios";
// import cookies from "js-cookie";

// export default function EditButton() {
//   const userId = cookies.get("user_id");
//   const [user, setUser] = useState({
//     Emri: "",
//     Mbiemri: "",
//     NrPersonal: "",
//     Email: "",
//     NrTel: "",
//     Vendbanimi: "",
//     reset_token: "",
//     profilePicture: "",
//   });

//   const [editFields, setEditFields] = useState({
//     Emri: false,
//     Mbiemri: false,
//     NrPersonal: false,
//     Email: false,
//     NrTel: false,
//     Vendbanimi: false,
//   });

//   const fileInputRef = useRef(null);

//   // Kontrollo të dhënat e përdoruesit pas marrjes
//   useEffect(() => {
//     axios
//       .get(`http://127.0.0.1:5000/user/${userId}`)
//       .then((response) => {
//         console.log("User data:", response.data);
//         setUser(response.data);
//       })
//       .catch((error) => {
//         console.error("Error fetching user data:", error);
//         alert("Ndodhi një gabim gjatë marrjes së të dhënave të përdoruesit.");
//       });
//   }, []);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setUser({ ...user, [name]: value });
//   };

//   const handleFileChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       const reader = new FileReader();
//       reader.onloadend = () => {
//         setUser((prevUser) => ({
//           ...prevUser,
//           profilePicture: reader.result.split(",")[1], // Merrni vetëm string-un base64
//         }));
//       };
//       reader.readAsDataURL(file);
//     }
//   };

//   const toggleEditField = (fieldName) => {
//     setEditFields({ ...editFields, [fieldName]: !editFields[fieldName] });
//   };

//   const handleSave = () => {
//     // Validation check for required fields
//     if (!user.Emri || !user.NrPersonal || !user.Email) {
//       alert("Të gjitha fushat janë të domosdoshme.");
//       return;
//     }

//     // Check if file input has a valid file
//     const file = fileInputRef.current?.files[0];

//     const formData = new FormData();
//     formData.append("Emri", user.Emri);
//     formData.append("Mbiemri", user.Mbiemri);
//     formData.append("NrPersonal", user.NrPersonal);
//     formData.append("Email", user.Email);
//     formData.append("NrTel", user.NrTel);
//     formData.append("Vendbanimi", user.Vendbanimi);

//     // Append the profile image if a new one is selected
//     if (file) {
//       formData.append("profile_image", file);
//     }

//     // Make PUT request to update user
//     axios
//       .put(`http://127.0.0.1:5000/user/${userId}`, formData, {
//         headers: {
//           "Content-Type": "multipart/form-data",
//         },
//       })
//       .then((response) => {
//         console.log("User updated successfully:", response.data);
//         setUser((prevUser) => ({
//           ...prevUser,
//           ...response.data,
//           profilePicture:
//             response.data.profilePicture || prevUser.profilePicture,
//         }));
//         // Reset edit fields
//         setEditFields({
//           Emri: false,
//           Mbiemri: false,
//           NrPersonal: false,
//           Email: false,
//           NrTel: false,
//           Vendbanimi: false,
//         });
//       })
//       .catch((error) => {
//         console.error("Error updating user:", error);
//         alert(
//           "Ndodhi një gabim gjatë përditësimit të përdoruesit. Provoni përsëri."
//         );
//       });
//   };

//   const defaultProfilePicture =
//     "https://mdbcdn.b-cdn.net/img/Photos/new-templates/bootstrap-profiles/avatar-1.webp";
//   const profilePicture = user.profilePicture
//     ? `data:image/jpeg;base64,${user.profilePicture}`
//     : defaultProfilePicture;

//   return (
//     <MDBContainer className="py-5 h-100">
//       <MDBRow className="justify-content-center align-items-center h-100">
//         <MDBCol lg="9" xl="7">
//           <MDBCard>
//             <div
//               className="rounded-top text-white d-flex flex-row"
//               style={{
//                 backgroundImage: `url(https://th.bing.com/th/id/OIP.WJvR44SvrD3YrEm0tTQipQHaE8?rs=1&pid=ImgDetMain)`,
//                 backgroundSize: "cover",
//                 height: "200px",
//               }}
//             >
//               <div
//                 className="ms-4 mt-5 d-flex flex-column"
//                 style={{ width: "150px", position: "relative" }}
//               >
//                 <MDBCardImage
//                   src={profilePicture}
//                   alt="User profile"
//                   className="mt-4 mb-2 img-thumbnail"
//                   fluid
//                   style={{ width: "150px", zIndex: "1" }}
//                 />
//                 <input
//                   type="file"
//                   ref={fileInputRef}
//                   style={{ display: "none" }}
//                   onChange={handleFileChange}
//                   accept="image/*"
//                 />
//                 <MDBBtn
//                   className="scale-button"
//                   onClick={() => fileInputRef.current.click()}
//                   style={{
//                     position: "absolute",
//                     bottom: "-10px",
//                     left: "10px",
//                     width: "40px",
//                     height: "40px",
//                     borderRadius: "50%",
//                     padding: 0,
//                     backgroundColor: "rgba(255, 255, 255, 0.7)",
//                     border: "2px solid #000",
//                     zIndex: "2",
//                   }}
//                 >
//                   <MDBIcon fas icon="camera" style={{ fontSize: "20px" }} />
//                 </MDBBtn>
//               </div>
//               <div className="ms-3" style={{ marginTop: "130px" }}>
//                 <MDBTypography tag="h5">
//                   {user.Emri} {user.Mbiemri}
//                 </MDBTypography>
//                 <MDBCardText>{user.Vendbanimi}</MDBCardText>
//               </div>
//             </div>
//             <MDBCardBody className="text-black p-4">
//               <div className="mb-5">
//                 <p className="lead fw-normal mb-1"></p>
//                 <br />
//                 <div className="p-4" style={{ backgroundColor: "#f8f9fa" }}>
//                   <center className="lead fw-normal mb-1">Të dhënat:</center>

//                   {Object.keys(editFields).map((field) => (
//                     <div className="d-flex justify-content-between" key={field}>
//                       {editFields[field] ? (
//                         <MDBInput
//                           label={field}
//                           name={field}
//                           value={user[field]}
//                           onChange={handleChange}
//                           className="mb-2"
//                         />
//                       ) : (
//                         <MDBCardText className="font-italic mb-1">
//                           {field}: {user[field]}
//                         </MDBCardText>
//                       )}
//                       <MDBIcon
//                         fas
//                         icon="pencil-alt"
//                         onClick={() => toggleEditField(field)}
//                         style={{ cursor: "pointer" }}
//                       />
//                     </div>
//                   ))}

//                   <div className="text-center">
//                     <MDBBtn className="scale-button" onClick={handleSave}>
//                       Ruaj Ndryshimet
//                     </MDBBtn>
//                     {/* <Button variant="primary" onClick={handleSave}>
//                       Ruaj Ndryshimet
//                     </Button> */}
//                   </div>
//                 </div>
//               </div>
//             </MDBCardBody>
//           </MDBCard>
//         </MDBCol>
//       </MDBRow>

//       <style></style>
//     </MDBContainer>
//   );
// }
import React, { useState, useEffect, useRef } from "react";
import {
  MDBCol,
  MDBContainer,
  MDBRow,
  MDBCard,
  MDBCardText,
  MDBCardBody,
  MDBCardImage,
  MDBBtn,
  MDBTypography,
  MDBInput,
  MDBIcon,
} from "mdb-react-ui-kit";
import axios from "axios";
import cookies from "js-cookie";

export default function ProfilePage() {
  const userId = cookies.get("user_id");
  const [user, setUser] = useState({
    Emri: "",
    Mbiemri: "",
    NrPersonal: "",
    Email: "",
    NrTel: "",
    Vendbanimi: "",
    profilePicture: "",
  });

  const [editFields, setEditFields] = useState({
    Emri: false,
    Mbiemri: false,
    NrPersonal: false,
    Email: false,
    NrTel: false,
    Vendbanimi: false,
  });

  // Face registration state
  const [isRecording, setIsRecording] = useState(false);
  const [registrationStatus, setRegistrationStatus] = useState(null);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);
  const fileInputRef = useRef(null);

  // Custom alert component
  const Alert = ({ type, message, onDismiss }) => {
    const alertClasses = {
      success: "alert-success",
      danger: "alert-danger",
      info: "alert-info",
      warning: "alert-warning",
    };

    return (
      <div
        className={`alert ${
          alertClasses[type] || "alert-primary"
        } alert-dismissible fade show`}
        role="alert"
      >
        {message}
        <button
          type="button"
          className="btn-close"
          onClick={onDismiss}
          aria-label="Close"
        ></button>
      </div>
    );
  };

  // Fetch user data
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await axios.get(
          `http://127.0.0.1:5000/user/${userId}`
        );
        setUser(response.data);
      } catch (error) {
        console.error("Error fetching user data:", error);
        showAlert("danger", "Gabim gjatë marrjes së të dhënave");
      }
    };

    fetchUserData();

    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
    };
  }, [userId]);

  const showAlert = (type, message) => {
    setRegistrationStatus({ type, message });
    setTimeout(() => setRegistrationStatus(null), 5000);
  };

  const startCamera = async () => {
    try {
      if (!videoRef.current) {
        throw new Error("Video element not available");
      }

      const constraints = {
        video: {
          width: { ideal: 1280 },
          height: { ideal: 720 },
          facingMode: "user",
        },
        audio: false,
      };

      const stream = await navigator.mediaDevices.getUserMedia(constraints);

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        streamRef.current = stream;
        setIsRecording(true);
        setRegistrationStatus(null);
      } else {
        stream.getTracks().forEach((track) => track.stop());
        throw new Error("Video element disappeared");
      }
    } catch (error) {
      console.error("Camera error:", error);
      showAlert("danger", "Gabim gjatë hapjes së kamerës");
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setIsRecording(false);

    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  };

  const captureAndRegister = async () => {
    // Check if camera is ready
    if (!isRecording || !videoRef.current || !canvasRef.current) {
      showAlert("danger", "Kamera nuk është aktivizuar ose nuk është gati");
      return;
    }

    try {
      // Show loading state
      showAlert("info", "Po regjistrohet fytyra...");

      // Capture frame from video stream
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

      // Convert to JPEG with 80% quality to reduce size
      const imageData = canvas.toDataURL("image/jpeg", 0.8);

      // Make API request to register face
      const response = await axios.post(
        "http://127.0.0.1:5000/api/registerFace",
        {
          image: imageData,
          ID_Perdoruesi: userId,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
          timeout: 20000, // 20 second timeout
        }
      );

      // Handle response
      if (response.data.success) {
        showAlert("success", "Fytyra u regjistrua me sukses!");

        // Refresh user data to get updated level
        try {
          const userResponse = await axios.get(
            `http://127.0.0.1:5000/user/${userId}`
          );
          setUser(userResponse.data);
        } catch (fetchError) {
          console.error("Error fetching updated user data:", fetchError);
          showAlert(
            "warning",
            "Fytyra u regjistrua, por të dhënat nuk u rifreskuan"
          );
        }
      } else {
        // Handle server-side validation errors
        throw new Error(
          response.data.message ||
            "Regjistrimi dështoi për shkak të një gabimi në server"
        );
      }
    } catch (error) {
      console.error("Registration error:", error);

      // Determine the specific error message
      let errorMessage = "Gabim gjatë regjistrimit të fytyrës";
      if (error.response) {
        // Server responded with error status
        errorMessage = error.response.data.message || errorMessage;
      } else if (error.request) {
        // Request was made but no response
        errorMessage =
          "Nuk u mor përgjigje nga serveri. Ju lutemi provoni përsëri.";
      } else if (error.message.includes("timeout")) {
        errorMessage = "Koha e pritjes skadoi. Ju lutemi provoni përsëri.";
      }

      showAlert("danger", errorMessage);
    } finally {
      // Always stop camera after attempt
      stopCamera();

      // Reset any loading states if needed
      setIsRecording(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type.match("image.*")) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setUser((prev) => ({
          ...prev,
          profilePicture: event.target.result.split(",")[1],
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const toggleEditField = (field) => {
    setEditFields((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  const handleSave = async () => {
    if (!user.Emri || !user.Email) {
      showAlert("danger", "Emri dhe Email janë të detyrueshme");
      return;
    }

    try {
      const formData = new FormData();
      Object.entries(user).forEach(([key, value]) => {
        if (key !== "profilePicture" && value) {
          formData.append(key, value);
        }
      });

      const file = fileInputRef.current?.files[0];
      if (file) formData.append("profile_image", file);

      const response = await axios.put(
        `http://127.0.0.1:5000/user/${userId}`,
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      setUser((prev) => ({
        ...prev,
        ...response.data,
        profilePicture: response.data.profilePicture || prev.profilePicture,
      }));

      setEditFields({
        Emri: false,
        Mbiemri: false,
        NrPersonal: false,
        Email: false,
        NrTel: false,
        Vendbanimi: false,
      });

      showAlert("success", "Të dhënat u ruajtën me sukses");
    } catch (error) {
      console.error("Save error:", error);
      showAlert("danger", "Gabim gjatë ruajtjes së të dhënave");
    }
  };

  const defaultProfilePicture =
    "https://mdbcdn.b-cdn.net/img/Photos/new-templates/bootstrap-profiles/avatar-1.webp";
  const profilePictureSrc = user.profilePicture
    ? `data:image/jpeg;base64,${user.profilePicture}`
    : defaultProfilePicture;

  return (
    <MDBContainer className="py-5">
      <MDBRow className="justify-content-center">
        <MDBCol lg="8">
          <MDBCard className="shadow">
            <div
              className="rounded-top bg-primary bg-gradient"
              style={{ height: "150px" }}
            >
              <div className="d-flex align-items-end h-100 p-3">
                <MDBCardImage
                  src={profilePictureSrc}
                  alt="Profile"
                  className="img-thumbnail rounded-circle shadow"
                  style={{
                    width: "120px",
                    height: "120px",
                    objectFit: "cover",
                  }}
                />
                <input
                  type="file"
                  ref={fileInputRef}
                  style={{ display: "none" }}
                  onChange={handleFileChange}
                  accept="image/*"
                />
                <MDBBtn
                  floating
                  color="light"
                  className="ms-n3 mt-5"
                  onClick={() => fileInputRef.current.click()}
                >
                  <MDBIcon fas icon="camera" />
                </MDBBtn>
                <div className="ms-3 text-white">
                  <MDBTypography tag="h4">
                    {user.Emri} {user.Mbiemri}
                  </MDBTypography>
                  <MDBCardText>{user.Vendbanimi}</MDBCardText>
                </div>
              </div>
            </div>

            <MDBCardBody className="p-4">
              {registrationStatus && (
                <Alert
                  type={registrationStatus.type}
                  message={registrationStatus.message}
                  onDismiss={() => setRegistrationStatus(null)}
                />
              )}

              <div className="mb-4">
                <h5 className="mb-3">Të dhënat personale</h5>
                {Object.keys(editFields).map((field) => (
                  <div key={field} className="mb-3 d-flex align-items-center">
                    <div className="flex-grow-1">
                      {editFields[field] ? (
                        <MDBInput
                          label={field}
                          name={field}
                          value={user[field] || ""}
                          onChange={handleChange}
                          className="mb-0"
                        />
                      ) : (
                        <div>
                          <small className="text-muted">{field}</small>
                          <p className="mb-0">{user[field] || "-"}</p>
                        </div>
                      )}
                    </div>
                    <MDBIcon
                      fas
                      icon={editFields[field] ? "times" : "pen"}
                      className="ms-2 text-primary"
                      style={{ cursor: "pointer" }}
                      onClick={() => toggleEditField(field)}
                    />
                  </div>
                ))}
              </div>

              <div className="mb-4">
                <h5 className="mb-3">Regjistrimi i fytyrës</h5>
                <div
                  className="border rounded overflow-hidden mb-3"
                  style={{ height: "300px" }}
                >
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    muted
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: isRecording ? "block" : "none",
                      backgroundColor: "#000",
                    }}
                  />
                  {!isRecording && (
                    <div className="h-100 d-flex flex-column justify-content-center align-items-center text-muted">
                      <MDBIcon icon="camera" size="4x" className="mb-3" />
                      <p>Kamera nuk është aktivizuar</p>
                    </div>
                  )}
                  <canvas ref={canvasRef} style={{ display: "none" }} />
                </div>

                <div className="d-flex justify-content-center gap-2">
                  {!isRecording ? (
                    <MDBBtn
                      color="primary"
                      onClick={startCamera}
                      className="rounded-pill"
                    >
                      <MDBIcon fas icon="video" className="me-2" />
                      Hap Kamerën
                    </MDBBtn>
                  ) : (
                    <>
                      <MDBBtn
                        color="success"
                        onClick={captureAndRegister}
                        className="rounded-pill"
                      >
                        <MDBIcon fas icon="user-plus" className="me-2" />
                        Regjistro Fytyrën
                      </MDBBtn>
                      <MDBBtn
                        color="danger"
                        onClick={stopCamera}
                        className="rounded-pill"
                      >
                        <MDBIcon fas icon="stop" className="me-2" />
                        Ndalo
                      </MDBBtn>
                    </>
                  )}
                </div>

                <div className="mt-3 small text-muted">
                  <p className="mb-1">
                    <MDBIcon fas icon="info-circle" className="me-1" />{" "}
                    Udhëzime:
                  </p>
                  <ul className="ps-3">
                    <li>Vendosu në dritë të mirë</li>
                    <li>Mbaj fytyrën drejt kamerës</li>
                    <li>Mos përdor syze të errëta</li>
                    <li>Mbaj një shprehje fytyre normale</li>
                  </ul>
                </div>
              </div>

              <div className="text-center">
                <MDBBtn color="primary" onClick={handleSave} className="px-4">
                  <MDBIcon fas icon="save" className="me-2" />
                  Ruaj Ndryshimet
                </MDBBtn>
              </div>
            </MDBCardBody>
          </MDBCard>
        </MDBCol>
      </MDBRow>
    </MDBContainer>
  );
}

// import React, { useState, useEffect } from "react";

// const SignSelection = ({ userId = 1, onSelectSign }) => {
//   const [signsList, setsignsList] = useState([]);
//   const [newsign, setNewsign] = useState(null);
//   const [selectedsignId, setSelectedsignId] = useState(null);

//   useEffect(() => {
//     fetchsigns();
//   }, []);

//   const fetchsigns = async () => {
//     try {
//       const response = await fetch(`http://localhost:5000/api/signs/${userId}`);
//       if (!response.ok) {
//         throw new Error("Network response was not ok");
//       }
//       const data = await response.json();
//       setsignsList(data);
//     } catch (error) {
//       console.error("Error fetching signs:", error);
//     }
//   };

//   const handleFileChange = (event) => {
//     const file = event.target.files[0];
//     if (file) {
//       setNewsign(file);
//       uploadsign(file); // Upload immediately when a file is selected
//     }
//   };

//   const uploadsign = async (signFile) => {
//     const formData = new FormData();
//     formData.append("userId", userId);
//     formData.append("name", signFile.name);
//     formData.append("image", signFile);

//     try {
//       const response = await fetch("http://localhost:5000/api/signs", {
//         method: "POST",
//         body: formData,
//       });

//       if (!response.ok) {
//         throw new Error("Failed to upload sign");
//       }

//       const sign = await response.json();
//       setsignsList((prevsigns) => [...prevsigns, sign]); // Add the new sign to the list
//       setNewsign(null); // Clear the file input
//       document.getElementById("sign-upload").value = ""; // Clear the file input
//     } catch (error) {
//       console.error("Error uploading sign:", error);
//     }
//   };

//   const deletesign = async (signId) => {
//     try {
//       const response = await fetch(
//         `http://localhost:5000/api/signs/${signId}`,
//         {
//           method: "DELETE",
//         }
//       );

//       if (!response.ok) {
//         throw new Error("Failed to delete sign");
//       }

//       setsignsList((prevsigns) =>
//         prevsigns.filter((sign) => sign.id !== signId)
//       );
//       if (selectedsignId === signId) {
//         setSelectedsignId(null);
//       }
//     } catch (error) {
//       console.error("Error deleting sign:", error);
//     }
//   };

//   const triggerFileInput = () => {
//     document.getElementById("sign-upload").click();
//   };

//   const handlesignClick = (sign) => {
//     setSelectedsignId(sign.id);
//     onSelectSign(sign); // Call the onSelectsign prop here
//   };

//   return (
//     <div className="seal-selection">
//       <center>
//         <h3>Zgjedh ose ngarko nje nenshkrim</h3>
//       </center>
//       <div className="seals flex gap-4 mt-4">
//         <div
//           className="sign-option cursor-pointer border border-gray-300 rounded-md p-4 flex items-center justify-center"
//           onClick={triggerFileInput}
//           style={{ width: "110px", height: "100px" }}
//         >
//           <span role="img" aria-label="add-sign" className="text-2xl">
//             ➕
//           </span>
//         </div>

//         {signsList.map((sign) => (
//           <div
//             key={sign.id}
//             className={`sign-option border border-gray-300 rounded-md p-2 flex items-center justify-between ${
//               selectedsignId === sign.id ? "bg-blue-200 border-blue-400" : ""
//             }`}
//             onClick={() => handlesignClick(sign)}
//             style={{ width: "120px", height: "100px", position: "relative" }}
//           >
//             <img
//               src={`data:image/png;base64,${sign.image}`}
//               alt={`sign ${sign.id}`}
//               className="w-full h-full object-cover"
//             />
//             <button
//               onClick={(e) => {
//                 e.stopPropagation();
//                 deletesign(sign.id);
//               }}
//               className="delete-button text-red-500 relative group"
//             >
//               ❌
//               <span className="absolute left-1/2 transform -translate-x-1/2 bottom-full mb-1 hidden group-hover:block text-xs bg-white border border-gray-300 rounded-md p-1">
//                 Fshi
//               </span>
//             </button>
//           </div>
//         ))}
//       </div>
//       <input
//         id="sign-upload"
//         type="file"
//         accept="image/*"
//         style={{ display: "none" }}
//         onChange={handleFileChange}
//       />
//     </div>
//   );
// };

// export default SignSelection;
import React, { useState, useEffect } from "react";

const SignSelection = ({ userId = 1, onSelectSign }) => {
  const [signsList, setSignsList] = useState([]);
  const [newSign, setNewSign] = useState(null);
  const [selectedSignId, setSelectedSignId] = useState(null);

  useEffect(() => {
    fetchSigns();
  }, []);

  const fetchSigns = async () => {
    try {
      const response = await fetch(`http://localhost:5000/api/signs/${userId}`);
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      const data = await response.json();
      setSignsList(data);
    } catch (error) {
      console.error("Error fetching signs:", error);
    }
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file && file.size <= 5 * 1024 * 1024) {
      // File size limit: 5MB
      setNewSign(file);
      uploadSign(file); // Upload immediately when a file is selected
    } else {
      alert("Please upload a valid image file smaller than 5MB");
    }
  };

  const uploadSign = async (signFile) => {
    const formData = new FormData();
    formData.append("userId", userId);
    formData.append("name", signFile.name);
    formData.append("image", signFile);

    try {
      const response = await fetch("http://localhost:5000/api/signs", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Failed to upload sign");
      }

      const sign = await response.json();
      setSignsList((prevSigns) => [...prevSigns, sign]); // Add the new sign to the list
      setNewSign(null); // Clear the file input
      document.getElementById("sign-upload").value = ""; // Clear the file input
    } catch (error) {
      console.error("Error uploading sign:", error);
    }
  };

  const deleteSign = async (signId) => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/signs/${signId}`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        throw new Error("Failed to delete sign");
      }

      setSignsList((prevSigns) =>
        prevSigns.filter((sign) => sign.id !== signId)
      );
      if (selectedSignId === signId) {
        setSelectedSignId(null);
      }
    } catch (error) {
      console.error("Error deleting sign:", error);
    }
  };

  const triggerFileInput = () => {
    document.getElementById("sign-upload").click();
  };

  const handleSignClick = (sign) => {
    if (selectedSignId !== sign.id) {
      setSelectedSignId(sign.id);
      onSelectSign(sign); // Call the onSelectSign prop here
    }
  };

  return (
    <div className="seal-selection">
      <center>
        <h3>Zgjedh ose ngarko nje nenshkrim</h3>
      </center>
      <div className="seals flex gap-4 mt-4">
        <div
          className="sign-option cursor-pointer border border-gray-300 rounded-md p-4 flex items-center justify-center"
          onClick={triggerFileInput}
          style={{ width: "110px", height: "100px" }}
        >
          <span role="img" aria-label="add-sign" className="text-2xl">
            ➕
          </span>
        </div>

        {signsList.map((sign) => (
          <div
            key={sign.id}
            className={`sign-option border border-gray-300 rounded-md p-2 flex items-center justify-between ${
              selectedSignId === sign.id ? "bg-blue-200 border-blue-400" : ""
            }`}
            onClick={() => handleSignClick(sign)}
            style={{ width: "120px", height: "100px", position: "relative" }}
          >
            <img
              src={`data:image/png;base64,${sign.image}`}
              alt={`sign ${sign.id}`}
              className="w-full h-full object-cover"
            />
            <button
              onClick={(e) => {
                e.stopPropagation(); // Prevent triggering the parent onClick
                deleteSign(sign.id);
              }}
              className="delete-button text-red-500 relative group"
            >
              ❌
              <span className="absolute left-1/2 transform -translate-x-1/2 bottom-full mb-1 hidden group-hover:block text-xs bg-white border border-gray-300 rounded-md p-1">
                Fshi
              </span>
            </button>
          </div>
        ))}
      </div>
      <input
        id="sign-upload"
        type="file"
        accept="image/*"
        style={{ display: "none" }}
        onChange={handleFileChange}
      />
      <br></br>
    </div>
  );
};

export default SignSelection;

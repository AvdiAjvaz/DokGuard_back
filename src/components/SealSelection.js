// // // import React, { useState, useEffect } from "react";

// // // const SealSelection = ({ userId = 1, onSelectSeal }) => {
// // //   const [sealsList, setSealsList] = useState([]);
// // //   const [newSeal, setNewSeal] = useState(null);

// // //   useEffect(() => {
// // //     fetchSeals();
// // //   }, []);

// // //   const fetchSeals = async () => {
// // //     try {
// // //       const response = await fetch(`http://localhost:5000/api/seals/${userId}`);
// // //       if (!response.ok) {
// // //         throw new Error("Network response was not ok");
// // //       }
// // //       const data = await response.json();
// // //       setSealsList(data);
// // //     } catch (error) {
// // //       console.error("Error fetching seals:", error);
// // //     }
// // //   };

// // //   const handleFileChange = (event) => {
// // //     const file = event.target.files[0];
// // //     if (file) {
// // //       setNewSeal(file); // Save the file to state
// // //     }
// // //   };

// // //   const uploadSeal = async () => {
// // //     if (!newSeal) return;

// // //     const formData = new FormData();
// // //     formData.append("userId", userId);
// // //     formData.append("name", newSeal.name);
// // //     formData.append("image", newSeal);

// // //     try {
// // //       const response = await fetch("http://localhost:5000/api/seals", {
// // //         method: "POST",
// // //         body: formData,
// // //       });

// // //       if (!response.ok) {
// // //         throw new Error("Failed to upload seal");
// // //       }

// // //       const seal = await response.json();
// // //       setSealsList([...sealsList, seal]); // Add the new seal to the list
// // //       setNewSeal(null); // Clear the file input
// // //       document.getElementById("seal-upload").value = ""; // Clear the file input
// // //     } catch (error) {
// // //       console.error("Error uploading seal:", error);
// // //     }
// // //   };

// // //   const triggerFileInput = () => {
// // //     document.getElementById("seal-upload").click();
// // //   };

// // //   return (
// // //     <div className="seal-selection">
// // //       <center>
// // //         <h3>Zgjidh ose ngarko nje vule</h3>
// // //       </center>
// // //       <div className="seals flex gap-4 mt-4">
// // //         {/* New Seal Option */}
// // //         <div
// // //           className="seal-option cursor-pointer border border-gray-300 rounded-md p-4 flex items-center justify-center"
// // //           onClick={triggerFileInput}
// // //           style={{ width: "110px", height: "100px" }} // Ensure it matches other seals
// // //         >
// // //           <span role="img" aria-label="add-seal" className="text-2xl">
// // //             ➕
// // //           </span>
// // //         </div>

// // //         {/* Existing Seals */}
// // //         {sealsList.map((seal, index) => (
// // //           <div
// // //             key={seal.id}
// // //             className="seal-option cursor-pointer border border-gray-300 rounded-md p-2 flex items-center justify-center"
// // //             onClick={() => onSelectSeal(seal)}
// // //             style={{ width: "120px", height: "100px" }} // Ensure it matches new seal option
// // //           >
// // //             <img
// // //               src={`data:image/png;base64,${seal.image}`}
// // //               alt={`Seal ${index + 1}`}
// // //               className="w-full h-full object-cover"
// // //             />
// // //           </div>
// // //         ))}
// // //       </div>
// // //       <input
// // //         id="seal-upload"
// // //         type="file"
// // //         accept="image/*"
// // //         style={{ display: "none" }}
// // //         onChange={handleFileChange}
// // //       />
// // //       <button onClick={uploadSeal} className="mt-4">
// // //         Upload Seal
// // //       </button>
// // //       <br />
// // //     </div>
// // //   );
// // // };

// // // export default SealSelection;
// // import React, { useState, useEffect } from "react";

// // const SealSelection = ({ userId = 1, onSelectSeal }) => {
// //   const [sealsList, setSealsList] = useState([]);
// //   const [newSeal, setNewSeal] = useState(null);

// //   useEffect(() => {
// //     fetchSeals();
// //   }, []);

// //   const fetchSeals = async () => {
// //     try {
// //       const response = await fetch(`http://localhost:5000/api/seals/${userId}`);
// //       if (!response.ok) {
// //         throw new Error("Network response was not ok");
// //       }
// //       const data = await response.json();
// //       setSealsList(data);
// //     } catch (error) {
// //       console.error("Error fetching seals:", error);
// //     }
// //   };

// //   const handleFileChange = (event) => {
// //     const file = event.target.files[0];
// //     if (file) {
// //       setNewSeal(file);
// //       uploadSeal(file); // Upload immediately when a file is selected
// //     }
// //   };

// //   const uploadSeal = async (sealFile) => {
// //     const formData = new FormData();
// //     formData.append("userId", userId);
// //     formData.append("name", sealFile.name);
// //     formData.append("image", sealFile);

// //     try {
// //       const response = await fetch("http://localhost:5000/api/seals", {
// //         method: "POST",
// //         body: formData,
// //       });

// //       if (!response.ok) {
// //         throw new Error("Failed to upload seal");
// //       }

// //       const seal = await response.json();
// //       setSealsList((prevSeals) => [...prevSeals, seal]); // Add the new seal to the list
// //       setNewSeal(null); // Clear the file input
// //       document.getElementById("seal-upload").value = ""; // Clear the file input
// //     } catch (error) {
// //       console.error("Error uploading seal:", error);
// //     }
// //   };

// //   const deleteSeal = async (sealId) => {
// //     try {
// //       const response = await fetch(
// //         `http://localhost:5000/api/seals/${sealId}`,
// //         {
// //           method: "DELETE",
// //         }
// //       );

// //       if (!response.ok) {
// //         throw new Error("Failed to delete seal");
// //       }

// //       setSealsList((prevSeals) =>
// //         prevSeals.filter((seal) => seal.id !== sealId)
// //       );
// //     } catch (error) {
// //       console.error("Error deleting seal:", error);
// //     }
// //   };

// //   const triggerFileInput = () => {
// //     document.getElementById("seal-upload").click();
// //   };

// //   return (
// //     <div className="seal-selection">
// //       <center>
// //         <h3>Zgjidh ose ngarko nje vule</h3>
// //       </center>
// //       <div className="seals flex gap-4 mt-4">
// //         {/* New Seal Option */}
// //         <div
// //           className="seal-option cursor-pointer border border-gray-300 rounded-md p-4 flex items-center justify-center"
// //           onClick={triggerFileInput}
// //           style={{ width: "110px", height: "100px" }}
// //         >
// //           <span role="img" aria-label="add-seal" className="text-2xl">
// //             ➕
// //           </span>
// //         </div>

// //         {/* Existing Seals */}
// //         {sealsList.map((seal) => (
// //           <div
// //             key={seal.id}
// //             className="seal-option border border-gray-300 rounded-md p-2 flex items-center justify-between"
// //             onClick={() => onSelectSeal(seal)}
// //             style={{ width: "120px", height: "100px" }}
// //           >
// //             <img
// //               src={`data:image/png;base64,${seal.image}`}
// //               alt={`Seal ${seal.id}`}
// //               className="w-full h-full object-cover"
// //             />
// //             <button
// //               onClick={(e) => {
// //                 e.stopPropagation(); // Prevent triggering onSelectSeal
// //                 deleteSeal(seal.id);
// //               }}
// //               className="delete-button text-red-500"
// //             >
// //               ❌
// //             </button>
// //           </div>
// //         ))}
// //       </div>
// //       <input
// //         id="seal-upload"
// //         type="file"
// //         accept="image/*"
// //         style={{ display: "none" }}
// //         onChange={handleFileChange}
// //       />
// //     </div>
// //   );
// // };

// // export default SealSelection;
// import React, { useState, useEffect } from "react";

// const SealSelection = ({ userId = 1, onSelectSeal }) => {
//   const [sealsList, setSealsList] = useState([]);
//   const [newSeal, setNewSeal] = useState(null);
//   const [selectedSealId, setSelectedSealId] = useState(null); // State for selected seal

//   useEffect(() => {
//     fetchSeals();
//   }, []);

//   const fetchSeals = async () => {
//     try {
//       const response = await fetch(`http://localhost:5000/api/seals/${userId}`);
//       if (!response.ok) {
//         throw new Error("Network response was not ok");
//       }
//       const data = await response.json();
//       setSealsList(data);
//     } catch (error) {
//       console.error("Error fetching seals:", error);
//     }
//   };

//   const handleFileChange = (event) => {
//     const file = event.target.files[0];
//     if (file) {
//       setNewSeal(file);
//       uploadSeal(file); // Upload immediately when a file is selected
//     }
//   };

//   const uploadSeal = async (sealFile) => {
//     const formData = new FormData();
//     formData.append("userId", userId);
//     formData.append("name", sealFile.name);
//     formData.append("image", sealFile);

//     try {
//       const response = await fetch("http://localhost:5000/api/seals", {
//         method: "POST",
//         body: formData,
//       });

//       if (!response.ok) {
//         throw new Error("Failed to upload seal");
//       }

//       const seal = await response.json();
//       setSealsList((prevSeals) => [...prevSeals, seal]); // Add the new seal to the list
//       setNewSeal(null); // Clear the file input
//       document.getElementById("seal-upload").value = ""; // Clear the file input
//     } catch (error) {
//       console.error("Error uploading seal:", error);
//     }
//   };

//   const deleteSeal = async (sealId) => {
//     try {
//       const response = await fetch(
//         `http://localhost:5000/api/seals/${sealId}`,
//         {
//           method: "DELETE",
//         }
//       );

//       if (!response.ok) {
//         throw new Error("Failed to delete seal");
//       }

//       setSealsList((prevSeals) =>
//         prevSeals.filter((seal) => seal.id !== sealId)
//       );
//       if (selectedSealId === sealId) {
//         setSelectedSealId(null); // Deselect if the deleted seal was selected
//       }
//     } catch (error) {
//       console.error("Error deleting seal:", error);
//     }
//   };

//   const triggerFileInput = () => {
//     document.getElementById("seal-upload").click();
//   };

//   const handleSealClick = (seal) => {
//     setSelectedSealId(seal.id);
//     onSelectSeal(seal);
//   };

//   return (
//     <div className="seal-selection">
//       <center>
//         <h3>Zgjidh ose ngarko nje vule</h3>
//       </center>
//       <div className="seals flex gap-4 mt-4">
//         {/* New Seal Option */}
//         <div
//           className="seal-option cursor-pointer border border-gray-300 rounded-md p-4 flex items-center justify-center"
//           onClick={triggerFileInput}
//           style={{ width: "110px", height: "100px" }}
//         >
//           <span role="img" aria-label="add-seal" className="text-2xl">
//             ➕
//           </span>
//         </div>

//         {/* Existing Seals */}
//         {sealsList.map((seal) => (
//           <div
//             key={seal.id}
//             className={`seal-option border border-gray-300 rounded-md p-2 flex items-center justify-between ${
//               selectedSealId === seal.id ? "bg-blue-200 border-blue-400" : ""
//             }`} // Highlight selected seal with color
//             onClick={() => handleSealClick(seal)} // Select seal on click
//             style={{ width: "120px", height: "100px", position: "relative" }} // Position for delete button
//           >
//             <img
//               src={`data:image/png;base64,${seal.image}`}
//               alt={`Seal ${seal.id}`}
//               className="w-full h-full object-cover"
//             />
//             <button
//               onClick={(e) => {
//                 e.stopPropagation(); // Prevent triggering onSelectSeal
//                 deleteSeal(seal.id);
//               }}
//               className="delete-button text-red-500 relative group" // Add group class for hover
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
//         id="seal-upload"
//         type="file"
//         accept="image/*"
//         style={{ display: "none" }}
//         onChange={handleFileChange}
//       />
//     </div>
//   );
// };

// export default SealSelection;
import React, { useState, useEffect } from "react";

const SealSelection = ({ userId = 1, onSelectSeal }) => {
  const [sealsList, setSealsList] = useState([]);
  const [newSeal, setNewSeal] = useState(null);
  const [selectedSealId, setSelectedSealId] = useState(null);

  useEffect(() => {
    fetchSeals();
  }, []);

  const fetchSeals = async () => {
    try {
      const response = await fetch(`http://localhost:5000/api/seals/${userId}`);
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      const data = await response.json();
      setSealsList(data);
    } catch (error) {
      console.error("Error fetching seals:", error);
    }
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setNewSeal(file);
      uploadSeal(file); // Upload immediately when a file is selected
    }
  };

  const uploadSeal = async (sealFile) => {
    const formData = new FormData();
    formData.append("userId", userId);
    formData.append("name", sealFile.name);
    formData.append("image", sealFile);

    try {
      const response = await fetch("http://localhost:5000/api/seals", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Failed to upload seal");
      }

      const seal = await response.json();
      setSealsList((prevSeals) => [...prevSeals, seal]); // Add the new seal to the list
      setNewSeal(null); // Clear the file input
      document.getElementById("seal-upload").value = ""; // Clear the file input
    } catch (error) {
      console.error("Error uploading seal:", error);
    }
  };

  const deleteSeal = async (sealId) => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/seals/${sealId}`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        throw new Error("Failed to delete seal");
      }

      setSealsList((prevSeals) =>
        prevSeals.filter((seal) => seal.id !== sealId)
      );
      if (selectedSealId === sealId) {
        setSelectedSealId(null);
      }
    } catch (error) {
      console.error("Error deleting seal:", error);
    }
  };

  const triggerFileInput = () => {
    document.getElementById("seal-upload").click();
  };

  const handleSealClick = (seal) => {
    setSelectedSealId(seal.id);
    onSelectSeal(seal); // Call the onSelectSeal prop here
  };

  return (
    <div className="seal-selection">
      <center>
        <h3>Zgjedh ose ngarko nje vule</h3>
      </center>
      <div className="seals flex gap-4 mt-4">
        <div
          className="seal-option cursor-pointer border border-gray-300 rounded-md p-4 flex items-center justify-center"
          onClick={triggerFileInput}
          style={{ width: "110px", height: "100px" }}
        >
          <span role="img" aria-label="add-seal" className="text-2xl">
            ➕
          </span>
        </div>

        {sealsList.map((seal) => (
          <div
            key={seal.id}
            className={`seal-option border border-gray-300 rounded-md p-2 flex items-center justify-between ${
              selectedSealId === seal.id ? "bg-blue-200 border-blue-400" : ""
            }`}
            onClick={() => handleSealClick(seal)}
            style={{ width: "120px", height: "100px", position: "relative" }}
          >
            <img
              src={`data:image/png;base64,${seal.image}`}
              alt={`Seal ${seal.id}`}
              className="w-full h-full object-cover"
            />
            <button
              onClick={(e) => {
                e.stopPropagation();
                deleteSeal(seal.id);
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
        id="seal-upload"
        type="file"
        accept="image/*"
        style={{ display: "none" }}
        onChange={handleFileChange}
      />
      <br></br>
    </div>
  );
};

export default SealSelection;

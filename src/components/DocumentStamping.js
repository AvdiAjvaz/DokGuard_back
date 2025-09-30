// // // // import React, { useState } from "react";
// // // // import SealSelection from "./SealSelection";
// // // // import FileUpload from "./FileUpload";
// // // // import Menu from "./HeaderMenu";
// // // // import Trg from "./Target";

// // // // const DocumentStamping = () => {
// // // //   const [selectedSeal, setSelectedSeal] = useState(null);
// // // //   const [uploadedFile, setUploadedFile] = useState(null);
// // // //   const [sealPosition, setSealPosition] = useState(null);

// // // //   const handleSealSelect = (seal) => setSelectedSeal(seal);
// // // //   const handleFileUpload = (file) => setUploadedFile(file);
// // // //   const handleSealPlacement = (position) => setSealPosition(position);

// // // //   const handleSubmit = () => {
// // // //     // Call your Flask API here with the selected seal, uploaded file, and seal position
// // // //     const formData = new FormData();
// // // //     formData.append("seal", selectedSeal);
// // // //     formData.append("file", uploadedFile);
// // // //     formData.append("position", sealPosition);

// // // //     fetch("http://localhost:5000/api/stamp", {
// // // //       method: "POST",
// // // //       body: formData,
// // // //     })
// // // //       .then((response) => response.json())
// // // //       .then((data) => {
// // // //         console.log("Success:", data);
// // // //       })
// // // //       .catch((error) => {
// // // //         console.error("Error:", error);
// // // //       });
// // // //   };

// // // //   return (
// // // //     <div className="document-stamping">
// // // //       <Menu /> {Menu}
// // // //       <SealSelection
// // // //         seals={[
// // // //           {
// // // //             image:
// // // //               "https://th.bing.com/th/id/R.b50880010c78b4a33641529b09099cff?rik=8fNIlxVVjznC%2fQ&riu=http%3a%2f%2fwww.acmestamp.ca%2fimages%2fSeal+Template.jpg&ehk=Lh2adBT6sysl7nfBKpNm6ks1dKKHHvOvz1DN0f9veaA%3d&risl=&pid=ImgRaw&r=0",
// // // //           },
// // // //           {
// // // //             image:
// // // //               "https://th.bing.com/th/id/OIP.C_dl02vvvHxgcoUdXvVRDQAAAA?rs=1&pid=ImgDetMain",
// // // //           },
// // // //         ]}
// // // //         onSelectSeal={handleSealSelect}
// // // //       />
// // // //       <Trg />
// // // //     </div>
// // // //   );
// // // // };

// // // // export default DocumentStamping;
// // // import React, { useState } from "react";
// // // import SealSelection from "./SealSelection";
// // // import Menu from "./HeaderMenu";
// // // import Trg from "./Target";

// // // const DocumentStamping = () => {
// // //   const [selectedSeal, setSelectedSeal] = useState(null);
// // //   const [uploadedFile, setUploadedFile] = useState(null);
// // //   const [sealPosition, setSealPosition] = useState(null);

// // //   const handleSealSelect = (seal) => {
// // //     setSelectedSeal(seal);
// // //     // Handle seal placement logic here if needed, or just update the state
// // //     // e.g., you might want to set a default position or process the placement
// // //     console.log("Seal selected:", seal);
// // //     // Optionally trigger a placement action here
// // //   };

// // //   const handleFileUpload = (file) => setUploadedFile(file);
// // //   const handleSealPlacement = (position) => setSealPosition(position);

// // //   return (
// // //     <div className="document-stamping">
// // //       <Menu />
// // //       <SealSelection
// // //         seals={[
// // //           {
// // //             image:
// // //               "https://th.bing.com/th/id/R.b50880010c78b4a33641529b09099cff?rik=8fNIlxVVjznC%2fQ&riu=http%3a%2f%2fwww.acmestamp.ca%2fimages%2fSeal+Template.jpg&ehk=Lh2adBT6sysl7nfBKpNm6ks1dKKHHvOvz1DN0f9veaA%3d&risl=&pid=ImgRaw&r=0",
// // //           },
// // //           {
// // //             image:
// // //               "https://th.bing.com/th/id/OIP.C_dl02vvvHxgcoUdXvVRDQAAAA?rs=1&pid=ImgDetMain",
// // //           },
// // //         ]}
// // //         onSelectSeal={handleSealSelect}
// // //       />
// // //       <Trg selectedSeal={selectedSeal} sealPosition={sealPosition} />{" "}
// // //       {/* Pass the selected seal and position to the Trg component */}
// // //     </div>
// // //   );
// // // };

// // // export default DocumentStamping;
// // import React, { useState } from "react";
// // import SealSelection from "./SealSelection";
// // import Menu from "./HeaderMenu";
// // import Trg from "./Target";

// // const DocumentStamping = () => {
// //   const [selectedSeal, setSelectedSeal] = useState(null);
// //   const [uploadedFile, setUploadedFile] = useState(null);
// //   const [sealPosition, setSealPosition] = useState(null);
// //   const [downloadLink, setDownloadLink] = useState("");

// //   const handleSealSelect = (seal) => {
// //     setSelectedSeal(seal);
// //     console.log("Seal selected:", seal);
// //   };

// //   const handleFileUpload = (file) => setUploadedFile(file);

// //   const handleSealPlacement = (position) => {
// //     setSealPosition(position);
// //   };

// //   const applyStamp = async () => {
// //     if (!selectedSeal || !uploadedFile || !sealPosition) {
// //       alert("Please select a seal, upload a file, and place the seal.");
// //       return;
// //     }

// //     const formData = new FormData();
// //     formData.append("file", uploadedFile);
// //     formData.append("seal", selectedSeal.image);
// //     formData.append("position", JSON.stringify(sealPosition));

// //     try {
// //       const response = await fetch("YOUR_API_ENDPOINT/apply-stamp", {
// //         method: "POST",
// //         body: formData,
// //       });

// //       if (!response.ok) {
// //         throw new Error("Network response was not ok");
// //       }

// //       const data = await response.json();
// //       setDownloadLink(data.downloadLink); // Assuming the API returns a download link
// //     } catch (error) {
// //       console.error("Error applying stamp:", error);
// //     }
// //   };

// //   return (
// //     <div className="document-stamping">
// //       <Menu />
// //       <SealSelection
// //         // seals={[
// //         //   {
// //         //     image:
// //         //       "https://th.bing.com/th/id/R.b50880010c78b4a33641529b09099cff?rik=8fNIlxVVjznC%2fQ&riu=http%3a%2f%2fwww.acmestamp.ca%2fimages%2fSeal+Template.jpg&ehk=Lh2adBT6sysl7nfBKpNm6ks1dKKHHvOvz1DN0f9veaA%3d&risl=&pid=ImgRaw&r=0",
// //         //   },
// //         //   {
// //         //     image:
// //         //       "https://th.bing.com/th/id/OIP.C_dl02vvvHxgcoUdXvVRDQAAAA?rs=1&pid=ImgDetMain",
// //         //   },
// //         // ]}
// //         onSelectSeal={handleSealSelect}
// //       />
// //       <Trg selectedSeal={selectedSeal} sealPosition={sealPosition} />
// //       <button onClick={applyStamp}>Apply Stamp</button>
// //       {downloadLink && (
// //         <a href={downloadLink} download>
// //           Download Stamped File
// //         </a>
// //       )}
// //     </div>
// //   );
// // };

// // export default DocumentStamping;
// import React, { useState } from "react";
// import SealSelection from "./SealSelection";
// import Menu from "./HeaderMenu";
// import Trg from "./Target";

// const DocumentStamping = () => {
//   const [selectedSeal, setSelectedSeal] = useState(null);
//   const [uploadedFile, setUploadedFile] = useState(null);
//   const [sealPosition, setSealPosition] = useState(null);
//   const [downloadLink, setDownloadLink] = useState("");

//   const handleSealSelect = (seal) => {
//     setSelectedSeal(seal);
//     console.log("Seal selected:", seal);
//   };

//   const handleFileUpload = (file) => {
//     setUploadedFile(file);
//     console.log("File uploaded:", file);
//   };

//   const handleSealPlacement = (position) => {
//     setSealPosition(position);
//     console.log("Seal placed at:", position);
//   };

//   const applyStamp = async () => {
//     if (!selectedSeal || !uploadedFile || !sealPosition) {
//       alert("Please select a seal, upload a file, and place the seal.");
//       return;
//     }

//     const formData = new FormData();
//     formData.append("file", uploadedFile);
//     formData.append("seal", selectedSeal.image);
//     formData.append("position", JSON.stringify(sealPosition));

//     try {
//       const response = await fetch("YOUR_API_ENDPOINT/apply-stamp", {
//         method: "POST",
//         body: formData,
//       });

//       if (!response.ok) {
//         throw new Error("Network response was not ok");
//       }

//       const data = await response.json();
//       setDownloadLink(data.downloadLink);
//     } catch (error) {
//       console.error("Error applying stamp:", error);
//     }
//   };

//   return (
//     <div className="document-stamping">
//       <Menu />
//       <SealSelection
//         seals={[
//           {
//             image:
//               "https://th.bing.com/th/id/R.b50880010c78b4a33641529b09099cff?rik=8fNIlxVVjznC%2fQ&riu=http%3a%2f%2fwww.acmestamp.ca%2fimages%2fSeal+Template.jpg&ehk=Lh2adBT6sysl7nfBKpNm6ks1dKKHHvOvz1DN0f9veaA%3d&risl=&pid=ImgRaw&r=0",
//           },
//           {
//             image:
//               "https://th.bing.com/th/id/OIP.C_dl02vvvHxgcoUdXvVRDQAAAA?rs=1&pid=ImgDetMain",
//           },
//         ]}
//         onSelectSeal={handleSealSelect}
//       />
//       <Trg
//         selectedSeal={selectedSeal}
//         sealPosition={sealPosition}
//         onFileUpload={handleFileUpload}
//         onSealPlacement={handleSealPlacement}
//       />
//       <button onClick={applyStamp}>Apply Stamp</button>
//       {downloadLink && (
//         <a href={downloadLink} download>
//           Download Stamped File
//         </a>
//       )}
//     </div>
//   );
// };

// export default DocumentStamping;
import React, { useState } from "react";
import SealSelection from "./SealSelection";
import Menu from "./HeaderMenu";
import Target from "./Target";
import axios from "axios";

const DocumentStamping = () => {
  const [selectedSeal, setSelectedSeal] = useState(null);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [sealPosition, setSealPosition] = useState(null);
  const [downloadLink, setDownloadLink] = useState("");

  const handleSealSelect = (seal) => {
    setSelectedSeal(seal);
    console.log("Seal selected:", seal);
  };

  const handleFileUpload = (file) => {
    setUploadedFile(file);
    console.log("File uploaded:", file);
  };

  const handleSealPlacement = (position) => {
    setSealPosition(position); // Position contains { x, y, page_num }
    console.log("Seal placed at:", position);
  };
  const base64ToFile = (base64String, filename) => {
    const arr = base64String.split(",");
    const mime = arr[0].match(/:(.*?);/)[1];
    const bstr = atob(arr[1]);
    let n = bstr.length;
    const u8arr = new Uint8Array(n);
    while (n--) {
      u8arr[n] = bstr.charCodeAt(n);
    }
    return new File([u8arr], filename, { type: mime });
  };

  const applyStamp = async () => {
    console.log("Selected Seal:", selectedSeal);
    console.log(
      "Uploaded File:",
      uploadedFile ? uploadedFile : "No file uploaded"
    );
    console.log("Seal Position:", sealPosition);

    if (!selectedSeal || !uploadedFile || !sealPosition) {
      alert("Ju lutem zgjedhni nje vule, ngarko nje pdf, dhe vendosne vulen.");
      return;
    }

    const base64String = `data:image/png;base64,${selectedSeal.image.trim()}`;
    console.log("Base64 String:", base64String);

    // Convert base64 string to File object
    const stampFile = base64ToFile(base64String, selectedSeal.name);

    const formData = new FormData();
    formData.append("stamp", stampFile); // This should now be a File object
    formData.append("file", uploadedFile);
    formData.append("x", Math.round(sealPosition.x) - 38);
    formData.append("y", Math.round(sealPosition.y) - 37);
    formData.append("page_num", sealPosition.page_num - 1);

    for (let [key, value] of formData.entries()) {
      console.log(key, value);
    }

    try {
      const response = await axios.post(
        "http://127.0.0.1:5000/apply-stamp",
        formData,

        {
          responseType: "blob",
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      // No need to check response.ok with Axios; it throws if the response is not 2xx

      const blob = new Blob([response.data], { type: "application/pdf" });
      const downloadUrl = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = downloadUrl;
      link.download = "stamped_document.pdf"; // The filename for the download
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link); // Cleanup after download

      console.log("Stamp applied successfully and file downloaded.");
    } catch (error) {
      console.error("Error applying stamp:", error);
    }
  };

  return (
    <div className="document-stamping">
      <Menu />
      <SealSelection onSelectSeal={handleSealSelect} />
      <Target
        onFileUpload={handleFileUpload}
        onSealPlacement={handleSealPlacement}
      />
      <div className="flex justify-center items-center space-x-4">
        <button
          type="button"
          onClick={applyStamp}
          className="bg-gray-800 text-white rounded-l-md rounded-r-md py-2 px-3 border-l border-gray-200 hover:bg-blue-600 hover:text-white disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          Vulosni
        </button>
        {downloadLink && (
          <a
            href={downloadLink}
            download="stamped_document.pdf"
            className="text-blue-600 hover:underline"
          >
            Shkarko dokumentin e vulosur <i className="fas fa-download"></i>
          </a>
        )}
      </div>
    </div>
  );
};

export default DocumentStamping;

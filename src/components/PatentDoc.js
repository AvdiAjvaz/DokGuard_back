// import React, { useState } from "react";
// import Menu from "./HeaderMenu";
// import Form from 'react-bootstrap/Form';
// const CertifyIdea = () => {
//   const [tittle, setTittle] = useState("");
//   const [selectedFile, setSelectedFile] = useState(null);
//   const [description, setDescription] = useState("");

//   const handleTittleChange = (event) => {
//     setTittle(event.target.value);
//   };

//   const handleFileChange = (event) => {
//     setSelectedFile(event.target.files[0]);
//   };

//   const handleDescriptionChange = (event) => {
//     setDescription(event.target.value);
//   };

//   const handleSubmit = (event) => {
//     event.preventDefault();

//     if (!tittle) {
//       alert("Please enter a title.");
//       return;
//     }

//     if (!selectedFile && !description) {
//       alert("Please upload a file or provide a description.");
//       return;
//     }

//     // Process the form data (upload file or submit description)
//     const formData = new FormData();
//     formData.append("tittle", tittle);
//     formData.append("description", description);
//     if (selectedFile) {
//       formData.append("file", selectedFile);
//     }

//     // Send data to the API
//     fetch("http://127.0.0.1:5000/api/certify-idea", {
//       method: "POST",
//       body: formData,
//     })
//       .then((response) => response.json())
//       .then((data) => {
//         if (data.error) {
//           alert(data.error);
//         } else {
//           alert(data.message);
//         }
//       })
//       .catch((error) => {
//         console.error("Error:", error);
//       });
//   };

//   return (
//     <div
//       className="relative flex min-h-screen flex-col bg-white overflow-x-hidden"
//       style={{ fontFamily: 'Manrope, "Noto Sans", sans-serif' }}
//     >
//       <div className="layout-container flex h-full grow flex-col">
//         <Menu />
//         <div style={styles.container}>
//           <h2 style={styles.title}>Certifikoni idene tuaj</h2>
//           <p style={styles.subtitle}>
//             You can certify your idea by uploading files or writing a
//             description of your idea. This certification will be stored on the
//             blockchain, and you will receive a certificate that you can use to
//             prove that you had this idea at a certain time.
//           </p>

//           {/* File Upload Section */}
//           <div style={styles.section}>
//             <p>Private</p>
//             <Switch {...label} />
//             <p>Publike</p>
//             <h3 style={styles.sectionTitle}>Titulli i idese tuaj</h3>
//             <textarea
//               maxLength={500}
//               value={tittle}
//               onChange={handleTittleChange}
//               placeholder="Enter a tittle of your idea here (max 500 characters)"
//               style={{
//                 ...styles.textarea, // Bashkon stilet ekzistuese me të reja
//                 height: "43px", // Shton ose rishkruan lartësinë
//               }}
//             />
//             <h3 style={styles.sectionTitle}>Upload documents</h3>
//             <p style={styles.sectionDescription}>
//               You can upload PDFs, images, videos, audio files, and other types
//               of files. The maximum file size is 4GB.
//             </p>
//             <div style={styles.fileUpload}>
//               <select style={styles.fileType}>
//                 <option>Choose a file type</option>
//                 <option>PDF</option>
//                 <option>Image</option>
//                 <option>Video</option>
//                 <option>Audio</option>
//               </select>
//               <input
//                 type="file"
//                 onChange={handleFileChange}
//                 style={styles.uploadButton}
//               />
//             </div>
//           </div>

//           {/* Description Section */}
//           <div style={styles.section}>
//             <h3 style={styles.sectionTitle}>Describe your idea</h3>
//             <p style={styles.sectionDescription}>
//               If you don’t have any documents to upload, you can write a
//               description of your idea.
//             </p>
//             <textarea
//               value={description}
//               onChange={handleDescriptionChange}
//               placeholder="Enter a description of your idea here"
//               style={styles.textarea}
//             />
//           </div>

//           <button onClick={handleSubmit} style={styles.submitButton}>
//             Certify Idea
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// const styles = {
//   container: {
//     maxWidth: "600px",
//     margin: "0 auto",
//     padding: "20px",
//     fontFamily: "Arial, sans-serif",
//   },
//   title: {
//     fontSize: "28px",
//     fontWeight: "bold",
//     marginBottom: "10px",
//     textAlign: "center",
//   },
//   subtitle: {
//     fontSize: "16px",
//     color: "#555",
//     marginBottom: "20px",
//     textAlign: "center",
//   },
//   section: {
//     marginBottom: "30px",
//   },
//   sectionTitle: {
//     fontSize: "18px",
//     fontWeight: "bold",
//     marginBottom: "5px",
//   },
//   sectionDescription: {
//     fontSize: "14px",
//     color: "#777",
//     marginBottom: "15px",
//   },
//   fileUpload: {
//     display: "flex",
//     flexDirection: "column",
//     gap: "10px",
//   },
//   fileType: {
//     padding: "10px",
//     fontSize: "14px",
//     borderRadius: "5px",
//     border: "1px solid #ccc",
//   },
//   uploadButton: {
//     padding: "10px",
//     fontSize: "14px",
//     borderRadius: "5px",
//     border: "1px solid #ccc",
//     cursor: "pointer",
//   },
//   textarea: {
//     width: "100%",
//     height: "100px",
//     padding: "10px",
//     fontSize: "14px",
//     borderRadius: "5px",
//     border: "1px solid #ccc",
//   },
//   submitButton: {
//     padding: "10px 20px",
//     fontSize: "16px",
//     backgroundColor: "#007bff",
//     color: "#fff",
//     border: "none",
//     borderRadius: "5px",
//     cursor: "pointer",
//     display: "block",
//     margin: "0 auto",
//   },
// };

// export default CertifyIdea;
import React, { useState } from "react";
import Menu from "./HeaderMenu";
import Form from "react-bootstrap/Form";
import Switch from "@mui/material/Switch";

const CertifyIdea = () => {
  const [tittle, setTittle] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [description, setDescription] = useState("");
  const [isPublic, setIsPublic] = useState(false);

  const handleTittleChange = (event) => {
    setTittle(event.target.value);
  };

  const handleFileChange = (event) => {
    setSelectedFile(event.target.files[0]);
  };

  const handleDescriptionChange = (event) => {
    setDescription(event.target.value);
  };

  const handleSwitchChange = (event) => {
    setIsPublic(event.target.checked);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!tittle) {
      alert("Please enter a title.");
      return;
    }

    if (!selectedFile && !description) {
      alert("Please upload a file or provide a description.");
      return;
    }

    // Convert the isPublic boolean to 0 (private) or 1 (public)
    const isPublicValue = isPublic ? 1 : 0;

    // Process the form data (upload file or submit description)
    const formData = new FormData();
    formData.append("tittle", tittle);
    formData.append("description", description);
    formData.append("isPublic", isPublicValue); // Send the value 0 or 1
    if (selectedFile) {
      formData.append("file", selectedFile);
    }

    // Send data to the API
    fetch("http://127.0.0.1:5000/api/certify-idea", {
      method: "POST",
      body: formData,
    })
      .then((response) => response.json())
      .then((data) => {
        if (data.error) {
          alert(data.error);
        } else {
          alert(data.message);
        }
      })
      .catch((error) => {
        console.error("Error:", error);
      });
  };

  return (
    <div
      className="relative flex min-h-screen flex-col bg-white overflow-x-hidden"
      style={{ fontFamily: 'Manrope, "Noto Sans", sans-serif' }}
    >
      <div className="layout-container flex h-full grow flex-col">
        <Menu />
        <div style={styles.container}>
          <h2 style={styles.title}>Certifikoni idene tuaj</h2>
          <p style={styles.subtitle}>
            You can certify your idea by uploading files or writing a
            description of your idea. This certification will be stored on the
            blockchain, and you will receive a certificate that you can use to
            prove that you had this idea at a certain time.
          </p>

          {/* File Upload Section */}
          <div style={styles.section}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                flexDirection: "row",
              }}
            >
              <p style={{ margin: "0 8px" }}>Private</p>
              <Switch
                checked={isPublic}
                onChange={handleSwitchChange}
                style={{}} // Ensure the Switch component itself has no extra margins
              />
              <p style={{ margin: "0 10px" }}>Publike</p>
            </div>

            <h3 style={styles.sectionTitle}>Titulli i idesë tuaj</h3>
            <textarea
              maxLength={500}
              value={tittle}
              onChange={handleTittleChange}
              placeholder="Enter a tittle of your idea here (max 500 characters)"
              style={{
                ...styles.textarea,
                height: "43px",
              }}
            />
            <h3 style={styles.sectionTitle}>Upload documents</h3>
            <p style={styles.sectionDescription}>
              You can upload PDFs, images, videos, audio files, and other types
              of files. The maximum file size is 4GB.
            </p>
            <div style={styles.fileUpload}>
              <select style={styles.fileType}>
                <option>Choose a file type</option>
                <option>PDF</option>
                <option>Image</option>
                <option>Video</option>
                <option>Audio</option>
              </select>
              <input
                type="file"
                onChange={handleFileChange}
                style={styles.uploadButton}
              />
            </div>
          </div>

          {/* Description Section */}
          <div style={styles.section}>
            <h3 style={styles.sectionTitle}>Describe your idea</h3>
            <p style={styles.sectionDescription}>
              If you don’t have any documents to upload, you can write a
              description of your idea.
            </p>
            <textarea
              value={description}
              onChange={handleDescriptionChange}
              placeholder="Enter a description of your idea here"
              style={styles.textarea}
            />
          </div>

          <button onClick={handleSubmit} style={styles.submitButton}>
            Certify Idea
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: "600px",
    margin: "0 auto",
    padding: "20px",
    fontFamily: "Arial, sans-serif",
  },
  title: {
    fontSize: "28px",
    fontWeight: "bold",
    marginBottom: "10px",
    textAlign: "center",
  },
  subtitle: {
    fontSize: "16px",
    color: "#555",
    marginBottom: "20px",
    textAlign: "center",
  },
  section: {
    marginBottom: "30px",
  },
  sectionTitle: {
    fontSize: "18px",
    fontWeight: "bold",
    marginBottom: "5px",
  },
  sectionDescription: {
    fontSize: "14px",
    color: "#777",
    marginBottom: "15px",
  },
  fileUpload: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  fileType: {
    padding: "10px",
    fontSize: "14px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },
  uploadButton: {
    padding: "10px",
    fontSize: "14px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    cursor: "pointer",
  },
  textarea: {
    width: "100%",
    height: "100px",
    padding: "10px",
    fontSize: "14px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },
  submitButton: {
    padding: "10px 20px",
    fontSize: "16px",
    backgroundColor: "#007bff",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    display: "block",
    margin: "0 auto",
  },
};

export default CertifyIdea;

// import React, { useState, useRef } from "react";
// import { ProgressBar, Button, Spinner } from "react-bootstrap"; // Import Spinner from react-bootstrap
// import Menu from "./HeaderMenu";

// const ScanDoc = () => {
//   const [imageData, setImageData] = useState(null); // To store the image data (was document)
//   const [loading, setLoading] = useState(false); // To manage loading state
//   const fileInputRef = useRef(null); // Create a ref for the file input
//   const videoRef = useRef(null); // Ref for the video element (camera)
//   const canvasRef = useRef(null); // Ref for the canvas element to capture image
//   const [cameraOpen, setCameraOpen] = useState(false); // To manage camera visibility

//   const handleUpload = (event) => {
//     const file = event.target.files[0];
//     if (file) {
//       const reader = new FileReader();
//       reader.onloadend = () => {
//         setImageData(reader.result); // Base64 image data
//       };
//       reader.readAsDataURL(file);
//     }
//   };

//   const handleTakePhoto = async () => {
//     setCameraOpen(true); // Show camera

//     try {
//       const stream = await navigator.mediaDevices.getUserMedia({ video: true });
//       if (videoRef.current) {
//         videoRef.current.srcObject = stream; // Stream video to the video element
//       }
//     } catch (err) {
//       console.error("Error accessing camera: ", err);
//     }
//   };

//   const capturePhoto = () => {
//     const video = videoRef.current;
//     const canvas = canvasRef.current;

//     if (video && canvas) {
//       const context = canvas.getContext("2d");
//       canvas.width = video.videoWidth;
//       canvas.height = video.videoHeight;
//       context.drawImage(video, 0, 0, canvas.width, canvas.height);

//       const imageData = canvas.toDataURL("image/png");
//       setImageData(imageData); // Set the captured image as the document
//       setCameraOpen(false); // Close the camera after capture

//       // Stop the video stream
//       const stream = video.srcObject;
//       const tracks = stream.getTracks();
//       tracks.forEach((track) => track.stop());
//     }
//   };

//   const handleCloseCamera = () => {
//     if (videoRef.current) {
//       const stream = videoRef.current.srcObject;
//       if (stream) {
//         const tracks = stream.getTracks();
//         tracks.forEach((track) => track.stop());
//       }
//     }
//     setCameraOpen(false); // Hide camera
//   };

//   const handleSubmit = async () => {
//     if (!imageData) {
//       console.error("No document to submit");
//       return;
//     }

//     setLoading(true); // Start loading

//     try {
//       const response = await fetch("http://localhost:5000/scanDocument", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           image_data: imageData, // Base64 encoded image data from canvas or uploaded file
//         }),
//       });

//       if (!response.ok) {
//         throw new Error("Error processing document");
//       }

//       const result = await response.json();

//       if (result.processed_image_data) {
//         console.log("Document processed successfully:", result);
//         setImageData(result.processed_image_data); // Return the processed document to frontend
//       } else {
//         console.error("No processed image data returned from server");
//       }
//     } catch (error) {
//       console.error("Error processing document:", error);
//     } finally {
//       setLoading(false); // End loading
//     }
//   };

//   // Function to trigger download of the document
//   const handleDownload = () => {
//     if (!imageData) {
//       console.error("No document available to download");
//       return;
//     }

//     if (!imageData.startsWith("data:image")) {
//       console.error("Invalid document format for download");
//       return;
//     }

//     const link = window.document.createElement("a");
//     link.href = imageData; // Base64 URL
//     link.download = "scanned_document.png"; // Default filename
//     window.document.body.appendChild(link);
//     link.click();
//     window.document.body.removeChild(link);
//   };

//   // Function to reset the document and allow re-upload
//   const handleRetry = () => {
//     setImageData(null);
//     setCameraOpen(false);
//     fileInputRef.current.value = "";
//   };

//   return (
//     <div className="layout-container flex h-full grow flex-col">
//       <Menu />
//       <div className="container mx-auto mt-5">
//         <div className="flex flex-col items-center">
//           <div className="w-full mb-4">
//             <ProgressBar now={20} label="Step 1/5" className="h-2" />
//           </div>

//           <h2 className="text-2xl font-bold mb-6">
//             Upload or scan your document
//           </h2>

//           <div className="flex justify-center gap-6 mb-6">
//             <div
//               className="text-center cursor-pointer"
//               onClick={() => fileInputRef.current.click()}
//             >
//               <div className="p-4 border border-gray-300 rounded-md">
//                 <span role="img" aria-label="upload">
//                   📄
//                 </span>
//                 <p>Upload a file</p>
//                 <p className="text-sm text-gray-500">
//                   JPG, PNG, PDF (up to 50 MB)
//                 </p>
//               </div>
//               <input
//                 type="file"
//                 ref={fileInputRef}
//                 accept="image/*,application/pdf"
//                 className="hidden"
//                 onChange={handleUpload}
//               />
//             </div>

//             <div
//               className="text-center cursor-pointer"
//               onClick={handleTakePhoto}
//             >
//               <div className="p-4 border border-gray-300 rounded-md">
//                 <span role="img" aria-label="camera">
//                   📸
//                 </span>
//                 <p>Take a photo</p>
//                 <p className="text-sm text-gray-500">
//                   Scan your document with your camera
//                 </p>
//               </div>
//             </div>
//           </div>

//           {cameraOpen && (
//             <div className="mb-6">
//               <video
//                 ref={videoRef}
//                 autoPlay
//                 style={{ transform: "scaleX(-1)" }}
//                 className="rounded-md shadow-lg max-w-full h-auto"
//               ></video>
//               <div className="flex justify-center gap-2 mt-4">
//                 <Button onClick={capturePhoto} className="mr-2">
//                   Merr Foto
//                 </Button>
//                 <Button variant="secondary" onClick={handleCloseCamera}>
//                   Mbyll Kameren
//                 </Button>
//               </div>
//             </div>
//           )}

//           {imageData && (
//             <div className="mb-6">
//               <img
//                 src={imageData}
//                 alt="Preview"
//                 className="rounded-md shadow-lg max-w-full h-auto"
//               />
//               {loading ? ( // Show loading spinner when submitting
//                 <div className="flex items-center justify-center">
//                   <Spinner animation="border" className="mr-2" />
//                   <span>Ju lutem prisni deri te skanohet dokumenti...</span>
//                 </div>
//               ) : (
//                 <div className="flex justify-center gap-4 mt-4">
//                   <Button onClick={handleDownload} variant="success">
//                     Download
//                   </Button>
//                   <Button onClick={handleRetry} variant="warning">
//                     Provoni Përsëri
//                   </Button>
//                 </div>
//               )}
//             </div>
//           )}

//           <canvas ref={canvasRef} className="hidden"></canvas>

//           <Button variant="primary" className="w-32" onClick={handleSubmit}>
//             Submit
//           </Button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ScanDoc;
import React, { useState, useRef } from "react";
import { ProgressBar, Button, Spinner } from "react-bootstrap"; // Import Spinner from react-bootstrap
import Menu from "./HeaderMenu";

const ScanDoc = () => {
  const [imageData, setImageData] = useState(null); // To store the image data (was document)
  const [loading, setLoading] = useState(false); // To manage loading state
  const [responseReceived, setResponseReceived] = useState(false); // To manage response received state
  const fileInputRef = useRef(null); // Create a ref for the file input
  const videoRef = useRef(null); // Ref for the video element (camera)
  const canvasRef = useRef(null); // Ref for the canvas element to capture image
  const [cameraOpen, setCameraOpen] = useState(false); // To manage camera visibility

  const handleUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImageData(reader.result); // Base64 image data
      };
      reader.readAsDataURL(file);
    }
  };

  const handleTakePhoto = async () => {
    setCameraOpen(true); // Show camera

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream; // Stream video to the video element
      }
    } catch (err) {
      console.error("Error accessing camera: ", err);
    }
  };

  const capturePhoto = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;

    if (video && canvas) {
      const context = canvas.getContext("2d");
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      context.drawImage(video, 0, 0, canvas.width, canvas.height);

      const imageData = canvas.toDataURL("image/png");
      setImageData(imageData); // Set the captured image as the document
      setCameraOpen(false); // Close the camera after capture

      // Stop the video stream
      const stream = video.srcObject;
      const tracks = stream.getTracks();
      tracks.forEach((track) => track.stop());
    }
  };

  const handleCloseCamera = () => {
    if (videoRef.current) {
      const stream = videoRef.current.srcObject;
      if (stream) {
        const tracks = stream.getTracks();
        tracks.forEach((track) => track.stop());
      }
    }
    setCameraOpen(false); // Hide camera
  };

  const handleSubmit = async () => {
    if (!imageData) {
      console.error("No document to submit");
      return;
    }

    setLoading(true); // Start loading
    setResponseReceived(false); // Reset response state

    try {
      const response = await fetch("http://localhost:5000/scanDocument", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          image_data: imageData, // Base64 encoded image data from canvas or uploaded file
        }),
      });

      if (!response.ok) {
        throw new Error("Error processing document");
      }

      const result = await response.json();

      if (result.processed_image_data) {
        console.log("Document processed successfully:", result);
        setImageData(result.processed_image_data); // Return the processed document to frontend
      } else {
        console.error("No processed image data returned from server");
      }
    } catch (error) {
      console.error("Error processing document:", error);
    } finally {
      setLoading(false); // End loading
      setResponseReceived(true); // Set response received
    }
  };

  // Function to trigger download of the document
  const handleDownload = () => {
    if (!imageData) {
      console.error("No document available to download");
      return;
    }

    if (!imageData.startsWith("data:image")) {
      console.error("Invalid document format for download");
      return;
    }

    const link = window.document.createElement("a");
    link.href = imageData; // Base64 URL
    link.download = "scanned_document.png"; // Default filename
    window.document.body.appendChild(link);
    link.click();
    window.document.body.removeChild(link);
  };

  // Function to reset the document and allow re-upload
  const handleRetry = () => {
    setImageData(null);
    setCameraOpen(false);
    fileInputRef.current.value = "";
    setResponseReceived(false); // Reset response state for retry
  };

  return (
    <div className="layout-container flex h-full grow flex-col">
      <Menu />
      <div className="container mx-auto mt-5">
        <div className="flex flex-col items-center">
          {/* <div className="w-full mb-4">
            <ProgressBar now={20} label="Step 1/5" className="h-2" />
          </div> */}

          <h2 className="text-2xl font-bold mb-6">
            Ngarko ose skano dokumentin tuaj
          </h2>

          <div className="flex justify-center gap-6 mb-6">
            <div
              className="text-center cursor-pointer"
              onClick={() => fileInputRef.current.click()}
            >
              <div className="p-4 border border-gray-300 rounded-md">
                <span role="img" aria-label="upload">
                  📄
                </span>
                <p>Ngarko </p>
                <p className="text-sm text-gray-500">
                  JPG, PNG, PDF (up to 50 MB)
                </p>
              </div>
              <input
                type="file"
                ref={fileInputRef}
                accept="image/*,application/pdf"
                className="hidden"
                onChange={handleUpload}
              />
            </div>

            <div
              className="text-center cursor-pointer"
              onClick={handleTakePhoto}
            >
              <div className="p-4 border border-gray-300 rounded-md">
                <span role="img" aria-label="camera">
                  📸
                </span>
                <p>Merr Foto</p>
                <p className="text-sm text-gray-500">
                  Skano dokumentin me kamerën tuaj
                </p>
              </div>
            </div>
          </div>

          {cameraOpen && (
            <div className="mb-6">
              <video
                ref={videoRef}
                autoPlay
                style={{ transform: "scaleX(-1)" }}
                className="rounded-md shadow-lg max-w-full h-auto"
              ></video>
              <div className="flex justify-center gap-2 mt-4">
                <Button onClick={capturePhoto} className="mr-2">
                  Merr Foto
                </Button>
                <Button variant="secondary" onClick={handleCloseCamera}>
                  Mbyll Kameren
                </Button>
              </div>
            </div>
          )}

          {imageData && (
            <div className="mb-6">
              <img
                src={imageData}
                alt="Preview"
                className="rounded-md shadow-lg max-w-full h-auto"
              />
              {loading ? ( // Show loading spinner when submitting
                <div className="flex items-center justify-center">
                  <Spinner animation="border" className="mr-2" />
                  <span>Ju lutem prisni deri te skanohet dokumenti...</span>
                </div>
              ) : (
                responseReceived && ( // Show buttons only after response is received
                  <div className="flex justify-center gap-4 mt-4">
                    <Button onClick={handleDownload} variant="success">
                      Shkarko <i className="fas fa-download"></i>
                    </Button>
                    <Button onClick={handleRetry} variant="warning">
                      Provoni Përsëri
                    </Button>
                  </div>
                )
              )}
            </div>
          )}

          <canvas ref={canvasRef} className="hidden"></canvas>

          <Button variant="primary" className="w-32" onClick={handleSubmit}>
            Skenoni Dokumentin
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ScanDoc;

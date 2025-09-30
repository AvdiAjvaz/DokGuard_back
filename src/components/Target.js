// // import React, { useState, useRef, useEffect } from "react";
// // import * as pdfjsLib from "pdfjs-dist";

// // pdfjsLib.GlobalWorkerOptions.workerSrc = `${process.env.PUBLIC_URL}/pdf.worker.min.mjs`;

// // const TargetPlacement = () => {
// //   const [position, setPosition] = useState({ x: 0, y: 0 });
// //   const [targetVisible, setTargetVisible] = useState(false);
// //   const [pdfUrl, setPdfUrl] = useState(null);
// //   const [pageNum, setPageNum] = useState(1);
// //   const [numPages, setNumPages] = useState(0);
// //   const [pdfData, setPdfData] = useState(null);
// //   const canvasRef = useRef(null);

// //   // Function to load PDF and render it on the canvas
// //   const loadPdf = async (pdfData, pageNumber) => {
// //     try {
// //       if (!pdfData) {
// //         console.error("PDF data is missing.");
// //         return;
// //       }

// //       const pdf = await pdfjsLib.getDocument({
// //         url: URL.createObjectURL(new Blob([pdfData])),
// //       }).promise;
// //       setNumPages(pdf.numPages);
// //       console.log(`Loaded PDF with ${pdf.numPages} pages.`);

// //       const page = await pdf.getPage(pageNumber);
// //       const viewport = page.getViewport({ scale: 1.5 });
// //       const canvas = canvasRef.current;
// //       const context = canvas.getContext("2d");

// //       canvas.height = viewport.height;
// //       canvas.width = viewport.width;

// //       context.clearRect(0, 0, canvas.width, canvas.height); // Clear canvas

// //       const renderContext = {
// //         canvasContext: context,
// //         viewport: viewport,
// //       };

// //       await page.render(renderContext).promise;

// //       const imgData = canvas.toDataURL();
// //       setPdfUrl(imgData);
// //       console.log(`Page ${pageNumber} loaded and rendered.`);
// //     } catch (error) {
// //       console.error("Error loading PDF:", error);
// //     }
// //   };

// //   // Function to handle PDF upload
// //   const handlePdfUpload = (e) => {
// //     const file = e.target.files[0];
// //     if (file && file.type === "application/pdf") {
// //       const reader = new FileReader();
// //       reader.onload = function (event) {
// //         const pdfData = new Uint8Array(event.target.result);
// //         setPdfData(pdfData);
// //         loadPdf(pdfData, pageNum);
// //       };
// //       reader.readAsArrayBuffer(file);
// //     }
// //   };

// //   // Function to change pages
// //   const goToPage = (pageNumber) => {
// //     if (pageNumber >= 1 && pageNumber <= numPages) {
// //       console.log(`Changing to page ${pageNumber}`);
// //       setPageNum(pageNumber);
// //     } else {
// //       console.warn(`Page number ${pageNumber} is out of bounds.`);
// //     }
// //   };

// //   // useEffect to load PDF when pageNum or pdfData changes
// //   useEffect(() => {
// //     if (pdfData) {
// //       loadPdf(pdfData, pageNum);
// //     }
// //   }, [pageNum, pdfData]);

// //   // Function to place a target
// //   const handleClick = (e) => {
// //     const container = e.currentTarget;
// //     const rect = container.getBoundingClientRect();
// //     const x = e.clientX - rect.left;
// //     const y = e.clientY - rect.top;
// //     setPosition({ x, y });
// //     setTargetVisible(true);
// //   };

// //   // Function to send coordinates
// //   const handleSend = () => {
// //     const { x, y } = position;
// //     console.log("Coordinates X:", x, "Y:", y);
// //   };

// //   return (
// //     <div style={{ marginLeft: "24%" }}>
// //       <input type="file" accept="application/pdf" onChange={handlePdfUpload} />

// //       <div
// //         onClick={handleClick}
// //         style={{
// //           width: "595px",
// //           height: "842px",
// //           backgroundImage: `url(${pdfUrl})`,
// //           backgroundSize: "cover",
// //           backgroundPosition: "center",
// //           border: "2px solid black",
// //           position: "relative",
// //           cursor: "crosshair",
// //         }}
// //       >
// //         {targetVisible && (
// //           <div
// //             style={{
// //               position: "absolute",
// //               width: "100px",
// //               height: "100px",
// //               borderRadius: "50%",
// //               backgroundColor: "white",
// //               border: "5px solid red",
// //               boxShadow: "0 0 10px rgba(0, 0, 0, 0.2)",
// //               top: `${position.y - 50}px`,
// //               left: `${position.x - 50}px`,
// //               display: "flex",
// //               justifyContent: "center",
// //               alignItems: "center",
// //               fontSize: "16px",
// //               color: "red",
// //               fontWeight: "bold",
// //             }}
// //           >
// //             Vulë
// //           </div>
// //         )}
// //       </div>

// //       <canvas ref={canvasRef} style={{ display: "none" }} />

// //       <div className=" max-w-lg p-9 container flex justify-center mx-auto">
// //         <div className="flex flex-row mx-auto">
// //           <button
// //             type="button"
// //             onClick={() => goToPage(pageNum - 1)}
// //             disabled={pageNum <= 1}
// //             className="bg-gray-800 text-white rounded-l-md border-r border-gray-100 py-2 px-3 hover:bg-blue-600 hover:text-white disabled:bg-gray-400 disabled:cursor-not-allowed"
// //           >
// //             <div className="flex flex-row items-center">
// //               <svg
// //                 className="w-5 mr-2"
// //                 fill="currentColor"
// //                 viewBox="0 0 20 20"
// //                 xmlns="http://www.w3.org/2000/svg"
// //               >
// //                 <path
// //                   fillRule="evenodd"
// //                   d="M7.707 14.707a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l2.293 2.293a1 1 0 010 1.414z"
// //                   clipRule="evenodd"
// //                 ></path>
// //               </svg>
// //               <p className="ml-2">Prev</p>
// //             </div>
// //           </button>
// //           <button
// //             type="button"
// //             onClick={() => goToPage(pageNum + 1)}
// //             disabled={pageNum >= numPages}
// //             className="bg-gray-800 text-white rounded-r-md py-2 px-3 border-l border-gray-200 hover:bg-blue-600 hover:text-white disabled:bg-gray-400 disabled:cursor-not-allowed"
// //           >
// //             <div className="flex flex-row items-center">
// //               <span className="mr-2">Next</span>
// //               <svg
// //                 className="w-5 ml-2"
// //                 fill="currentColor"
// //                 viewBox="0 0 20 20"
// //                 xmlns="http://www.w3.org/2000/svg"
// //               >
// //                 <path
// //                   fillRule="evenodd"
// //                   d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z"
// //                   clipRule="evenodd"
// //                 ></path>
// //               </svg>
// //             </div>
// //           </button>
// //         </div>
// //       </div>
// //       <button
// //         onClick={handleSend}
// //         style={{
// //           marginLeft: "2px",
// //           marginTop: "20px",
// //           padding: "10px 20px",
// //           backgroundColor: "#007bff",
// //           color: "white",
// //           border: "none",
// //           borderRadius: "5px",
// //           cursor: "pointer",
// //         }}
// //       >
// //         Send
// //       </button>

// //       <div style={{ marginTop: "10px" }}>
// //         <p>
// //           Coordinates: X: {position.x}px, Y: {position.y}px
// //         </p>
// //       </div>
// //     </div>
// //   );
// // };

// // export default TargetPlacement;
import React, { useState, useRef, useEffect } from "react";
import * as pdfjsLib from "pdfjs-dist";

pdfjsLib.GlobalWorkerOptions.workerSrc = `${process.env.PUBLIC_URL}/pdf.worker.min.mjs`;

const Target = ({ onFileUpload, onSealPlacement }) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [targetVisible, setTargetVisible] = useState(false);
  const [pdfUrl, setPdfUrl] = useState(null);
  const [pageNum, setPageNum] = useState(1);
  const [numPages, setNumPages] = useState(0);
  const [pdfData, setPdfData] = useState(null);
  const canvasRef = useRef(null);
  const renderTaskRef = useRef(null);

  // Function to load PDF and render it on the canvas
  const loadPdf = async (pdfData, pageNumber) => {
    if (!pdfData) {
      console.error("PDF data is missing.");
      return;
    }

    const pdf = await pdfjsLib.getDocument({
      url: URL.createObjectURL(new Blob([pdfData])),
    }).promise;

    setNumPages(pdf.numPages);

    const page = await pdf.getPage(pageNumber);
    const viewport = page.getViewport({ scale: 1.5 });
    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");

    canvas.height = viewport.height;
    canvas.width = viewport.width;

    // Cancel previous render before starting a new one
    if (renderTaskRef.current) {
      renderTaskRef.current.cancel();
    }

    try {
      const renderContext = {
        canvasContext: context,
        viewport: viewport,
      };

      renderTaskRef.current = page.render(renderContext);
      await renderTaskRef.current.promise;

      const imgData = canvas.toDataURL();
      setPdfUrl(imgData); // Only update the state if the render task completed successfully
    } catch (err) {
      if (err.name === "RenderingCancelledException") {
        console.log("Rendering was cancelled.");
        // Handle the case where the rendering was canceled, e.g., by ignoring it
      } else {
        console.error("Error during PDF rendering:", err);
      }
    }
  };

  // Function to handle PDF upload
  const handlePdfUpload = (e) => {
    if (renderTaskRef.current) {
      renderTaskRef.current.cancel();
    }

    const file = e.target.files[0];
    if (file && file.type === "application/pdf") {
      const reader = new FileReader();
      reader.onload = function (event) {
        const pdfData = new Uint8Array(event.target.result);
        setPdfData(pdfData);
        loadPdf(pdfData, pageNum);
        onFileUpload(file); // Call the parent function to handle file upload
      };
      reader.readAsArrayBuffer(file);
    } else {
      alert("Ju lutem ngarkoni nje PDF valid.");
    }
  };

  // Function to change pages
  const goToPage = (pageNumber) => {
    if (pageNumber >= 1 && pageNumber <= numPages) {
      setPageNum(pageNumber);
    }
  };

  // useEffect to load PDF when pageNum or pdfData changes
  useEffect(() => {
    if (pdfData) {
      loadPdf(pdfData, pageNum);
    }
  }, [pageNum, pdfData]);

  // Function to place a target
  const handleClick = (e) => {
    const container = e.currentTarget;
    const rect = container.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setPosition({ x, y });
    setTargetVisible(true);
    onSealPlacement({ x, y, page_num: pageNum }); // Send position to parent
  };

  return (
    <div style={{ marginLeft: "24%" }}>
      <input type="file" accept="application/pdf" onChange={handlePdfUpload} />

      <div
        onClick={handleClick}
        style={{
          width: "595px",
          height: "842px",
          backgroundImage: `url(${pdfUrl})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          border: "2px solid black",
          position: "relative",
          cursor: "crosshair",
        }}
      >
        {targetVisible && (
          <div
            style={{
              position: "absolute",
              width: "100px",
              height: "100px",
              borderRadius: "50%",
              backgroundColor: "white",
              border: "5px solid red",
              boxShadow: "0 0 10px rgba(0, 0, 0, 0.2)",
              top: `${position.y - 50}px`,
              left: `${position.x - 50}px`,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              fontSize: "16px",
              color: "red",
              fontWeight: "bold",
            }}
          >
            Vulë
          </div>
        )}
      </div>

      <canvas ref={canvasRef} style={{ display: "none" }} />

      <div className="max-w-lg p-9 container flex justify-center mx-auto">
        <p>
          Numri i faqes: {pageNum} / {numPages}
        </p>
        <div className="flex flex-row mx-auto">
          <button
            type="button"
            onClick={() => goToPage(pageNum - 1)}
            disabled={pageNum <= 1}
            className="bg-gray-800 text-white rounded-l-md border-r border-gray-100 py-2 px-3 hover:bg-blue-600 hover:text-white disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            Pas
          </button>
          <button
            type="button"
            onClick={() => goToPage(pageNum + 1)}
            disabled={pageNum >= numPages}
            className="bg-gray-800 text-white rounded-r-md py-2 px-3 border-l border-gray-200 hover:bg-blue-600 hover:text-white disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            Para
          </button>
        </div>
      </div>
    </div>
  );
};

export default Target;

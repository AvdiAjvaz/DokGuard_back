import React, { useState, useRef, useEffect } from "react";
import * as pdfjsLib from "pdfjs-dist";

pdfjsLib.GlobalWorkerOptions.workerSrc = `${process.env.PUBLIC_URL}/pdf.worker.min.mjs`;

const TargetSign = ({ onFileUpload, onSignPlacement }) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [targetVisible, setTargetVisible] = useState(false);
  const [pdfUrl, setPdfUrl] = useState(null);
  const [pageNum, setPageNum] = useState(1);
  const [numPages, setNumPages] = useState(0);
  const [pdfData, setPdfData] = useState(null);
  const canvasRef = useRef(null);
  const renderTaskRef = useRef(null);
  const fileInputRef = useRef(null);

  // Function to load PDF and render it on the canvas
  const loadPdf = async (pdfData, pageNumber) => {
    if (!pdfData) {
      console.error("PDF po mungon.");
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
  const handleButtonClick = () => {
    fileInputRef.current.click(); // aktivizon input-in e fshehur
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
      alert("Ju lutem ngarkoni nje file pdf.");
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
    onSignPlacement({ x, y, page_num: pageNum }); // Send position to parent
  };

  return (
    <div style={{ marginLeft: "15%" }}>
      {/* <input type="file" accept="application/pdf" onChange={handlePdfUpload} /> */}
      <button
        onClick={handleButtonClick}
        style={{
          backgroundColor: "#4CAF50",
          color: "white",
          padding: "10px 20px",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          fontSize: "16px",
          boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
          transition: "background-color 0.3s",
          marginLeft: "25%",
        }}
        onMouseOver={(e) => (e.target.style.backgroundColor = "#45a049")}
        onMouseOut={(e) => (e.target.style.backgroundColor = "#4CAF50")}
      >
        📄 Zgjidh një dokument PDF <i class="fa fa-upload"></i>{" "}
      </button>
      <input
        type="file"
        accept="application/pdf"
        onChange={handlePdfUpload}
        ref={fileInputRef}
        style={{ display: "none" }} // e fsheh input-in origjinal
      />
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
            Nenshkrimi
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

export default TargetSign;

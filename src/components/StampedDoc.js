import React, { useState, useEffect } from "react";

const StampedDoc = () => {
  const [stampedDocumentUrl, setStampedDocumentUrl] = useState("");

  useEffect(() => {
    // Fetch the stamped document from the server
    setStampedDocumentUrl("/path-to-stamped-doc.pdf"); // Example path
  }, []);

  const handleDownload = () => {
    // Logic to download the stamped document
    const link = document.createElement("a");
    link.href = stampedDocumentUrl;
    link.download = "stamped-document.pdf";
    link.click();
  };

  return (
    <div className="container mt-5">
      <h2>Stamped Document</h2>
      {stampedDocumentUrl && (
        <iframe
          src={stampedDocumentUrl}
          width="100%"
          height="500px"
          title="Stamped Document"
        />
      )}
      <button className="btn btn-primary mt-3" onClick={handleDownload}>
        Download Stamped Document
      </button>
    </div>
  );
};

export default StampedDoc;

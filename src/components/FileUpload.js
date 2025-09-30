import React, { useState } from "react";

const FileUpload = ({ onFileUpload }) => {
  const [file, setFile] = useState(null);

  const handleFileChange = (event) => {
    const selectedFile = event.target.files[0];
    setFile(selectedFile);
    onFileUpload(selectedFile);
  };

  return (
    <div className="file-upload">
      <h3>Upload the document you want to stamp</h3>
      <input type="file" onChange={handleFileChange} accept=".pdf" />
      {file && <p>Selected File: {file.name}</p>}
    </div>
  );
};

export default FileUpload;

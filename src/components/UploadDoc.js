import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // Zëvendëso useHistory me useNavigate

const UploadDoc = () => {
  const [file, setFile] = useState(null);
  const navigate = useNavigate(); // Përdor useNavigate në vend të useHistory

  const handleFileChange = (event) => {
    setFile(event.target.files[0]);
  };

  const handleUpload = () => {
    if (file) {
      // Mund të implementosh logjikën për ngarkimin e skedarit në server këtu
      // Për shembull, duke përdorur një API si axios për ta dërguar në Flask API
      // axios.post('/api/upload', formData);

      // Pas ngarkimit të suksesshëm, ridrejto te faqja për të treguar dokumentin
      navigate("/show"); // Përdor navigate në vend të history.push
    }
  };

  return (
    <div className="container mt-5">
      <h2>Upload Document</h2>
      <input type="file" onChange={handleFileChange} />
      <button className="btn btn-primary mt-3" onClick={handleUpload}>
        Upload
      </button>
    </div>
  );
};

export default UploadDoc;

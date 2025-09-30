import React, { useState } from "react";
import "./StampDocument.css"; // Importo stilin CSS

const StampDocument = () => {
  const [seal, setSeal] = useState(null);
  const [file, setFile] = useState(null);
  const [position, setPosition] = useState(null);

  const handleFileChange = (event) => {
    setFile(event.target.files[0]);
  };

  const handleSealSelect = (seal) => {
    setSeal(seal);
  };

  const handlePositionSelect = (pos) => {
    setPosition(pos);
  };

  return (
    <div className="stamp-container">
      <h2>Vulosni Dokumentin tuaj</h2>

      {/* Choose a seal */}
      <section className="choose-seal">
        <h4>Choose a seal</h4>
        <div className="seals">
          <img
            src="seal1.png"
            alt="Seal 1"
            onClick={() => handleSealSelect("seal1")}
          />
          <img
            src="seal2.png"
            alt="Seal 2"
            onClick={() => handleSealSelect("seal2")}
          />
          <img
            src="seal3.png"
            alt="Seal 3"
            onClick={() => handleSealSelect("seal3")}
          />
        </div>
        <button className="import-seal-btn">Import a new seal</button>
      </section>

      {/* Upload document */}
      <section className="upload-document">
        <h4>Upload the document you want to stamp</h4>
        <div className="upload-box">
          <input type="file" onChange={handleFileChange} />
          <button className="select-file-btn">Select a file</button>
        </div>
      </section>

      {/* Choose seal position */}
      <section className="choose-position">
        <h4>Where would you like to place your seal?</h4>
        <div className="positions">
          <img
            src="position1.png"
            alt="Position 1"
            onClick={() => handlePositionSelect("position1")}
          />
          <img
            src="position2.png"
            alt="Position 2"
            onClick={() => handlePositionSelect("position2")}
          />
          <img
            src="position3.png"
            alt="Position 3"
            onClick={() => handlePositionSelect("position3")}
          />
        </div>
      </section>

      {/* Stamp button */}
      <div className="stamp-btn-container">
        <button className="stamp-btn">Stamp</button>
      </div>
    </div>
  );
};

export default StampDocument;

import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // Zëvendëso useHistory me useNavigate

const SetStamp = () => {
  const [stampPosition, setStampPosition] = useState({ x: 0, y: 0 });
  const navigate = useNavigate(); // Përdor useNavigate në vend të useHistory

  const handleDocumentClick = (e) => {
    const x = e.clientX;
    const y = e.clientY;
    setStampPosition({ x, y });
  };

  const handleNext = () => {
    // Ruaj pozicionin e vulës dhe navigo në rrugën për njohjen e fytyrës
    navigate("/face-recognition", { state: { stampPosition } }); // Përdor navigate dhe kalon state
  };

  return (
    <div className="container mt-5">
      <h2>Click on the document to set the stamp position</h2>
      <div
        onClick={handleDocumentClick}
        style={{
          border: "1px solid black",
          height: "500px",
          position: "relative",
        }}
      >
        {/* Indikatori vizual për vulën */}
        <div
          style={{
            position: "absolute",
            left: stampPosition.x,
            top: stampPosition.y,
            width: "50px",
            height: "50px",
            backgroundColor: "red",
            borderRadius: "50%",
          }}
        ></div>
      </div>
      <button className="btn btn-primary mt-3" onClick={handleNext}>
        Proceed to Face Recognition
      </button>
    </div>
  );
};

export default SetStamp;

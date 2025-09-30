import React, { useEffect } from "react";
import { useLocation, useHistory } from "react-router-dom";
import axios from "axios";

const FaceRecognition = () => {
  const location = useLocation();
  const history = useHistory();

  useEffect(() => {
    const stampPosition = location.state.stampPosition;

    const callFlaskAPI = async () => {
      try {
        const response = await axios.post(
          "http://localhost:5000/face-recognition",
          {
            stampPosition,
          }
        );
        console.log("Stamp applied successfully:", response.data);

        // Redirect to show the stamped document
        history.push("/stamped-doc");
      } catch (error) {
        console.error("Error during face recognition and stamping:", error);
      }
    };

    callFlaskAPI();
  }, [location, history]);

  return (
    <div className="container mt-5">
      <h2>Processing Face Recognition and Stamping...</h2>
    </div>
  );
};

export default FaceRecognition;

import React, { useState } from "react";
import Menu from "./HeaderMenu";
import Loading from "./animation/loading";

const ImageToTextConverter = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [extractedText, setExtractedText] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleFileChange = (event) => {
    setSelectedFile(event.target.files[0]);
    setExtractedText(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!selectedFile) {
      alert("Ju lutem ngarkoni një fotografi.");
      return;
    }

    const formData = new FormData();
    formData.append("file", selectedFile);

    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/uploadPhoto", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Dështoi nxjerrja e tekstit nga fotografia.");
      }

      const data = await response.json();
      setExtractedText(data.text.join("\n"));
      setError(null);
    } catch (err) {
      setError(err.message);
      setExtractedText(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="relative flex min-h-screen flex-col bg-white overflow-x-hidden"
      style={{ fontFamily: 'Manrope, "Noto Sans", sans-serif' }}
    >
      <div className="layout-container flex h-full grow flex-col">
        <Menu />
        <div style={styles.container}>
          <h2 style={styles.title}>Konverto fotografinë në tekst</h2>
          <p style={styles.subtitle}>
            Ngarkoni një fotografi dhe ne do të nxjerrim tekstin për ju.
          </p>

          <div style={styles.imageUploadSection}>
            <div style={styles.imageUploadBox}>
              <img
                src={
                  selectedFile
                    ? URL.createObjectURL(selectedFile)
                    : "/path/to/default/image.png"
                }
                alt="Paraqitja"
                style={styles.imagePreview}
              />
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                style={styles.uploadInput}
              />
            </div>

            <button onClick={handleSubmit} style={styles.convertButton}>
              Konverto në tekst
            </button>
          </div>

          {loading && (
            <p style={styles.loadingText}>
              Ju lutem prisni derisa të përfundojë procesimi...
              <Loading />
            </p>
          )}

          {extractedText && (
            <div style={styles.resultBox}>
              <h3>Teksti i nxjerrë nga fotografia:</h3>
              <p>{extractedText}</p>
            </div>
          )}

          {error && <p style={styles.errorText}>Gabim: {error}</p>}
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: "500px",
    margin: "0 auto",
    padding: "20px",
    fontFamily: "Arial, sans-serif",
    textAlign: "center",
  },
  title: {
    fontSize: "24px",
    fontWeight: "bold",
    marginBottom: "10px",
  },
  subtitle: {
    fontSize: "16px",
    color: "#555",
    marginBottom: "20px",
  },
  imageUploadSection: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "10px",
  },
  imageUploadBox: {
    width: "100%",
    height: "200px",
    border: "2px dashed #ccc",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: "20px",
    position: "relative",
    overflow: "hidden",
  },
  imagePreview: {
    maxWidth: "100%",
    maxHeight: "100%",
  },
  uploadInput: {
    position: "absolute",
    width: "100%",
    height: "100%",
    top: "0",
    left: "0",
    opacity: "0",
    cursor: "pointer",
  },
  convertButton: {
    padding: "10px 20px",
    fontSize: "16px",
    backgroundColor: "#007bff",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  resultBox: {
    marginTop: "20px",
    textAlign: "left",
    backgroundColor: "#f9f9f9",
    padding: "10px",
    border: "1px solid #ddd",
  },
  errorText: {
    color: "red",
    marginTop: "10px",
  },
  loadingText: {
    color: "#007bff",
    fontSize: "16px",
    marginTop: "10px",
  },
};

export default ImageToTextConverter;

import React, { useState } from "react";
import Menu from "./HeaderMenu";
import Loading from "./animation/loading";

const ConvertDoc = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [convertTo, setConvertTo] = useState("");
  const [downloadUrl, setDownloadUrl] = useState("");
  const [loading, setLoading] = useState(false); // Loading state

  const handleFileChange = (event) => {
    setSelectedFile(event.target.files[0]);
    setDownloadUrl(""); // Clear any existing download URL
  };

  const handleConvertChange = (event) => {
    setConvertTo(event.target.value);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!selectedFile || !convertTo) {
      alert("Please upload a file and choose a format to convert.");
      return;
    }

    const formData = new FormData();
    formData.append("file", selectedFile);
    formData.append("format", convertTo);

    setLoading(true); // Start loading

    try {
      const response = await fetch("http://localhost:5000/upload-pdf", {
        method: "POST",
        body: formData,
      });

      if (response.ok) {
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        setDownloadUrl(url); // Set the download URL after successful conversion
      } else {
        console.error("Failed to convert document");
      }
    } catch (error) {
      console.error("Error uploading file: ", error);
    } finally {
      setLoading(false); // Stop loading regardless of success or error
    }
  };

  return (
    <div
      className="relative flex min-h-screen flex-col bg-white overflow-x-hidden"
      style={{ fontFamily: 'Manrope, "Noto Sans", sans-serif' }}
    >
      <div className="layout-container flex h-full grow flex-col">
        <Menu />
        <br />
        <br />
        <br />
        <br />
        <div style={styles.container}>
          <h2 style={styles.title}>Konverto Dokumentin Tuaj</h2>

          {/* File Upload */}
          <div style={styles.fileUpload}>
            <input
              type="file"
              onChange={handleFileChange}
              accept=".pdf"
              style={styles.inputFile}
            />
          </div>

          {/* Conversion Options */}
          <div style={styles.conversionOptions}>
            <label style={styles.label}>
              Konverto ne:
              <select
                value={convertTo}
                onChange={handleConvertChange}
                style={styles.select}
              >
                <option value="">Zgjedh formatin</option>
                <option value="word">Word (.docx)</option>
                <option value="excel">Excel (.xlsx)</option>
                <option value="ppt">PowerPoint (.pptx)</option>
              </select>
            </label>
          </div>

          {/* Submit Button */}
          <div style={styles.submitButton}>
            <button onClick={handleSubmit} style={styles.button}>
              Konverto
            </button>
          </div>

          {/* Loading Message */}
          {loading && (
            <div style={styles.loadingMessage}>
              <p>
                Ju lutem prisni deri te konvertohet..{" "}
                <i className="fas fa-spinner fa-spin"></i>{" "}
                {/* Ikona e loading */}
              </p>
              <Loading />
            </div>
          )}

          {/* Download Button */}
          {downloadUrl && (
            <div style={styles.submitButton}>
              <a
                href={downloadUrl}
                download={`${selectedFile.name.split(".")[0]}_${convertTo}`}
              >
                <button style={styles.button}>
                  Shkarko skedarin e konvertuar{" "}
                  <i className="fas fa-download"></i> {/* Ikona e download */}
                </button>
              </a>
            </div>
          )}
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
    borderRadius: "10px",
    boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
    backgroundColor: "#f9f9f9",
    textAlign: "center",
  },
  title: {
    fontSize: "24px",
    fontWeight: "bold",
    marginBottom: "20px",
    color: "#333",
  },
  fileUpload: {
    marginBottom: "20px",
  },
  inputFile: {
    padding: "10px",
    fontSize: "16px",
    cursor: "pointer",
  },
  conversionOptions: {
    marginBottom: "20px",
  },
  label: {
    fontSize: "16px",
    marginRight: "10px",
    color: "#333",
  },
  select: {
    padding: "10px",
    fontSize: "16px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },
  submitButton: {
    marginTop: "20px",
  },
  button: {
    padding: "10px 20px",
    fontSize: "16px",
    backgroundColor: "#007bff",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  loadingMessage: {
    marginTop: "20px",
    fontSize: "16px",
    color: "#333",
  },
};

export default ConvertDoc;

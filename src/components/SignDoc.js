import React, { useState, useRef } from "react";
import SignSelection from "./SignSelection";
import Menu from "./HeaderMenu";
import TrgS from "./TargetSign";
import axios from "axios";

const DocumentSigning = () => {
  // State for document signing
  const [selectedSign, setSelectedSign] = useState(null);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [SignPosition, setSignPosition] = useState(null);
  const [downloadLink, setDownloadLink] = useState("");

  // State for background removal
  const [uploadedImage, setUploadedImage] = useState(null);
  const [processedImage, setProcessedImage] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const fileInputRef = useRef(null);

  // Background removal functions
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setUploadedImage(event.target.result);
        setProcessedImage(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeBackground = async () => {
    if (!uploadedImage) {
      alert("Ju lutem ngarkoni një foto fillimisht");
      return;
    }
    setIsProcessing(true);
    try {
      const blob = await fetch(uploadedImage).then((r) => r.blob());
      const formData = new FormData();
      formData.append("image_file", blob, "image.png");

      const response = await axios.post(
        "https://api.remove.bg/v1.0/removebg",
        formData,
        {
          responseType: "blob",
          headers: {
            "X-Api-Key": "r5TyNMY335SK6RzX2TbPKCDR",
          },
        }
      );

      const reader = new FileReader();
      reader.onload = (event) => setProcessedImage(event.target.result);
      reader.readAsDataURL(response.data);
    } catch (error) {
      console.error("Gabim gjatë heqjes së background-it:", error);
      alert("Heqja e background-it dështoi. Ju lutem provoni përsëri.");
    } finally {
      setIsProcessing(false);
    }
  };

  const downloadImage = () => {
    if (!processedImage) return;
    const link = document.createElement("a");
    link.href = processedImage;
    link.download = "pa-background.png";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Document signing functions - ORIGINAL VERSION
  const handleSignSelect = (Sign) => {
    setSelectedSign(Sign);
    console.log("Nënshkrimi i zgjedhur:", Sign);
  };

  const handleFileUpload = (file) => {
    setUploadedFile(file);
    console.log("Dokumenti i ngarkuar:", file);
  };

  const handleSignPlacement = (position) => {
    setSignPosition(position);
    console.log("Nënshkrimi vendosur në:", position);
  };

  const base64ToFile = (base64String, filename) => {
    const arr = base64String.split(",");
    const mime = arr[0].match(/:(.*?);/)[1];
    const bstr = atob(arr[1]);
    let n = bstr.length;
    const u8arr = new Uint8Array(n);
    while (n--) {
      u8arr[n] = bstr.charCodeAt(n);
    }
    return new File([u8arr], filename, { type: mime });
  };

  const applysign = async () => {
    if (!selectedSign || !uploadedFile || !SignPosition) {
      alert(
        "Ju lutem zgjidhni një nënshkrim, ngarkoni një dokument dhe vendosni nënshkrimin."
      );
      return;
    }

    const base64String = `data:image/png;base64,${selectedSign.image.trim()}`;
    const signFile = base64ToFile(base64String, selectedSign.name);

    const formData = new FormData();
    formData.append("sign", signFile);
    formData.append("file", uploadedFile);
    formData.append("x", Math.round(SignPosition.x) - 38);
    formData.append("y", Math.round(SignPosition.y) - 37);
    formData.append("page_num", SignPosition.page_num - 1);

    try {
      const response = await axios.post(
        "http://127.0.0.1:5000/apply-sign",
        formData,
        {
          responseType: "blob",
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      const blob = new Blob([response.data], { type: "application/pdf" });
      const downloadUrl = URL.createObjectURL(blob);
      setDownloadLink(downloadUrl);

      const link = document.createElement("a");
      link.href = downloadUrl;
      link.download = "dokumenti_i_nenshkruar.pdf";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error("Gabim gjatë aplikimit të nënshkrimit:", error);
    }
  };

  return (
    <div className="document-sealing">
      <Menu />

      {/* Background Remover Section - NEW VERSION */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8 max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          Heqja e Background-it nga Fotografia
        </h2>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Upload Section */}
          <div className="flex-1">
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors">
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleImageUpload}
                accept="image/*"
                className="hidden"
              />
              <button
                onClick={() => fileInputRef.current.click()}
                className="bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded-lg transition-colors"
              >
                Zgjidhni Fotografinë
              </button>
              <p className="mt-2 text-gray-500">
                ose drag & drop fotografi këtu
              </p>
            </div>

            {uploadedImage && (
              <div className="mt-6">
                <h3 className="text-lg font-semibold mb-2">
                  Fotografia Origjinale
                </h3>
                <img
                  src={uploadedImage}
                  alt="Uploaded preview"
                  className="max-w-full h-auto rounded-lg shadow-sm border"
                />
              </div>
            )}
          </div>

          {/* Result Section */}
          <div className="flex-1">
            {processedImage ? (
              <>
                <h3 className="text-lg font-semibold mb-2">Rezultati</h3>
                <img
                  src={processedImage}
                  alt="Background removed"
                  className="max-w-full h-auto rounded-lg shadow-sm border"
                />
                <div className="mt-4 flex gap-3">
                  <button
                    onClick={downloadImage}
                    className="bg-green-500 hover:bg-green-600 text-white font-medium py-2 px-4 rounded-lg transition-colors flex-1"
                  >
                    Shkarko Rezultatin{" "}
                    <i class="fa fa-download" aria-hidden="true"></i>
                  </button>
                </div>
              </>
            ) : (
              <div className="bg-gray-50 rounded-lg p-8 text-center h-full flex items-center justify-center">
                {uploadedImage ? (
                  <button
                    onClick={removeBackground}
                    disabled={isProcessing}
                    className={`py-3 px-6 rounded-lg font-medium ${
                      isProcessing
                        ? "bg-gray-400"
                        : "bg-blue-500 hover:bg-blue-600"
                    } text-white transition-colors`}
                  >
                    {isProcessing ? "Duke përpunuar..." : "Hiq Background-in"}
                  </button>
                ) : (
                  <p className="text-gray-500">
                    Fotografia e përpunuar do të shfaqet këtu
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Document Signing Section - ORIGINAL VERSION */}
      <div className="document-signing-section bg-white rounded-lg shadow-md p-6 max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          Nënshkrimi i Dokumentit
        </h2>

        <SignSelection onSelectSign={handleSignSelect} />
        <TrgS
          onFileUpload={handleFileUpload}
          onSignPlacement={handleSignPlacement}
        />

        <div className="flex justify-center items-center space-x-4 mt-6">
          <button
            type="button"
            onClick={applysign}
            className="bg-gray-800 text-white rounded-md py-2 px-6 hover:bg-blue-600 hover:text-white disabled:bg-gray-400 disabled:cursor-not-allowed"
            disabled={!selectedSign || !uploadedFile || !SignPosition}
          >
            Nënshkruaj Dokumentin
          </button>

          {downloadLink && (
            <a
              href={downloadLink}
              download="dokumenti_i_nenshkruar.pdf"
              className="bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded-md transition-colors"
            >
              Shkarko Dokumentin
              <i class="fa fa-download" aria-hidden="true"></i>
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default DocumentSigning;

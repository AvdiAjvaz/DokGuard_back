// import React from "react";

// const Modal = ({ isOpen, onClose, children }) => {
//   if (!isOpen) return null;

//   const modalOverlayStyle = {
//     position: "fixed",
//     top: 0,
//     left: 0,
//     right: 0,
//     bottom: 0,
//     backgroundColor: "rgba(0, 0, 0, 0.5)", // Ngjyrë e errët për sfond
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "center",
//     zIndex: 1000,
//   };

//   const modalContentStyle = {
//     backgroundColor: "#fff",
//     padding: "20px",
//     borderRadius: "8px",
//     boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)",
//     width: "90%", // Zgjeruar gjerësinë
//     maxWidth: "800px", // Gjerësia maksimale e modalit
//     position: "relative", // Pozita relative për butonin e mbylljes
//   };

//   const closeButtonStyle = {
//     position: "absolute",
//     top: "10px",
//     right: "10px",
//     background: "transparent",
//     border: "none",
//     fontSize: "1.5rem",
//     cursor: "pointer",
//     color: "#333", // Ngjyrë për butonin e mbylljes
//   };

//   return (
//     <div style={modalOverlayStyle} onClick={onClose}>
//       <div style={modalContentStyle} onClick={(e) => e.stopPropagation()}>
//         <button onClick={onClose} style={closeButtonStyle} aria-label="Close">
//           &times; {/* Ikona 'X' */}
//         </button>
//         {children}
//       </div>
//     </div>
//   );
// };

// export default Modal;
const Modal = ({ isOpen, onClose, children }) => {
  if (!isOpen) return null;

  const modalOverlayStyle = {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.5)", // Dark background overlay
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
  };

  const modalContentStyle = {
    backgroundColor: "#fff",
    padding: "20px",
    borderRadius: "16px", // Smoother, more rounded corners
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.3)", // Slightly deeper shadow
    width: "80%", // Reduced width
    maxWidth: "700px", // Smaller max width for the modal
    maxHeight: "97vh", // Height limited to 80% of viewport
    overflowY: "auto", // Allows scrolling if content overflows
    position: "relative", // Required for close button positioning
  };

  const closeButtonStyle = {
    position: "absolute",
    top: "10px",
    right: "10px",
    background: "transparent",
    border: "none",
    fontSize: "1.5rem",
    cursor: "pointer",
    color: "#333", // Close button color
  };

  return (
    <div style={modalOverlayStyle} onClick={onClose}>
      <div style={modalContentStyle} onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} style={closeButtonStyle} aria-label="Close">
          &times; {/* 'X' icon */}
        </button>
        {children}
      </div>
    </div>
  );
};

export default Modal;

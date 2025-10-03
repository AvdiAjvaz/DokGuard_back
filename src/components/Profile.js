import React, { useState, useEffect, useRef } from "react";
import {
  MDBCol,
  MDBContainer,
  MDBRow,
  MDBCard,
  MDBCardText,
  MDBCardBody,
  MDBCardImage,
  MDBBtn,
  MDBTypography,
  MDBInput,
  MDBIcon,
} from "mdb-react-ui-kit";
import axios from "axios";
import cookies from "js-cookie";

export default function ProfilePage() {
  const userId = cookies.get("user_id");
  const [user, setUser] = useState({
    Emri: "",
    Mbiemri: "",
    NrPersonal: "",
    Email: "",
    NrTel: "",
    Vendbanimi: "",
    profilePicture: "",
  });

  const [editFields, setEditFields] = useState({
    Emri: false,
    Mbiemri: false,
    NrPersonal: false,
    Email: false,
    NrTel: false,
    Vendbanimi: false,
  });

  // Face registration state
  const [isRecording, setIsRecording] = useState(false);
  const [registrationStatus, setRegistrationStatus] = useState(null);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);
  const fileInputRef = useRef(null);

  // Custom alert component
  const Alert = ({ type, message, onDismiss }) => {
    const alertClasses = {
      success: "alert-success",
      danger: "alert-danger",
      info: "alert-info",
      warning: "alert-warning",
    };

    return (
      <div
        className={`alert ${
          alertClasses[type] || "alert-primary"
        } alert-dismissible fade show`}
        role="alert"
        style={{ animation: "fadeIn 0.5s" }}
      >
        {message}
        <button
          type="button"
          className="btn-close"
          onClick={onDismiss}
          aria-label="Close"
        ></button>
      </div>
    );
  };

  // Fetch user data
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await axios.get(
          `http://127.0.0.1:5000/user/${userId}`
        );
        setUser(response.data);
      } catch (error) {
        console.error("Error fetching user data:", error);
        showAlert("danger", "Gabim gjatë marrjes së të dhënave");
      }
    };

    fetchUserData();

    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
    };
  }, [userId]);

  const showAlert = (type, message) => {
    setRegistrationStatus({ type, message });
    setTimeout(() => setRegistrationStatus(null), 5000);
  };

  const startCamera = async () => {
    try {
      if (!videoRef.current) {
        throw new Error("Video element not available");
      }

      const constraints = {
        video: {
          width: { ideal: 1280 },
          height: { ideal: 720 },
          facingMode: "user",
        },
        audio: false,
      };

      const stream = await navigator.mediaDevices.getUserMedia(constraints);

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        streamRef.current = stream;
        setIsRecording(true);
        setRegistrationStatus(null);
      } else {
        stream.getTracks().forEach((track) => track.stop());
        throw new Error("Video element disappeared");
      }
    } catch (error) {
      console.error("Camera error:", error);
      showAlert("danger", "Gabim gjatë hapjes së kamerës");
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setIsRecording(false);

    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  };

  const captureAndRegister = async () => {
    // Check if camera is ready
    if (!isRecording || !videoRef.current || !canvasRef.current) {
      showAlert("danger", "Kamera nuk është aktivizuar ose nuk është gati");
      return;
    }

    try {
      // Show loading state
      showAlert("info", "Po regjistrohet fytyra...");

      // Capture frame from video stream
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

      // Convert to JPEG with 80% quality to reduce size
      const imageData = canvas.toDataURL("image/jpeg", 0.8);

      // Make API request to register face
      const response = await axios.post(
        "http://127.0.0.1:5000/api/registerFace",
        {
          image: imageData,
          ID_Perdoruesi: userId,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
          timeout: 20000, // 20 second timeout
        }
      );

      // Handle response
      if (response.data.success) {
        showAlert("success", "Fytyra u regjistrua me sukses!");

        // Refresh user data to get updated level
        try {
          const userResponse = await axios.get(
            `http://127.0.0.1:5000/user/${userId}`
          );
          setUser(userResponse.data);
        } catch (fetchError) {
          console.error("Error fetching updated user data:", fetchError);
          showAlert(
            "warning",
            "Fytyra u regjistrua, por të dhënat nuk u rifreskuan"
          );
        }
      } else {
        // Handle server-side validation errors
        throw new Error(
          response.data.message ||
            "Regjistrimi dështoi për shkak të një gabimi në server"
        );
      }
    } catch (error) {
      console.error("Registration error:", error);

      // Determine the specific error message
      let errorMessage = "Gabim gjatë regjistrimit të fytyrës";
      if (error.response) {
        // Server responded with error status
        errorMessage = error.response.data.message || errorMessage;
      } else if (error.request) {
        // Request was made but no response
        errorMessage =
          "Nuk u mor përgjigje nga serveri. Ju lutemi provoni përsëri.";
      } else if (error.message.includes("timeout")) {
        errorMessage = "Koha e pritjes skadoi. Ju lutemi provoni përsëri.";
      }

      showAlert("danger", errorMessage);
    } finally {
      // Always stop camera after attempt
      stopCamera();

      // Reset any loading states if needed
      setIsRecording(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type.match("image.*")) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setUser((prev) => ({
          ...prev,
          profilePicture: event.target.result.split(",")[1],
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const toggleEditField = (field) => {
    setEditFields((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  const handleSave = async () => {
    if (!user.Emri || !user.Email) {
      showAlert("danger", "Emri dhe Email janë të detyrueshme");
      return;
    }

    try {
      const formData = new FormData();
      Object.entries(user).forEach(([key, value]) => {
        if (key !== "profilePicture" && value) {
          formData.append(key, value);
        }
      });

      const file = fileInputRef.current?.files[0];
      if (file) formData.append("profile_image", file);

      const response = await axios.put(
        `http://127.0.0.1:5000/user/${userId}`,
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      setUser((prev) => ({
        ...prev,
        ...response.data,
        profilePicture: response.data.profilePicture || prev.profilePicture,
      }));

      setEditFields({
        Emri: false,
        Mbiemri: false,
        NrPersonal: false,
        Email: false,
        NrTel: false,
        Vendbanimi: false,
      });

      showAlert("success", "Të dhënat u ruajtën me sukses");
    } catch (error) {
      console.error("Save error:", error);
      showAlert("danger", "Gabim gjatë ruajtjes së të dhënave");
    }
  };

  const defaultProfilePicture =
    "https://mdbcdn.b-cdn.net/img/Photos/new-templates/bootstrap-profiles/avatar-1.webp";
  const profilePictureSrc = user.profilePicture
    ? `data:image/jpeg;base64,${user.profilePicture}`
    : defaultProfilePicture;

  return (
    <MDBContainer className="py-5" style={{ maxWidth: "1000px", width: "100%", paddingLeft: "0", paddingRight: "0" }}>
      <MDBRow className="justify-content-center" style={{ width: "100%", margin: "0" }}>
        <MDBCol lg="12">
          <MDBCard
            className="shadow"
            style={{
              width: "100%",
              maxWidth: "100%",
              minHeight: "700px",
              margin: "0 auto",
              borderRadius: "18px",
              boxShadow: "0 8px 32px rgba(0,0,0,0.12)",
              background: "#fff",
              padding: "0",
            }}
          >
            <div
              className="rounded-top bg-primary bg-gradient"
              style={{ height: "170px" }}
            >
              <div className="d-flex align-items-end h-100 p-3">
                <MDBCardImage
                  src={profilePictureSrc}
                  alt="Profile"
                  className="img-thumbnail rounded-circle shadow"
                  style={{
                    width: "120px",
                    height: "120px",
                    objectFit: "cover",
                    border: "4px solid #0d6efd",
                    boxShadow: "0 4px 16px rgba(0,0,0,0.15)",
                  }}
                />
                <input
                  type="file"
                  ref={fileInputRef}
                  style={{ display: "none" }}
                  onChange={handleFileChange}
                  accept="image/*"
                />
                <MDBBtn
                  floating
                  color="light"
                  className="ms-n3 mt-5"
                  onClick={() => fileInputRef.current.click()}
                  style={{
                    boxShadow: "0 2px 8px rgba(0,0,0,0.12)",
                    border: "2px solid #0d6efd",
                  }}
                >
                  <MDBIcon fas icon="camera" />
                </MDBBtn>
                <div className="ms-3 text-white">
                  <MDBTypography tag="h4">
                    {user.Emri} {user.Mbiemri}
                  </MDBTypography>
                  <MDBCardText>{user.Vendbanimi}</MDBCardText>
                </div>
              </div>
            </div>

            <MDBCardBody className="p-4">
              {registrationStatus && (
                <Alert
                  type={registrationStatus.type}
                  message={registrationStatus.message}
                  onDismiss={() => setRegistrationStatus(null)}
                />
              )}
              {registrationStatus?.type === "info" && (
                <div className="text-center my-3">
                  <div className="spinner-border text-primary" role="status"></div>
                  <span className="ms-2">{registrationStatus.message}</span>
                </div>
              )}

              {/* Butoni Ruaj Ndryshimet lart, pas të dhënave personale */}
              <div className="card-section mb-4">
                <h5 className="mb-4 fw-bold">Të dhënat personale</h5>
                <div className="profile-grid profile-grid-single">
                  {/* Emri & Mbiemri inline */}
                  <div className="profile-item" style={{ flexDirection: "row", gap: "24px" }}>
                    <MDBIcon fas icon="user" size="2x" className="text-secondary mb-2" />
                    <div style={{ flex: 1 }}>
                      <span className="profile-label">Emri & Mbiemri</span>
                      <div style={{ display: "flex", gap: "12px" }}>
                        {editFields.Emri ? (
                          <MDBInput
                            label="Emri"
                            name="Emri"
                            value={user.Emri || ""}
                            onChange={handleChange}
                            className="mb-0"
                            size="sm"
                            style={{ maxWidth: 120 }}
                          />
                        ) : (
                          <span className="profile-value">{user.Emri || <span className="text-muted">Pa emër</span>}</span>
                        )}
                        {editFields.Mbiemri ? (
                          <MDBInput
                            label="Mbiemri"
                            name="Mbiemri"
                            value={user.Mbiemri || ""}
                            onChange={handleChange}
                            className="mb-0"
                            size="sm"
                            style={{ maxWidth: 120 }}
                          />
                        ) : (
                          <span className="profile-value">{user.Mbiemri || <span className="text-muted">Pa mbiemër</span>}</span>
                        )}
                      </div>
                    </div>
                    <MDBIcon
                      fas
                      icon={editFields.Emri || editFields.Mbiemri ? "times" : "pen"}
                      className="ms-2 text-primary icon-edit"
                      style={{ cursor: "pointer" }}
                      onClick={() => {
                        toggleEditField("Emri");
                        toggleEditField("Mbiemri");
                      }}
                      aria-label={editFields.Emri || editFields.Mbiemri ? "Anulo" : "Ndrysho"}
                    />
                  </div>
                  {/* Nr Personal */}
                  <div className="profile-item">
                    <MDBIcon fas icon="id-card" size="2x" className="text-secondary mb-2" />
                    <div>
                      <span className="profile-label">Nr Personal</span>
                      {editFields.NrPersonal ? (
                        <MDBInput
                          label="Nr Personal"
                          name="NrPersonal"
                          value={user.NrPersonal || ""}
                          onChange={handleChange}
                          className="mb-0"
                          size="sm"
                        />
                      ) : (
                        <span className="profile-value">{user.NrPersonal || <span className="text-muted">Pa nr. personal</span>}</span>
                      )}
                    </div>
                    <MDBIcon
                      fas
                      icon={editFields.NrPersonal ? "times" : "pen"}
                      className="ms-2 text-primary icon-edit"
                      style={{ cursor: "pointer" }}
                      onClick={() => toggleEditField("NrPersonal")}
                      aria-label={editFields.NrPersonal ? "Anulo" : "Ndrysho"}
                    />
                  </div>
                  {/* Email & Nr Tel inline */}
                  <div className="profile-item" style={{ flexDirection: "row", gap: "24px" }}>
                    <MDBIcon fas icon="envelope" size="2x" className="text-secondary mb-2" />
                    <div style={{ flex: 1 }}>
                      <span className="profile-label">Email & Nr Tel</span>
                      <div style={{ display: "flex", gap: "12px" }}>
                        {editFields.Email ? (
                          <MDBInput
                            label="Email"
                            name="Email"
                            value={user.Email || ""}
                            onChange={handleChange}
                            className="mb-0"
                            size="sm"
                            style={{ maxWidth: 180 }}
                          />
                        ) : (
                          <span className="profile-value">{user.Email || <span className="text-muted">Pa email</span>}</span>
                        )}
                        {editFields.NrTel ? (
                          <MDBInput
                            label="Nr Tel"
                            name="NrTel"
                            value={user.NrTel || ""}
                            onChange={handleChange}
                            className="mb-0"
                            size="sm"
                            style={{ maxWidth: 100 }}
                          />
                        ) : (
                          <span className="profile-value">{user.NrTel || <span className="text-muted">Pa nr. telefoni</span>}</span>
                        )}
                      </div>
                    </div>
                    <MDBIcon
                      fas
                      icon={editFields.Email || editFields.NrTel ? "times" : "pen"}
                      className="ms-2 text-primary icon-edit"
                      style={{ cursor: "pointer" }}
                      onClick={() => {
                        toggleEditField("Email");
                        toggleEditField("NrTel");
                      }}
                      aria-label={editFields.Email || editFields.NrTel ? "Anulo" : "Ndrysho"}
                    />
                  </div>
                  {/* Vendbanimi */}
                  <div className="profile-item">
                    <MDBIcon fas icon="map-marker-alt" size="2x" className="text-secondary mb-2" />
                    <div>
                      <span className="profile-label">Vendbanimi</span>
                      {editFields.Vendbanimi ? (
                        <MDBInput
                          label="Vendbanimi"
                          name="Vendbanimi"
                          value={user.Vendbanimi || ""}
                          onChange={handleChange}
                          className="mb-0"
                          size="sm"
                        />
                      ) : (
                        <span className="profile-value">{user.Vendbanimi || <span className="text-muted">Pa vendbanim</span>}</span>
                      )}
                    </div>
                    <MDBIcon
                      fas
                      icon={editFields.Vendbanimi ? "times" : "pen"}
                      className="ms-2 text-primary icon-edit"
                      style={{ cursor: "pointer" }}
                      onClick={() => toggleEditField("Vendbanimi")}
                      aria-label={editFields.Vendbanimi ? "Anulo" : "Ndrysho"}
                    />
                  </div>
                </div>
                <div className="text-end mt-4">
                  <MDBBtn
                    color="primary"
                    onClick={handleSave}
                    className="px-4"
                    style={{ transition: "none" }} // Heq efektin e zmadhojes
                  >
                    <MDBIcon fas icon="save" className="me-2" />
                    Ruaj Ndryshimet
                  </MDBBtn>
                </div>
              </div>

              {/* Regjistrimi i fytyrës */}
              <div className="card-section mb-4">
                <h5 className="mb-3">Regjistrimi i fytyrës</h5>
                <div
                  className="border rounded overflow-hidden mb-3"
                  style={{ height: "300px" }}
                >
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    muted
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: isRecording ? "block" : "none",
                      backgroundColor: "#000",
                    }}
                  />
                  {!isRecording && (
                    <div className="h-100 d-flex flex-column justify-content-center align-items-center text-muted">
                      <MDBIcon icon="camera" size="4x" className="mb-3" />
                      <p>Kamera nuk është aktivizuar</p>
                    </div>
                  )}
                  <canvas ref={canvasRef} style={{ display: "none" }} />
                </div>

                <div className="d-flex justify-content-center gap-2">
                  {!isRecording ? (
                    <MDBBtn
                      color="primary"
                      onClick={startCamera}
                      className="rounded-pill"
                    >
                      <MDBIcon fas icon="video" className="me-2" />
                      Hap Kamerën
                    </MDBBtn>
                  ) : (
                    <>
                      <MDBBtn
                        color="success"
                        onClick={captureAndRegister}
                        className="rounded-pill"
                      >
                        <MDBIcon fas icon="user-plus" className="me-2" />
                        Regjistro Fytyrën
                      </MDBBtn>
                      <MDBBtn
                        color="danger"
                        onClick={stopCamera}
                        className="rounded-pill"
                      >
                        <MDBIcon fas icon="stop" className="me-2" />
                        Ndalo
                      </MDBBtn>
                    </>
                  )}
                </div>

                <div className="mt-3 small text-muted">
                  <p className="mb-1">
                    <MDBIcon fas icon="info-circle" className="me-1" />{" "}
                    Udhëzime:
                  </p>
                  <ul className="ps-3">
                    <li>Vendosu në dritë të mirë</li>
                    <li>Mbaj fytyrën drejt kamerës</li>
                    <li>Mos përdor syze të errëta</li>
                    <li>Mbaj një shprehje fytyre normale</li>
                  </ul>
                </div>
              </div>
            </MDBCardBody>
          </MDBCard>
        </MDBCol>
      </MDBRow>
      <style>
        {`
        .card-section {
          background: #f8f9fa;
          border-radius: 16px;
          box-shadow: 0 2px 12px rgba(0,0,0,0.07);
          padding: 40px 32px;
          margin-bottom: 32px;
        }
        .profile-grid.profile-grid-single {
          display: grid;
          grid-template-columns: 1fr;
          gap: 24px;
          margin-top: 16px;
        }
        .profile-item {
          background: #fff;
          border-radius: 10px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.06);
          padding: 18px 16px;
          display: flex;
          align-items: center;
          gap: 14px;
          min-height: 90px;
          position: relative;
        }
        .profile-label {
          display: block;
          font-size: 15px;
          color: #6c757d;
          font-weight: 500;
          margin-bottom: 2px;
        }
        .profile-value {
          font-size: 17px;
          color: #222;
          font-weight: 600;
          display: block;
        }
        .icon-edit {
          position: absolute;
          top: 18px;
          right: 18px;
        }
        .icon-edit:hover {
          color: #0d6efd !important;
          transform: scale(1.2);
          transition: all 0.2s;
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .scale-button {
          /* transition: transform 0.2s;  // Hiqe këtë rresht */
        }
        .scale-button:active {
          /* transform: scale(1.1); // Hiqe këtë rresht */
        }
        `}
      </style>
    </MDBContainer>
  );
}

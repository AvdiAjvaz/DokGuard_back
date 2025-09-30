import React, { useState } from "react";
import axios from "axios";

const UpdateProfile = () => {
  const [emri, setEmri] = useState("");
  const [mbiemri, setMbiemri] = useState("");
  const [email, setEmail] = useState("");
  const [nrTel, setNrTel] = useState("");
  const [vendbanimi, setVendbanimi] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleUpdate = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const response = await axios.post(
        "http://localhost:5000/update-profile",
        {
          emri,
          mbiemri,
          email,
          nr_tel: nrTel,
          vendbanimi,
          password,
        }
      );
      setMessage(response.data.message);
    } catch (error) {
      setMessage(
        error.response?.data.message || "An unexpected error occurred"
      );
    }
  };

  return (
    <div>
      <h2>Update Profile</h2>
      <form onSubmit={handleUpdate}>
        <div>
          <label>First Name:</label>
          <input
            type="text"
            value={emri}
            onChange={(e) => setEmri(e.target.value)}
          />
        </div>
        <div>
          <label>Last Name:</label>
          <input
            type="text"
            value={mbiemri}
            onChange={(e) => setMbiemri(e.target.value)}
          />
        </div>
        <div>
          <label>Email:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div>
          <label>Phone Number:</label>
          <input
            type="text"
            value={nrTel}
            onChange={(e) => setNrTel(e.target.value)}
          />
        </div>
        <div>
          <label>Address:</label>
          <input
            type="text"
            value={vendbanimi}
            onChange={(e) => setVendbanimi(e.target.value)}
          />
        </div>
        <div>
          <label>Password:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <button type="submit">Update</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
};

export default UpdateProfile;

import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../UserContext";
import "../assets/EditProfile.css"

const EditProfile = () => {
  const { token } = useContext(UserContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    phone: "",
    address: "",
    birthdate: "",
    id: null,
    image: null,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) return;

    axios
      .get("http://127.0.0.1:8000/api/profile", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        withCredentials: true,
      })
      .then((res) => {
        const birth = res.data.date_of_birth?.split("T")[0] || "";
        setFormData((prev) => ({
          ...prev,
          phone: res.data.phone || "",
          address: res.data.address || "",
          birthdate: birth,
          id: res.data.id,
        }));
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching profile:", err);
        setLoading(false);
      });
  }, [token]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "image") {
      setFormData((prev) => ({
        ...prev,
        image: files[0],
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("phone", formData.phone);
    data.append("address", formData.address);
    data.append("date_of_birth", formData.birthdate);
    if (formData.image) {
      data.append("image", formData.image);
    }

    axios
      .post(`http://127.0.0.1:8000/api/profile/${formData.id}?_method=PUT`, data, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
        withCredentials: true,
      })
      .then(() => {
        // alert("Profile updated successfully!");
        navigate("/profile");
      })
      .catch((err) => {
        console.error("Error updating profile:", err);
        alert("Something went wrong while updating the profile.");
      });
  };

  if (loading) {
    return <p className="text-center text-white mt-5">Loading profile...</p>;
  }

  return (
    <div className="container py-5" style={{ backgroundColor: "#111", minHeight: "100vh" }}>
      <h2 className="text-white mb-4 text-center">Edit Profile</h2>
      <form onSubmit={handleSubmit} className="col-md-6 col-sm-10 mx-auto bg-dark p-4 rounded" encType="multipart/form-data">
        <div className="mb-3">
          <label className="form-label text-white">Phone</label>
          <input
            type="text"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="form-control"
            placeholder="Enter phone number"
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label text-white">Address</label>
          <input
            type="text"
            name="address"
            value={formData.address}
            onChange={handleChange}
            className="form-control"
            placeholder="Enter address"
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label text-white">Date of Birth</label>
          <input
            type="date"
            name="birthdate"
            value={formData.birthdate}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label text-white">Profile Image</label>
          <input
            type="file"
            name="image"
            accept="image/*"
            onChange={handleChange}
            className="form-control"
          />
        </div>

        <div className="text-center mt-4">
          <button className="btn btn-success me-2" type="submit">
            Save Changes
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => navigate("/profile")}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditProfile;

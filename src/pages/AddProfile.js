import React, { useContext, useState } from "react";
import axios from "axios";
import { UserContext } from "../UserContext";
import "../assets/AddProfile.css";

const AddProfile = () => {
  const { token } = useContext(UserContext);

  const [formData, setFormData] = useState({
    phone: "",
    address: "",
    date_of_birth: "",
    image: null,
  });

  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState("");
  const [generalError, setGeneralError] = useState("");

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "image") {
      setFormData({ ...formData, image: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const resetForm = () => {
    setFormData({
      phone: "",
      address: "",
      date_of_birth: "",
      image: null,
    });
    document.getElementById("image").value = null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setSuccessMessage("");
    setGeneralError("");

    const form = new FormData();
    form.append("phone", formData.phone);
    form.append("address", formData.address);
    form.append("date_of_birth", formData.date_of_birth);
    if (formData.image) {
      form.append("image", formData.image);
    }

    try {
      await axios.get("/sanctum/csrf-cookie");

      const res = await axios.post("/api/profile", form, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
        withCredentials: true,
      });

      setSuccessMessage("Profile added successfully.");
      resetForm();
    } catch (error) {
      if (error.response?.status === 409) {
        setGeneralError("You already have a profile.");
      } else if (error.response?.status === 422) {
        setErrors(error.response.data.errors || {});
      } else if (error.response?.status === 401) {
        setGeneralError("You are not authenticated. Please login.");
      } else {
        setGeneralError("Something went wrong. Please try again later.");
        console.error(error);
      }
    }
  };

  return (
    <div className="add-profile-container">
      <form
        className="add-profile-form"
        onSubmit={handleSubmit}
        encType="multipart/form-data"
      >
        <h2>Add Profile</h2>

        {successMessage && <p style={{ color: "green" }}>{successMessage}</p>}
        {generalError && <p style={{ color: "red" }}>{generalError}</p>}

        <div>
          <label>Phone Number:</label>
          <input
            type="text"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
          />
          {errors.phone && <p style={{ color: "red" }}>{errors.phone[0]}</p>}
        </div>

        <div>
          <label>Address:</label>
          <input
            type="text"
            name="address"
            value={formData.address}
            onChange={handleChange}
          />
          {errors.address && (
            <p style={{ color: "red" }}>{errors.address[0]}</p>
          )}
        </div>

        <div>
          <label>Date of Birth:</label>
          <input
            type="date"
            name="date_of_birth"
            value={formData.date_of_birth}
            onChange={handleChange}
          />
          {errors.date_of_birth && (
            <p style={{ color: "red" }}>{errors.date_of_birth[0]}</p>
          )}
        </div>

        <div>
          <label>Profile Image:</label>
          <input
            type="file"
            name="image"
            id="image"
            accept="image/*"
            onChange={handleChange}
          />
          {errors.image && <p style={{ color: "red" }}>{errors.image[0]}</p>}
        </div>

        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default AddProfile;

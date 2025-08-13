import React, { useContext, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import { UserContext } from "../UserContext";
import axios from "axios";
import "../assets/Profile.css";

const Profile = () => {
  const { user, token } = useContext(UserContext);
  const [profileData, setProfileData] = useState(null);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  
  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/profile", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => {
        setProfileData(res.data);
      })
      .catch((err) => {
        // console.error("Failed to fetch profile", err);
        setError("Failed to load profile data.");
      });
  }, [token]);

  const handleDelete = () => {
    if (!window.confirm("Are you sure you want to delete your profile?"))
      return;

    axios
      .delete(`http://127.0.0.1:8000/api/profile/${profileData.id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then(() => {
        // alert("Profile deleted successfully.");
        navigate("/");
      })
      .catch((err) => {
        // console.error("Error deleting profile:", err);
        alert("Something went wrong while deleting the profile.");
      });
  };

  return (
    <div className="profile-container py-5 px-3 px-md-5 text-white">
      <div className="mb-4 text-start">
        <Link
          to="/"
          className="btn btn-outline-light d-inline-flex align-items-center"
        >
          <FaArrowLeft className="me-2" />
          Back
        </Link>
      </div>

      {error && <div className="alert alert-danger text-center">{error}</div>}

      <div className="text-center mb-4">
        <img
          src={
            profileData?.image
              ? `http://127.0.0.1:8000/storage/${profileData.image}`
              : "/default.png"
          }
          alt="User"
          className="rounded-circle profile-img-large shadow"
          style={{ width: "200px", height: "200px", objectFit: "cover" }}
        />
      </div>

      <div className="profile-card mb-4 text-center">
        <h2 className="profile-name mb-2">{user?.name}</h2>
        <p className="profile-email mb-0">{user?.email}</p>
      </div>

      {profileData && (
        <div className="profile-card p-4">
          <div className="row mb-3">
            <div className="col-5 fw-semibold">Phone:</div>
            <div className="col-7">{profileData.phone}</div>
          </div>
          <div className="row mb-3">
            <div className="col-5 fw-semibold">Address:</div>
            <div className="col-7">{profileData.address}</div>
          </div>
          <div className="row mb-3">
            <div className="col-5 fw-semibold">Date of Birth:</div>
            <div className="col-7">{profileData.date_of_birth}</div>
          </div>

          <div className="d-flex flex-column flex-sm-row gap-3 mt-4">
            <button
              className="btn btn-outline-danger w-100"
              onClick={handleDelete}
            >
              Delete Profile
            </button>

            <Link to="/edit-profile" className="btn btn-primary w-100">
              Edit Profile
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;

import React, { useContext, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import SearchModal from "../pages/SearchModal";
import "../assets/Navbar.css";
import { UserContext } from "../UserContext";
import axios from "axios";

const Navbar = () => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [hasProfile, setHasProfile] = useState(null);
  const [profileData, setProfileData] = useState(null);
  const navigate = useNavigate();
  const { user, token, logout } = useContext(UserContext); 
  const defaultImage = "/default.png";

  useEffect(() => {
    // console.log("🔍 useEffect Triggered - Fetching profile...");
    // console.log("📌 Token from context:", token);

    if (token) {
      // console.log("✅ Token exists, fetching profile...");
      axios
        .get("http://127.0.0.1:8000/api/profile", {
          headers: { Authorization: `Bearer ${token}` },
        })
        .then((response) => {
          // console.log("✅ Profile API Response:", response.data);

          // لو الرد فيه message = No profile found نخلي hasProfile = false
          if (response.data && response.data.message === "No profile found") {
            // console.log("⚠️ No profile found. Setting hasProfile = false");
            setHasProfile(false);
          } else {
            // console.log("🎯 Profile exists. Setting hasProfile = true");
            setHasProfile(true);
          }
        })
        .catch((error) => {
          // console.error("❌ Error fetching profile:", error);
          setHasProfile(false);
        });
    }
  }, [token]);

  const handleLogout = async () => {
    // console.log("🚪 Logging out user...");
    await logout();
    navigate("/");
  };

  return (
    <nav className="navbar sticky-top navbar-expand-lg navbar-dark">
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">
          PopFlix
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/">
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/movies">
                Movies
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/favorites">
                Favorites
              </Link>
            </li>
            <li className="nav-item">
              <button
                className="nav-link bg-transparent border-0"
                onClick={() => setIsSearchOpen(true)}
              >
                Search
              </button>
            </li>

            {!user ? (
              <li className="nav-item">
                <Link className="nav-link" to="/login">
                  Login
                </Link>
              </li>
            ) : (
              <li className="nav-item dropdown">
                <button
                  className="nav-link dropdown-toggle bg-transparent border-0 d-flex align-items-center no-caret"
                  data-bs-toggle="dropdown"
                >
                  <img
                    src={
                      profileData?.image
                        ? `http://127.0.0.1:8000/storage/${profileData.image}`
                        : defaultImage
                    }
                    alt="User"
                    className="rounded-circle object-fit-cover"
                    width="30"
                    height="30"
                  />
                </button>
                <ul className="dropdown-menu dropdown-menu-end user-dropdown p-3 text-center">
                  <img
                    src={
                      profileData?.image
                        ? `http://127.0.0.1:8000/storage/${profileData.image}`
                        : defaultImage
                    }
                    alt="User large"
                    className="rounded-circle mb-2"
                    width="60"
                    height="60"
                    style={{ objectFit: "cover" }}
                  />
                  <h6 className="mb-0 text-white">{user?.name}</h6>
                  <hr className="dropdown-divider" />

                  {hasProfile === false && (
                    <Link
                      className="dropdown-item text-center"
                      to="/profile/create"
                    >
                      Add Profile
                    </Link>
                  )}

                  {hasProfile === true && (
                    <Link className="dropdown-item text-center" to="/profile">
                      Profile
                    </Link>
                  )} 

                  <button
                    className="dropdown-item text-center text-danger"
                    onClick={handleLogout}
                  >
                    Sign Out
                  </button>
                </ul>
              </li>
            )}
          </ul>
        </div>
      </div>

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />
    </nav>
  );
};

export default Navbar;

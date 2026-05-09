import React from "react";
import "../App.css";

import img from "../img/listening music.png";
import spotify from "../img/spotify.png";
import yt from "../img/yt.png";
import apple from "../img/apple.png";

const Homepage = () => {
  const containerStyle = {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    position: "relative",
    backgroundColor: "#221F1E",

    // Responsive padding
    padding: "clamp(20px, 5vw, 80px)",

    boxSizing: "border-box",
    flexWrap: "wrap", // Allows stacking on smaller screens
  };

  const topBar = {
    position: "absolute",
    top: "1rem",
    left: "2rem",

    // Responsive logo size
    fontSize: "clamp(2.5rem, 5vw, 5rem)",

    fontWeight: "600",
    color: "#1DB954",
  };

  const imageStyle = {
    // Responsive image sizing
    maxWidth: "min(50rem, 90vw)",
    width: "100%",
    height: "auto",
    marginBottom: "20px",
    flex: 1,
  };

  const textStyle = {
    color: "#E8EDF2",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-start",
    textAlign: "left",

    // Responsive spacing
    marginLeft: "clamp(0px, 4vw, 60px)",

    flex: 1,
    minWidth: "300px",
  };

  const buttonStyle = {
    width: "100%",
    maxWidth: "220px",
    minHeight: "4rem",
    padding: "1rem 1.5rem",
    fontSize: "clamp(1rem, 2vw, 1.2rem)",
    // cursor: "pointer",
    border: "none",
    borderRadius: "1rem",
    color: "#fff",
  };

  const handleSpotifyLogin = () => {
      window.location.href =
        "https://ascolti-server.onrender.com/api/spotify/login";  
  };

  return (
    <div style={containerStyle}>
      {/* Logo */}
      <div style={topBar} className="logoName">
        Ascolti
      </div>

      {/* Left Side Image */}
      <img
        style={imageStyle}
        src={img}
        alt="Listening Music"
      />

      {/* Right Side Content */}
      <div style={textStyle}>
        {/* Main Heading */}
        <h1
          style={{
            fontSize: "clamp(2rem, 4vw, 3.5rem)",
            fontWeight: "bold",
            display: "flex",
            alignItems: "center",

            // Allows wrapping on smaller screens
            flexWrap: "wrap",

            gap: "12px",
            lineHeight: "1.2",
            margin: 0,
            whiteSpace: "normal",
          }}
        >
          Discover your

          {/* Slot Machine Animation */}
          <span
            style={{
              height: "70px",
              overflow: "hidden",
              display: "inline-block",
              position: "relative",
              lineHeight: "70px",
            }}
          >
            <span
              style={{
                display: "flex",
                flexDirection: "column",
                color: "#1DB954",
                animation: "slideWords 8s linear infinite",
              }}
            >
              <div style={{ height: "70px" }}>listening habits</div>
              <div style={{ height: "70px" }}>top artists</div>
              <div style={{ height: "70px" }}>favorite genres</div>
              <div style={{ height: "70px" }}>hidden patterns</div>
              <div style={{ height: "70px" }}>listening habits</div>
            </span>
          </span>
        </h1>

        {/* Subtitle */}
        <h1
          style={{
            paddingLeft: "0",
            fontSize: "clamp(1rem, 2vw, 2rem)",
            marginTop: "20px",
          }}
        >
          ALL-IN-ONE PERSONALIZED EXPERIENCE
        </h1>

        {/* Platform Buttons */}
        <div
          style={{
            display: "flex",

            // Buttons wrap on smaller screens
            flexWrap: "wrap",

            justifyContent: "flex-start",
            width: "100%",

            // Responsive gap
            gap: "clamp(20px, 4vw, 5rem)",
          }}
        >
          {/* Spotify Button */}
          <button
            style={{
              ...buttonStyle,
              backgroundColor: "#1DB954",
              marginTop: "25px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "12px",
              cursor: "pointer",
            }}
            onClick={handleSpotifyLogin}
          >
            <img
              src={spotify}
              alt="Spotify"
              style={{
                height: "30px",
                width: "30px",
                objectFit: "contain",
              }}
            />
            <p
              style={{
                margin: 0,
                fontSize: "1rem",
                fontWeight: "600",
              }}
            >
              Spotify
            </p>
          </button>

          {/* YouTube Music Button */}
          <button
            style={{
              ...buttonStyle,
              backgroundColor: "#ffffff",
              marginTop: "25px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "12px",         
              cursor: "not-allowed",

            }}
            onClick={() => console.log("YT Music Clicked!")}
            
          >
            <img
              src={yt}
              alt="YT Music"
              style={{
                height: "30px",
                width: "30px",
                objectFit: "contain",
              }}
            />
            <p
              style={{
                margin: 0,
                fontSize: "1rem",
                fontWeight: "600",
                color: "#000000",
              }}
            >
              YT Music
            </p>
          </button>

          {/* Apple Music Button */}
          <button
            style={{
              ...buttonStyle,
              backgroundColor: "#F34D64",
              marginTop: "25px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "12px",
              cursor: "not-allowed",
            }}
            onClick={() => console.log("Apple Music Clicked!")}

          >
            <img
              src={apple}
              alt="Apple Music"
              style={{
                height: "30px",
                width: "30px",
                objectFit: "contain",
              }}
            />
            <p
              style={{
                margin: 0,
                fontSize: "1rem",
                fontWeight: "600",
              }}
            >
              Music
            </p>
          </button>
        </div>

        {/* Animation Keyframes */}
        <style>
          {`
            @keyframes slideWords {
              0% {
                transform: translateY(0);
              }

              100% {
                transform: translateY(-280px);
              }
            }
          `}
        </style>
      </div>
    </div>
  );
};

export default Homepage;
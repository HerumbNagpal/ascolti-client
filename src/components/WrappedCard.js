import React, { useRef } from "react";
import html2canvas from "html2canvas";

const WrappedCard = ({ user }) => {
  const cardRef = useRef();

  const downloadCard = async () => {
    const canvas = await html2canvas(cardRef.current);

    const image = canvas.toDataURL("image/png");

    const link = document.createElement("a");

    link.href = image;
    link.download = "ascolti-wrapped.png";

    link.click();
  };

  return (
    <div
      style={{
        height: "100vh",
        width: "100%",
        background: "#000",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        padding: "20px",
        boxSizing: "border-box"
      }}
    >
      {/* CARD */}
      <div
        ref={cardRef}
        style={{
          width: "360px",
          aspectRatio: "9 / 16",
          borderRadius: "32px",
          background:
            "linear-gradient(180deg, #1DB954 0%, #191414 45%, #000 100%)",
          padding: "30px",
          color: "white",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          position: "relative",
          overflow: "hidden",
          boxShadow:
            "0 0 40px rgba(29,185,84,0.35)"
        }}
      >
        {/* LOGO */}
        <h2
          style={{
            fontSize: "22px",
            marginBottom: "20px",
            letterSpacing: "2px"
          }}
        >
          ASCOLTI
        </h2>

        {/* PROFILE */}
        <img
          src={user.profileImage}
          alt="profile"
          style={{
            width: "110px",
            height: "110px",
            borderRadius: "50%",
            objectFit: "cover",
            border: "4px solid white",
            marginBottom: "20px"
          }}
        />

        {/* USER */}
        <h1
          style={{
            fontSize: "34px",
            fontWeight: "800",
            marginBottom: "8px",
            textAlign: "center"
          }}
        >
          {user.displayName}
        </h1>

        <p
          style={{
            opacity: 0.8,
            marginBottom: "30px"
          }}
        >
          YOUR MUSIC DNA
        </p>

        {/* TOP ARTIST */}
        <div
          style={{
            width: "100%",
            background: "rgba(255,255,255,0.08)",
            padding: "18px",
            borderRadius: "20px",
            marginBottom: "16px"
          }}
        >
          <p
            style={{
              opacity: 0.7,
              marginBottom: "8px",
              fontSize: "14px"
            }}
          >
            TOP ARTIST
          </p>

          <h2
            style={{
              margin: 0,
              fontSize: "28px"
            }}
          >
            {user.topArtists?.[0]?.artist}
          </h2>
        </div>

        {/* TOP TRACK */}
        <div
          style={{
            width: "100%",
            background: "rgba(255,255,255,0.08)",
            padding: "18px",
            borderRadius: "20px",
            marginBottom: "16px"
          }}
        >
          <p
            style={{
              opacity: 0.7,
              marginBottom: "8px",
              fontSize: "14px"
            }}
          >
            TOP TRACK
          </p>

          <h2
            style={{
              margin: 0,
              fontSize: "24px"
            }}
          >
            {user.topTracks?.[0]?.song}
          </h2>

          <p
            style={{
              opacity: 0.7,
              marginTop: "8px"
            }}
          >
            {user.topTracks?.[0]?.artist}
          </p>
        </div>

        {/* MOOD */}
        <div
          style={{
            width: "100%",
            background: "rgba(255,255,255,0.08)",
            padding: "18px",
            borderRadius: "20px",
            marginBottom: "16px"
          }}
        >
          <p
            style={{
              opacity: 0.7,
              marginBottom: "8px",
              fontSize: "14px"
            }}
          >
            DOMINANT MOOD
          </p>

          <h2
            style={{
              margin: 0,
              fontSize: "24px"
            }}
          >
            {user.topTracks?.[0]?.mood}
          </h2>
        </div>

        {/* ROAST */}
        <div
          style={{
            marginTop: "auto",
            textAlign: "center",
            fontStyle: "italic",
            opacity: 0.85,
            lineHeight: "1.5"
          }}
        >
          "{user.roasts?.[0]}"
        </div>
      </div>

      {/* DOWNLOAD BUTTON */}
      <button
        onClick={downloadCard}
        style={{
          marginTop: "25px",
          background: "#1DB954",
          color: "white",
          border: "none",
          padding: "14px 28px",
          borderRadius: "999px",
          fontSize: "16px",
          cursor: "pointer",
          fontWeight: "600"
        }}
      >
        Download Wrapped Card
      </button>
    </div>
  );
};

export default WrappedCard;
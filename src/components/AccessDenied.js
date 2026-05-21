import React, { useState } from "react";

const AccessDenied = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const [success, setSuccess] = useState(false);
  const [name, setName] = useState("");

  const handleRequestAccess = async () => {
    if (!name || !email) {
      alert("Please fill all fields");
      return;
    }

    try {
      const res = await fetch(
        "https://ascolti-by-herumb.vercel.app/api/access/request-access",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name,
            email,
          }),
        }
      );

      const data = await res.json();

      if (data.success) {
        setSuccess(true);
      }
    } catch (error) {
      console.log(error);
    }
  };

  if (success) {
    return (
      <div
        style={{
          width: "100%",
          height: "100vh",
          background:
            "linear-gradient(135deg, #191414 0%, #121212 45%, #0B0B0B 100%)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          color: "white",
          fontFamily: "Inter, sans-serif",
        }}
      >
        <div
          style={{
            textAlign: "center",
            maxWidth: "500px",
            padding: "40px",
          }}
        >
          <h1
            style={{
              fontSize: "64px",
              marginBottom: "20px",
            }}
          >
            🎉
          </h1>

          <h2
            style={{
              fontSize: "42px",
              marginBottom: "18px",
            }}
          >
            Request Submitted
          </h2>

          <p
            style={{
              opacity: 0.7,
              lineHeight: "1.8",
              marginBottom: "35px",
            }}
          >
            Your beta access request has been sent
            successfully.
            <br />
            <br />
            You'll be added soon.
          </p>

          <button
            onClick={() =>
              (window.location.href = "/")
            }
            style={{
              padding: "18px 36px",
              borderRadius: "14px",
              border: "none",
              background: "#1DB954",
              color: "white",
              fontWeight: "700",
              cursor: "pointer",
              fontSize: "16px",
            }}
          >
            Go Back Home
          </button>
        </div>
      </div>
    );
  }
  
  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(to bottom, #191414, #000)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
        boxSizing: "border-box",
        color: "white",
        fontFamily: "sans-serif"
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "500px",
          background: "rgba(255,255,255,0.05)",
          padding: "40px",
          borderRadius: "28px",
          backdropFilter: "blur(12px)",
          border:
            "1px solid rgba(255,255,255,0.08)",
          textAlign: "center",
          boxShadow:
            "0 0 40px rgba(29,185,84,0.15)"
        }}
      >
        {/* Icon */}
        <div
          style={{
            fontSize: "70px",
            marginBottom: "20px"
          }}
        >
          🚫
        </div>

        {/* Title */}
        <h1
          style={{
            fontSize: "42px",
            marginBottom: "16px",
            fontWeight: "800"
          }}
        >
          Access Restricted
        </h1>

        {/* Subtitle */}
        <p
          style={{
            opacity: 0.8,
            lineHeight: "1.7",
            marginBottom: "35px",
            fontSize: "16px"
          }}
        >
          Ascolti is currently running in
          Spotify development mode.
          <br />
          <br />
          Spotify requires users to be
          manually approved before accessing
          the platform.
          <br />
          <br />
          Request access below and you’ll be
          added shortly.
        </p>

        {/* Name Input */}
        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
          style={{
            width: "100%",
            padding: "16px",
            marginBottom: "18px",
            borderRadius: "14px",
            border: "none",
            outline: "none",
            background: "rgba(255,255,255,0.08)",
            color: "white",
            fontSize: "15px",
            boxSizing: "border-box"
          }}
        />

        <input
          type="email"
          placeholder="Your Spotify Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
          style={{
            width: "100%",
            padding: "16px",
            marginBottom: "24px",
            borderRadius: "14px",
            border: "none",
            outline: "none",
            background: "rgba(255,255,255,0.08)",
            color: "white",
            fontSize: "15px",
            boxSizing: "border-box"
          }}
        />

        {/* Button */}
        <button
          onClick={handleRequestAccess}
          style={{
            width: "100%",
            padding: "16px",
            borderRadius: "16px",
            border: "none",
            background: "#1DB954",
            color: "white",
            fontSize: "16px",
            fontWeight: "700",
            cursor: "pointer",
            transition: "0.3s"
          }}
        >
          Request Access
        </button>

        {/* Footer */}
        <p
          style={{
            marginTop: "22px",
            opacity: 0.45,
            fontSize: "13px"
          }}
        >
          Ascolti by Herumb
        </p>
      </div>
    </div>
  );
};

export default AccessDenied;
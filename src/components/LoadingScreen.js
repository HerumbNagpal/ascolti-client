import React, { useEffect, useState } from "react";

const messages = [
  "Finding your emotional damage...",
  "Judging your late-night playlists...",
  "Detecting toxic replay habits...",
  "Calculating your music crimes...",
  "Preparing your final roast..."
];

const LoadingScreen = ({ onComplete }) => {
  const [text, setText] = useState("");
  const [messageIndex, setMessageIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    // Prevent page scroll
    document.body.style.overflow = "hidden";
    document.body.style.margin = "0";
    document.body.style.padding = "0";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  useEffect(() => {
    if (messageIndex >= messages.length) {
      if (onComplete) {
        setTimeout(() => {
          onComplete();
        }, 1000);
      }
      return;
    }

    const currentMessage = messages[messageIndex];
    let timeout;

    if (!isDeleting) {
      // Typing effect
      if (text.length < currentMessage.length) {
        timeout = setTimeout(() => {
          setText(
            currentMessage.substring(
              0,
              text.length + 1
            )
          );
        }, 70);
      } else {
        // Pause before deleting
        timeout = setTimeout(() => {
          setIsDeleting(true);
        }, 1200);
      }
    } else {
      // Delete one letter at a time
      if (text.length > 0) {
        timeout = setTimeout(() => {
          setText(
            currentMessage.substring(
              0,
              text.length - 1
            )
          );
        }, 40);
      } else {
        setIsDeleting(false);
        setMessageIndex((prev) => prev + 1);
      }
    }

    return () => clearTimeout(timeout);
  }, [text, isDeleting, messageIndex, onComplete]);

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        minHeight: "100vh",
        maxHeight: "100vh",
        overflow: "hidden",
        background: "#000",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        padding: "20px",
        boxSizing: "border-box",
        position: "fixed",
        top: 0,
        left: 0
      }}
    >
      <h1
        style={{
          color: "#1DB954",
        //   fontSize: "clamp(24px, 4vw, 42px)",
          fontSize: "22px",
          fontWeight: "700",
          maxWidth: "900px",
          lineHeight: "1.4",
          margin: 0,
          wordBreak: "break-word"
        }}
      >
        {text}
        <span
          style={{
            borderRight: "3px solid #1DB954",
            marginLeft: "4px",
            animation: "blink 0.8s infinite"
          }}
        />
      </h1>

      <style>
        {`
          html, body {
            margin: 0;
            padding: 0;
            overflow: hidden;
            width: 100%;
            height: 100%;
          }

          @keyframes blink {
            0% {
              opacity: 1;
            }
            50% {
              opacity: 0;
            }
            100% {
              opacity: 1;
            }
          }
        `}
      </style>
    </div>
  );
};

export default LoadingScreen;
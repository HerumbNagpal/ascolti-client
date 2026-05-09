import './App.css';
import React from "react";
import Homepage from "./components/Homepage";
import LoadingScreen from "./components/LoadingScreen";
import StorySlider from "./components/StorySlider";

function App() {
  const currentPath = window.location.pathname;

  if (currentPath === "/loading") {
  const params = new URLSearchParams(window.location.search);
  const spotifyId = params.get("spotifyId");

  return (
    <LoadingScreen
      onComplete={() => {
        window.location.href =
          `/story?spotifyId=${spotifyId}`;
      }}
    />
  );
}

  if (currentPath === "/story") {
    return <StorySlider />;
  }

  return <Homepage />;
}

export default App;
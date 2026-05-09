import React, { useEffect, useState } from "react";
import API from "../api";

import { Swiper, SwiperSlide } from "swiper/react";
import { Mousewheel } from "swiper/modules";

import "swiper/css";
import "swiper/css/mousewheel";

const StorySlider = () => {
  const [user, setUser] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // Get spotifyId from URL
  const params = new URLSearchParams(window.location.search);
  const spotifyId = params.get("spotifyId");

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const res = await API.get(
          `/spotify/user/${spotifyId}`
        );

        setUser(res.data.user);
      } catch (error) {
        console.log(error);
      }
    };

    if (spotifyId) {
      fetchUserData();
    }
  }, [spotifyId]);

  if (!user) {
    return (
      <div
        style={{
          height: "100vh",
          background: "#000",
          color: "white",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          fontSize: "24px"
        }}
      >
        Loading your music crimes...
      </div>
    );
  }

  const getBackground = (slide) => {
    if (slide.title === "Final Roast") {
      return "linear-gradient(to bottom, #3a0d0d, #000)";
    }

    if (slide.title === "Dominant Mood") {
      const mood =
        user.topTracks?.[0]?.mood?.toLowerCase();

      if (mood?.includes("happy")) {
        return "linear-gradient(to bottom, #1DB954, #000)";
      }

      if (mood?.includes("sad")) {
        return "linear-gradient(to bottom, #243B55, #000)";
      }

      if (mood?.includes("aggressive")) {
        return "linear-gradient(to bottom, #8B0000, #000)";
      }

      return "linear-gradient(to bottom, #3b3b98, #000)";
    }

    return "linear-gradient(to bottom, #191414, #000)";
  };

  const slides = [
    {
      title: `Welcome ${user.displayName}`,
      subtitle: "Your Spotify story starts here",
      image: user.profileImage,
    //   stats: `Top Tracks: ${user.topTracks.length} • Top Artists: ${user.topArtists.length}`
    },
    {
      title: "YOUR TOP TRACKS",
      tracks: user.topTracks?.slice(0, 5) || []
    },
    {
      title: "Top Artist",
      subtitle:
        user.topArtists?.[0]?.artist || "No artist found"
    },
    {
      title: "Dominant Mood",
      subtitle:
        user.topTracks?.[0]?.mood || "Unknown Chaos"
    },
    {
      title: "Your Insight",
      subtitle:
        user.insights?.[0]?.value ||
        "Certified Music Addict"
    },
    {
      title: "Final Roast",
      subtitle:
        user.roasts?.[0] ||
        "Your music taste needs therapy."
    }
  ];

  return (
    <div
      style={{
        height: "100vh",
        width: "100%",
        background: "#000",
        color: "white"
      }}
    >
      <Swiper
        direction="vertical"
        slidesPerView={1}
        mousewheel={true}
        modules={[Mousewheel]}
        style={{ height: "100vh" }}
        onSlideChange={(swiper) =>
          setActiveIndex(swiper.activeIndex)
        }
        >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div
              style={{
                height: "100vh",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                textAlign: "center",
                padding: "40px",
                background: getBackground(slide),
                boxSizing: "border-box"
              }}
            >

              <div
                style={{
                  position: "absolute",
                  top: "20px",
                  left: "20px",
                  right: "20px",
                  display: "flex",
                  gap: "8px",
                  zIndex: 10
                }}
              >
                {slides.map((_, i) => (
                  <div
                    key={i}
                    style={{
                      flex: 1,
                      height: "4px",
                      borderRadius: "10px",
                      background:
                        i <= activeIndex
                          ? "#1DB954"
                          : "rgba(255,255,255,0.2)",
                      transition: "0.3s"
                    }}
                  />
                ))}
              </div>
              {/* Profile Image */}
              {slide.image && (
                <img
                  src={slide.image}
                  alt="Profile"
                  style={{
                    width: "140px",
                    height: "140px",
                    borderRadius: "50%",
                    marginBottom: "30px",
                    objectFit: "cover",
                    border: "4px solid #1DB954"
                  }}
                />
              )}

              {/* Title */}
              <h1
                style={{
                  fontSize: "48px",
                  fontWeight: "800",
                  marginBottom: "20px"
                }}
              >
                {slide.title}
              </h1>

              {/* Subtitle */}
              {slide.subtitle && (
                <p
                  style={{
                    fontSize: "26px",
                    opacity: 0.9,
                    marginBottom: "20px",
                    maxWidth: "700px"
                  }}
                >
                  {slide.subtitle}
                </p>
              )}

              {/* Stats */}
              {slide.stats && (
                <p
                  style={{
                    fontSize: "18px",
                    opacity: 0.7
                  }}
                >
                  {slide.stats}
                </p>
              )}

              {/* Top Tracks Card List */}
              {slide.tracks && (
                <div
                  style={{
                    marginTop: "30px",
                    width: "100%",
                    maxWidth: "600px"
                  }}
                >
                  {slide.tracks.map((track, index) => (
                    <div
                      key={index}
                      style={{
                        background:
                          "rgba(255,255,255,0.08)",
                        padding: "18px",
                        borderRadius: "16px",
                        marginBottom: "16px",
                        textAlign: "left"
                      }}
                    >
                      <h3
                        style={{
                          margin: 0,
                          fontSize: "22px"
                        }}
                      >
                        #{index + 1} {track.song}
                      </h3>

                      <p
                        style={{
                          margin: "8px 0 0 0",
                          opacity: 0.75
                        }}
                      >
                        {track.artist}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default StorySlider;
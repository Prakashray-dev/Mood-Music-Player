import React, { useState, useEffect } from "react";
import { Button } from "react-bootstrap";

const songs = {
  romantic: [
    "lgTHGZF3BQw", // romantic 1
    "qpIdoaaPa6U", // romantic 2
    "gIOea2pgfIo", // romantic 3
    "PKIlSv9yMTY", // romantic 4
    "83pr5QLz6Bc", // romantic 5
  ],
  sad: [
    "In3yneec2hk", // sad 1
    "l-Yj2ev-fUA", // sad 2
    "xEdAiJiwkDE", // sad 3
    "sBBzwoSngGg", // sad 4
    "I2nQfiux2sk", // sad 5
  ],
  happy: [
    "WxtJqyIyThU", // happy 1
    "nJZcbidTutE", // happy 2
    "o1RducJbUdc", // happy 3
    "kd5KqlmcHNo", // happy 4
    "05TA9jNnCdU", // happy 5
  ],
  energetic: [
    "hc7IJO7fD78", // energetic 1
    "kd-6aw99DpA", // energetic 2
    "abiL84EAWSY", // energetic 3
    "yWeVII7qF3A", // energetic 4
    "uuCFRaFWjwY", // energetic 5
  ],
};


function MusicPlayer({ mood }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  // Reset index when mood changes
  useEffect(() => {
    setCurrentIndex(0);
    setIsPlaying(false);
  }, [mood]);

  if (!mood || !songs[mood]) return <p>Please select a mood.</p>;

  const playSong = () => setIsPlaying(true);
  const pauseSong = () => setIsPlaying(false);

  const nextSong = () => {
    setCurrentIndex((prev) => (prev + 1) % songs[mood].length);
    setIsPlaying(true);
  };

  const prevSong = () => {
    setCurrentIndex((prev) => (prev - 1 + songs[mood].length) % songs[mood].length);
    setIsPlaying(true);
  };

  const videoId = songs[mood][currentIndex];

  return (
    <div className="text-center">
      <h3>Now Playing: {mood.toUpperCase()} Song</h3>

      {/* Hidden YouTube iframe (only audio plays) */}
      <div style={{ display: "none" }}>
        <iframe
          width="0"
          height="0"
          // Force reload on video change....
          key={videoId} 
          src={`https://www.youtube.com/embed/${videoId}?autoplay=${isPlaying ? 1 : 0}`}
          frameBorder="0"
          allow="autoplay"
          title="music-player"
        ></iframe>
      </div>

      {/* Controls */}
      <div className="mt-3">
        <Button variant="primary" onClick={playSong} className="mx-2">
          ▶ Play
        </Button>
        <Button variant="warning" onClick={pauseSong} className="mx-2">
          ⏸ Pause
        </Button>
        <Button variant="info" onClick={prevSong} className="mx-2">
          ⏮ Previous
        </Button>
        <Button variant="success" onClick={nextSong} className="mx-2">
          ⏭ Next
        </Button>
      </div>
    </div>
  );
}

export default MusicPlayer;

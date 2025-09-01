
import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import MoodSelector from "./components/MoodSelector";
import MusicPlayer from "./components/MusicPlayer";

function App() {
  const [mood, setMood] = useState("");

  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return;

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.lang = "en-US";

    recognition.onresult = (event) => {
      const last = event.results.length - 1;
      const command = event.results[last][0].transcript.trim().toLowerCase();
      console.log("Voice command:", command);

      if (command.includes("happy")) setMood("happy");
      else if (command.includes("sad")) setMood("sad");
      else if (command.includes("romantic")) setMood("romantic");
      else if (command.includes("energetic")) setMood("energetic");
    };

    recognition.start();
    return () => recognition.stop();
  }, []);

  return (
    <div className="container text-center">
      <h1 className="mt-4">Mood-Based Music Player 🎵</h1>
      <p className="text-muted">
        🎤 Say "play happy music", "play sad music", etc.
      </p>
      <MoodSelector mood={mood} setMood={setMood} />
      <MusicPlayer mood={mood} />   
    </div>
  );
}

export default App;

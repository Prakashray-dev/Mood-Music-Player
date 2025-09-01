import React from "react";
import { Button } from "react-bootstrap";

function MoodSelector({ mood, setMood }) {
  const moods = ["happy", "sad", "romantic", "energetic"];

  return (
    <div className="mt-3">
      {moods.map((m) => (
        <Button
          key={m}
          variant={mood === m ? "primary" : "outline-primary"}
          onClick={() => setMood(m)}
          className="mx-2 rounded" 
        >
          {m.charAt(0).toUpperCase() + m.slice(1)}
        </Button>
      ))}
    </div>
  );
}

export default MoodSelector;

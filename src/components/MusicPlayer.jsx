import { useRef, useState } from "react";
import { Music, VolumeX } from "lucide-react";

function MusicPlayer() {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    try {
      if (audio.paused) {
        audio.volume = 0.7;
        await audio.play();
        setPlaying(true);
      } else {
        audio.pause();
        setPlaying(false);
      }
    } catch (error) {
      console.error("Audio playback error:", error);
      alert("Unable to play music. Please check your MP3 file.");
    }
  };

  return (
    <div className="music-player">
      <audio
        ref={audioRef}
        src="/music/instrumental.mp3"
        loop
        preload="auto"
        onEnded={() => setPlaying(false)}
        onPause={() => setPlaying(false)}
        onPlay={() => setPlaying(true)}
      />

      <button
        type="button"
        className="music-button"
        onClick={toggleMusic}
      >
        {playing ? <Music /> : <VolumeX />}
        {playing ? "Music ON" : "Music OFF"}
      </button>
    </div>
  );
}

export default MusicPlayer;
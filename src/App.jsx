import { useState } from "react";

import Envelope from "./components/Envelope";
import Hero from "./components/Hero";
import EventDetails from "./components/EventDetails";
import Countdown from "./components/Countdown";
import Location from "./components/Location";
import Closing from "./components/Closing";
import MusicPlayer from "./components/MusicPlayer";

import languages from "./translations/languages";

import "./App.css";

import GoldenParticles from "./components/GoldenParticles";

function App() {

  const [opened, setOpened] = useState(false);

  const [currentLanguage, setCurrentLanguage] =
    useState("en");

  const language = languages[currentLanguage];

  return (
    <div className="app">
      
      <GoldenParticles />

      {!opened ? (

        <Envelope
          onOpen={() => setOpened(true)}
          language={language}
        />

      ) : (

        <>

          <div className="language-selector">

            <select
              value={currentLanguage}
              onChange={(e) =>
                setCurrentLanguage(e.target.value)
              }
            >

              <option value="en">English</option>
              <option value="te">తెలుగు</option>
              <option value="kn">ಕನ್ನಡ</option>
              <option value="ta">தமிழ்</option>
              <option value="hi">हिन्दी</option>

            </select>

          </div>

          <MusicPlayer />

          <Hero language={language} />

          <EventDetails language={language} />

          <Countdown language={language} />

          <Location language={language} />

          <Closing language={language} />

        </>

      )}

    </div>
  );
}

export default App;


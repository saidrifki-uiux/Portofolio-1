import React from "react";
import "./Hero.css";
import profile from "../assets/Suit back red 2 AI.png";

export default function Hero(){
  return (
    <header className="hero cinematic" id="hero"> {/* TAMBAHKAN id="hero" DISINI */}
      
      {/* red glow background */}
      <div className="glow"></div>
      <div className="glow glow-secondary"></div>

      <div className="hero-inner">

        {/* TEXT */}
        <div className="hero-text">

          <div className="badge-glow">
            UI/UX Designer • Frontend Dev • Public Speaking
          </div>

          <h1 className="hero-title">
            Hi, I’m <br />
            <span>SAID RIFKY</span>
          </h1>

          <p className="subtitle">
            Crafting cinematic digital experiences with strong visuals
            and meaningful interfaces. I turn creative concepts into
            responsive, beautiful websites.
          </p>

          {/* FUNGSI TETAP */}
          <a className="cta neon" href="#contact">
            Connect with me
          </a>

        </div>

        {/* IMAGE */}
        <div className="hero-image cinematic-image">
          <img src={profile} alt="Said Rifky" />
        </div>

      </div>
    </header>
  );
}
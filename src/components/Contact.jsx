import React from "react";
import "./Contact.css";


export default function Contact(){
  return (
    <section id="contact" className="contact">

      {/* LEFT SIDE */}
      <div className="contact-left">
        <h1>Let’s get<br/>in touch</h1>

        <p className="subtitle">Don’t be afraid to say hello with us!</p>

        <div className="info">

          <div>
            <span>Phone</span>
            <p>
              <a 
                href="https://wa.me/6289522846206"
                target="_blank"
                rel="noopener noreferrer"
              >
                +62 89522846206
              </a>
            </p>
          </div>

          <div>
            <span>Email</span>
            <p>
              <a href="mailto:saidrifki535@gmail.com">
                saidrifki535@gmail.com
              </a>
            </p>
          </div>

          <div>
            <span>Office</span>
            <p>
              Tangerang Selatan, Banten<br/>
              Indonesia
            </p>
          </div>

        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="contact-right">
        <h3>Contact</h3>

        <form className="contact-form">
          <div className="row">
            <input type="text" placeholder="Name" />
            <input type="email" placeholder="Email" />
          </div>

          <div className="row">
            <input type="tel" placeholder="Phone" />
            <input type="text" placeholder="Subject" />
          </div>

          <textarea
            className="message"
            placeholder="Tell us about your interested in"
            rows="4"
          />

          {/* BUTTON -> WHATSAPP */}
          <a
            className="send-btn"
            href="https://wa.me/6289522846206?text=Halo%20Said%20saya%20tertarik%20untuk%20berdiskusi%20project"
            target="_blank"
            rel="noopener noreferrer"
          >
            Chat via WhatsApp
          </a>

        </form>
      </div>

    </section>
  );
}

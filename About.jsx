import React from 'react';
import './About.css';

export default function About(){
  return (
    <section id='about' className='about'>
      <div className='container'>
        <div className='about-left'>
          <h3>About Me</h3>
          <h2>Short story about me and the beginning of my journey</h2>
        </div>
        <div className='about-right'>
          <p>
            Introducing my name is Said Rifky. I'm a Product Designer and front-end enthusiast from Indonesia.
            I enjoy minimal, functional designs and building responsive web experiences.
          </p>
        </div>
      </div>
    </section>
  );
}

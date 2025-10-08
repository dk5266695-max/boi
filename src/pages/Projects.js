import React from 'react';
import galleryImg from '../assets/image2.webp';
import youtubeImg from '../assets/image3.webp';
import reactImg from '../assets/image1.webp';
import '../css/Projects.css';

function Projects() {
  return (
    <section className="projects-section">
      <h2>Projects</h2>

      <div className="project-card">
        <img src={galleryImg} alt="Image Gallery" className="project-img" />
        <div className="project-info">
          <h3>🖼️ Image Gallery</h3>
          <p>A responsive card-based gallery built with HTML & CSS. Features hover effects, grid layout, and mobile responsiveness.</p>
        </div>
      </div>

      <div className="project-card">
        <img src={youtubeImg} alt="YouTube Embed" className="project-img" />
        <div className="project-info">
          <h3>🎥 YouTube Embed Page</h3>
          <p>Integrated YouTube videos using iframe with styled containers and layout tweaks for a clean viewing experience.</p>
        </div>
      </div>

      <div className="project-card">
        <img src={reactImg} alt="React Setup" className="project-img" />
        <div className="project-info">
          <h3>⚛️ React Setup</h3>
          <p>Troubleshot Node.js and PowerShell execution errors to successfully launch and configure a React app with custom components.</p>
        </div>
      </div>
    </section>
  );
}

export default Projects;
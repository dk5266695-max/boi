import React, { useState } from 'react';
import devendraImg from '../image/image.png'; // adjust path if needed
import '../css/About.css'; // optional if you want custom styles
import img1 from '../assets/image4.avif';
import img2 from '../assets/image5.avif';
import img3 from '../assets/image6.avif';
import img4 from '../assets/image7.avif';
import img5 from '../assets/image8.avif';

const images = [img1, img2, img3, img4, img5];

function About() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <>
        <section className="about-section">
      <div className="about-container">
        <div className="about-image">
          <img src={devendraImg} alt="Devendra" className="about-profile" />
        </div>
        <div className="about-text">
          <h2>About Me</h2>
          <p>
            Hey! I’m <strong>Devendra</strong>, a creative and persistent web developer from Banda, Uttar Pradesh. I specialize in building bold, animated, and responsive websites using HTML, CSS, and React.
          </p>
          <p>
            My journey started with curiosity and a love for design. I learn by doing—experimenting with layouts, fixing bugs, and pushing my creativity to the edge. I’m proud of how far I’ve come and excited to keep leveling up.
          </p>
          <h3>💻 Skills & Tools</h3>
          <ul>
            <li>HTML, CSS, JavaScript, React</li>
            <li>Responsive design & layout techniques</li>
            <li>Advanced CSS animations & hover effects</li>
            <li>Multimedia integration (YouTube, images)</li>
            <li>Troubleshooting Node.js & PowerShell errors</li>
          </ul>
          <h3>🎯 My Style</h3>
          <p>
            I love bold design—neon glows, animated cards, and layouts that pop. Every page I build is a chance to express creativity and deliver a smooth user experience.
          </p>
          <h3>🚀 Goals</h3>
          <p>
            I’m working toward mastering full-stack development and building projects that stand out. Whether it’s a portfolio, a gallery, or a dynamic app—I want it to feel like a beast.
          </p>
        </div>
      </div>
    </section>
    <section className="about-section">
      <h2>Skills</h2>
      <p>
        I’m Devendra, a creative web developer from Banda, India. I specialize in HTML, CSS, React, and beast-level design. I love solving bugs, building responsive layouts, and pushing my creativity to the edge.
      </p>

      <div className="skills-section">
        <h3>💻 My Skills</h3>
          <ul>
            <li>⚡ HTML, CSS, JavaScript, React</li>
            <li>🎨 Advanced CSS animations & custom styling</li>
            <li>📱 Responsive layouts for all devices</li>
            <li>🧠 Quick bug fixing & troubleshooting</li>
            <li>🖼️ Image, video, and multimedia integration</li>
            <li>🚀 Beast-mode portfolio design & layout</li>
          </ul>
      </div>

      <div className="slider-container">
        <button className="slider-btn left" onClick={prevSlide}>⟵</button>
        <img src={images[currentIndex]} alt={`Slide ${currentIndex + 1}`} className="slider-img" />
        <button className="slider-btn right" onClick={nextSlide}>⟶</button>
      </div>
    </section>

    </>
  );
}

export default About;
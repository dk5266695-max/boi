import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import About from './pages/About';
import Projects from './pages/Projects';
import Contact from './pages/Contact';
import './css/App.css';
import devendraImg from './image/image.png';

function App() {
  return (
    <Router>
      <div className="App">
        <header>
          <img src={devendraImg} alt="Devendra" className="profile-img" />
          <h1>Devendra</h1>
          <p>Web Developer & Designer</p>
        </header>

        <nav>
          <Link to="/">About</Link> | <Link to="/projects">Projects</Link> | <Link to="/contact">Contact</Link>
        </nav>

        <Routes>
          <Route path="/" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>

        <footer>
          <p>&copy; 2025 Devendra. All rights reserved.</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
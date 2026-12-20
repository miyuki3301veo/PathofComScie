import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/navbar';
import Home from './pages/home';
import About from './pages/About';
import Contact from './pages/Contact';
import JourneyPage from './pages/JourneyPage';

function App() {
  return (
    <Router>
      <div className="relative isolate min-h-screen flex flex-col">
        <div className="app-parallax" aria-hidden="true" />
        <Navbar />
        <main className="relative flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/journey/:postId" element={<JourneyPage />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
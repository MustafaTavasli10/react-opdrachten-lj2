import { BrowserRouter, Route, Routes } from 'react-router';
import About from './src/pages/About';
import Contact from './src/pages/Contact';
import Home from './src/pages/Home';
import Navigation from './src/pages/Navigation';
import NoPage from './src/pages/NoPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route index element={<Home />} />
        <Route path="/about" element={<Navigation />} />
        <Route path="*" element={<NoPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
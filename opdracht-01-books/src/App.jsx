import { BrowserRouter, Route, Routes } from 'react-router';
import About from './Pages/About';
import Contact from './Pages/Contact';
import Home from './Pages/Home';
import Navigation from './Pages/Navigation';
import NoPage from './Pages/NoPage';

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
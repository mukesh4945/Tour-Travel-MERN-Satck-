import { BrowserRouter, Routes, Route } from "react-router-dom";
import Kashmir from "./pages/Kashmir";
import Contact from "./pages/Contact";
import Home from "./pages/Home";
import Destinations from "./components/Destinations";
import Booking from "./pages/BookinForm";



function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/kashmir" element={<Kashmir />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/destinations" element={<Destinations />} />
        <Route path="/booking" element={<Booking />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
import { Routes, Route } from "react-router-dom";
import Login from "./pages/Auth/Login";
import Signup from "./pages/Auth/Signup";

// Components(Section)
import Header from "./Layout/Header";
import Footer from "./Layout/Footer";

// Pages
import Home from "./pages/Home";
import Contact from "./pages/Contact";
import About from "./pages/About";
import Team from "./pages/Team";
import Profile from "./pages/Profile";
import LearnMore from "./pages/LearnMore";



function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/profile" element={<Profile />} /> {/* NEW */}
        <Route path="team" element={<Team />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="/learn-more" element={<LearnMore />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;

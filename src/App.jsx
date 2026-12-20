import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import ClubsLayout from "./layouts/ClubsLayout";
import Clubs from "./pages/Clubs";
import ClubDetails from "./pages/ClubDetails";
import Favorites from "./pages/Favorites";
import NotFound from "./pages/NotFound";
import Navigation from "./components/Navigation"
import About from "./pages/About"
import Contact from "./pages/Contact";

function App() {
  return (
    <>
    <Navigation/>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/clubs" element={<ClubsLayout />}>
        <Route index element={<Clubs />} />
        <Route path="favorites" element={<Favorites />} />
        <Route path=":clubId" element={<ClubDetails />} />
      </Route>
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
    </>
  );
}
export default App;

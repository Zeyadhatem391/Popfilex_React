import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Footer from "./components/Footer";
import Movies from "./Allmovies";
import About from "./pages/About";
import Contact from "./pages/Contact";
import GenrePage from "./components/GenrePage";
import MovieDetails from "./components/MovieDetails";
import Auth from "./pages/Auth";
import Favorites from "./pages/Favorites";
import Profile from "./pages/Profile";
import AddProfile from "./pages/AddProfile";
import EditProfile from "./pages/EditProfile";
import { UserProvider } from "./UserContext";

const AppContent = () => {
  const location = useLocation();
  const hideLayout = ["/about", "/contact", "/profile" , "/login"].includes(
    location.pathname
  );

  return (
    <>

      {!hideLayout && <Navbar />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movies" element={<Movies />} />
        <Route path="/genre/:id/:name" element={<GenrePage />} />
        <Route path="/movie/:movieId" element={<MovieDetails />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/login" element={<Auth />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/profile/create" element={<AddProfile />} />
        <Route path="/edit-profile" element={<EditProfile />} />
      </Routes>
      {!hideLayout && <Footer />}
    </>
  );
};

const App = () => {
  return (
    <Router>
      <UserProvider>
        <AppContent />
      </UserProvider>
    </Router>
  );
};

export default App;

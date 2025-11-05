import { Route, Routes } from "react-router-dom";
import "./App.css";
import Home from "./Home";
import About from "./About"
import Contact from "./Contact"
import Testimony from "./Testimony"
import Blog from "./Blog"
import Header from "./Header";


function App() {
  return (
    <>
    <Header/>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/About" element={<About/>}/>
        <Route path="/Contact" element={<Contact/>} />
        <Route path="/Blog" element={<Blog/>} />
        <Route path="/Testimony" element={<Testimony/>} />
        
      </Routes>
    </>
  );
}

export default App;

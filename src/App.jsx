import "./App.css";
import { Route, Routes } from "react-router-dom";
import { BackgroundLinesDemo } from "./components/BackgroundLinesDemo";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";

function App() {

  useEffect(() => {
    AOS.init();
    AOS.refresh();
  }, []);

  return (
    <>
      <Routes>
        <Route path="/" element={<BackgroundLinesDemo />}></Route>
        <Route path="/signup" element={<Signup/>}></Route>
        <Route path="/login" element={<Login/>}></Route>

        {/* working on */}
        <Route path="/dashboard" element={<Dashboard/>}></Route>
      </Routes>
      
    </>
  );
}

export default App;

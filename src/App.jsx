import React from "react";
import Navbar from "./layout/Navbar";
import Hero from "../src/sections/Hero";
import About from "../src/sections/About";
import Projects from "../src/sections/Projects";

import Contacts from "../src/sections/Contacts";

function App() {
  return (
    <div className=" min-h-screen overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Contacts />
      </main>
    </div>
  );
}

export default App;

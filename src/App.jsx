import React from "react";
import { Route, Routes } from "react-router-dom";
import Layout from "./Components/Hoc/Layout";
import Home from "./Components/Page/Home";
import About from "./Components/Page/About";

function App() {
  return (
    <div>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;

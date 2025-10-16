import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import First from "./pages/First";
import Second from "./pages/Second";
import Third from "./pages/Third";
import Forth from "./pages/Forth";
import Fifth from "./pages/Fifth";
import Sixth from "./pages/Sixth";
import Seventh from "./pages/Seventh";



function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div>

      <First />
      <Second />
      <Third />
      <Forth />
      <Fifth />
      <Sixth />
      <Seventh />
     
    </div>
  );
}

export default App;
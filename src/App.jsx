import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
// import './App.css'
import Header from "./Header";
import City from "./city";
import Collegedata from "./Collegedata";
import Clock from "./Clock";
import Example from "./Example";
import { Useaction } from "./Useaction";

function App() {
  const [Color, setColor] = useState("red");
  const [fru, seefru] = useState("Apple");
  const handlefru = () => {
    seefru("banana");
  };

  return (
    <div>
      {/* <Example/> */}
      <h1 className="bg-red-500">Tailwind Working 🎉</h1>

      <Useaction />

      {/* <h1>Digi clock</h1>
    <select onChange={(event)=>setColor(event.target.value)}>
      <option value={"red"}>Red</option>
      <option value={"orange"}>Orange</option>
      <option value={"blue"}>Blue</option>
      </select>
    <Clock Color={Color}/>
      <City/>
      <Collegedata/> */}
      {/* <Dynamicsyle/>   */}
    </div>
  );
}

export default App;

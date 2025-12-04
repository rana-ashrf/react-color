import React, { useState } from 'react';
import { Button } from 'react-bootstrap';

function Color() {
    const [color,setColor]=useState("white")
  return (
    <div style={{
        height: "100vh",
        backgroundColor: color,
        transition: "0.3s"
      }}>
        <h1 style={{backgroundColor:"red"}}>Background Color Change</h1>
        <p style={{fontWeight:"bold", color: color === "black" ? "white" : "black"}}>Click the below button to change the background color</p>
        <button onClick={()=>setColor(prev=>(prev === "white" ? "black" : "white"))}>Switch Theme</button>
    </div>
  )
}

export default Color;
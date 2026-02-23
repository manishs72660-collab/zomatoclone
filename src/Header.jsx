import React, { useState } from "react"
import Reactdom from "react-dom/client"
export default function Header(){
  const[name,setname]=useState("");
  return (
    <div className="navbar">
      <div className="logo">
        <img src="https://b.zmtcdn.com/web_assets/b40b97e677bc7b2ca77c58c61db266fe1603954218.png" alt="" height="50px" width="150px" />
      </div>
      <input type="text" placeholder="Search for resturant ,cuisine or a dish" value={name}  onChange={(e) => setname(e.target.value)}  className="search"/>
      <button>Search</button>
      <div className="profile">
        <button className="pro">Login</button>
        <button>bag()</button>
        <button className="pro">Signup</button>
      </div>
    </div>
  )
}
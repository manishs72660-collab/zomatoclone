import React, { useState } from "react";
import Reactdom from "react-dom/client"
import Card from "./Card";
import foodItems from "./assets";
let data=[...foodItems];
function Header(){
  return (
    <div className="navbar">
      <div className="logo">
        <img src="https://b.zmtcdn.com/web_assets/b40b97e677bc7b2ca77c58c61db266fe1603954218.png" alt="" height="50px" width="150px" />
      </div>
      <input type="text" placeholder="Search for resturant ,cuisine or a dish" className="search" onChange={(e)=>{setname(e.target.value)}}/>
      <button>Search</button>
      <div className="profile">
        <button className="pro">Login</button>
        <button className="pro">Signup</button>
      </div>
    </div>
  )
}
function App(){

  let [alldata]=useState(data);
  let[arr,setarr]=useState(data);
  let[name,setname]=useState("");
  function sorting(){
    const sortarr=[...arr].sort((a,b)=>a.price-b.price);
    setarr(sortarr);
  }
  
  function Search(name){
    const namefilter=alldata.filter((value)(
      value.category==name
    ))
    setarr(namefilter);
  }


  function filtering(category){
    const filtered = alldata.filter(
    item => item.category === category
  );
    setarr(filtered)
  }

// function Header(){
//   return (
//     <div className="navbar">
//       <div className="logo">
//         <img src="https://b.zmtcdn.com/web_assets/b40b97e677bc7b2ca77c58c61db266fe1603954218.png" alt="" height="50px" width="150px" />
//       </div>
//       <input type="text" name="" id=""  className="search" placeholder="search by category..." onChange={(e)=>{}}/>
//       <button onClick={()=>Search(name)}>Search</button>
//       <div className="profile">
//         <button className="pro">Login</button>
//         <button className="pro">Signup</button>
//       </div>
//     </div>
//   )
// }


  return (
    <>
    <Header/>
    <button className="sort" onClick={sorting}>Sort by price</button>
    <button className="but" onClick={()=>setarr(alldata)}>All</button>
    <button className="but" onClick={()=>filtering("chicken")}>Chicken</button>
    <button className="but" onClick={()=>filtering("veg")}>veg</button>
    <button className="but" onClick={()=>filtering("pizza")}>pizza</button>
    <button className="but" onClick={()=>filtering("chinese")}>chinese</button>
    <button className="but" onClick={()=>filtering("colddrink")}>colddrink</button>
    <div className="card-container">
        {arr.map((value,index)=>
        <Card
        key={index}
        image={value.img}
        name={value.name}
        hotel_name={value.hotel_name}
        price={value.price}
        rating={value.rating}
        />
        )}
    </div>
    </>
  )
}

const root=Reactdom.createRoot(document.getElementById("root")).render(<App/>);
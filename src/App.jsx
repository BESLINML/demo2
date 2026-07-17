import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Header from "./Pages/Header";
import Home from "./Pages/Home";
import Login from "./Pages/Login";
import Filtercourse from "./Products/Filtercourse";
import './App.css'



export default function App(){
   return(
    <>
      <BrowserRouter>
         <Header/>
           <Routes>
              <Route path="/" element={<Home/>}/>
              <Route path="/Filtercourse/:id" element={<Filtercourse/>}/>
              <Route path="/Login" element={<Login/>}/>
           </Routes>
         
      </BrowserRouter>
    </>
   )
}
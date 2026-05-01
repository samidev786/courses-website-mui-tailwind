import { useState } from 'react'
import './App.css'
import Login from './components/login'
import Footer from "./components/footer"
import Navbar from "./components/navbar"
import Courses from "./components/courses"
import Home from "./components/home"
import {Routes, Route}  from "react-router-dom"

function App() {
  return(
    <>
   <Routes>
   <Route path='/' element={<Home />}></Route>
   <Route path='/courses' element={<Courses />}></Route>
   <Route path='/login' element={<Login />}></Route>

   </Routes>

    </>
  )
}

export default App

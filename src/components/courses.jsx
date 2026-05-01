import Navbar from "./navbar";
import Footer from "./footer";
import {Card,Container,Grid} from "@mui/material"
import { IoSearch } from "react-icons/io5";
import { FaReact } from "react-icons/fa";
import { useEffect, useState } from "react";
const Courses = () => {

    return(
        <div >
        <Navbar></Navbar>
        <section className="h-[100vh] mb-[100px]">
            <Container>
            <div className="flex justify-between items-center flex-wrap">
                <div>
                    <h1 className="text-[3rem] font-[700] text-[#4D4D4D]">Explore Courses</h1>
                <p className="text-[#6D6D6D] text-[18px]">Hand-picked programs across engineering, design, data and growth.</p>
                </div>
                <div className="flex px-2 items-center gap-0 rounded-[1rem] w-[300px] mt-3 border-[#c1c1c1] border-[2px]">
                 <IoSearch />
                 <input placeholder="Search Courses" type="text" className="w-[100%] px-1 rounded-[1rem] h-fit py-3 outline-none" />
                </div>
            </div>
            <Grid container spacing={2} sx={{marginTop:"3rem"}}>
              <Grid  item size={{xl:4,lg:4, md:4, sm:6,xs:12}} sx={{boxShadow:"0px 0px 3px grey",padding:'1rem',borderRadius:"1rem"}}>
                <div className="bg-purple-500 mb-4 w-fit p-3 rounded-[15px]"><FaReact color="#fff" style={{width:"2rem", height:"auto"}}/></div>
                <p className="text-[#868686] text-[0.9rem]">Intermediate · 8 weeks</p>
                <h2 className="font-semibold text-[1.4rem]">React Mastery</h2>
                <p className="text-[#6a6a6a] text-[0.95rem] mt-1">Build modern, fast, scalable user interfaces with React 18.</p>
                <button className="w-[100%] py-2 rounded-[12px] mt-[15px] bg-[#fff] font-semibold text-purple-600 border-purple-400 border-[1px]">View Details</button>
              </Grid>
               <Grid  item size={{xl:4,lg:4, md:4, sm:6,xs:12}} sx={{boxShadow:"0px 0px 3px grey",padding:'1rem',borderRadius:"1rem"}}>
                <div className="bg-purple-500 mb-4 w-fit p-3 rounded-[15px]"><FaReact color="#fff" style={{width:"2rem", height:"auto"}}/></div>
                <p className="text-[#868686] text-[0.9rem]">Intermediate · 8 weeks</p>
                <h2 className="font-semibold text-[1.4rem]">React Mastery</h2>
                <p className="text-[#6a6a6a] text-[0.95rem] mt-1">Build modern, fast, scalable user interfaces with React 18.</p>
                <button className="w-[100%] py-2 rounded-[12px] mt-[15px] bg-[#fff] font-semibold text-purple-600 border-purple-400 border-[1px]">View Details</button>
              </Grid>
               <Grid  item size={{xl:4,lg:4, md:4, sm:6,xs:12}} sx={{boxShadow:"0px 0px 3px grey",padding:'1rem',borderRadius:"1rem"}}>
                <div className="bg-purple-500 mb-4 w-fit p-3 rounded-[15px]"><FaReact color="#fff" style={{width:"2rem", height:"auto"}}/></div>
                <p className="text-[#868686] text-[0.9rem]">Intermediate · 8 weeks</p>
                <h2 className="font-semibold text-[1.4rem]">React Mastery</h2>
                <p className="text-[#6a6a6a] text-[0.95rem] mt-1">Build modern, fast, scalable user interfaces with React 18.</p>
                <button className="w-[100%] py-2 rounded-[12px] mt-[15px] bg-[#fff] font-semibold text-purple-600 border-purple-400 border-[1px]">View Details</button>
              </Grid>
               <Grid  item size={{xl:4,lg:4, md:4, sm:6,xs:12}} sx={{boxShadow:"0px 0px 3px grey",padding:'1rem',borderRadius:"1rem"}}>
                <div className="bg-purple-500 mb-4 w-fit p-3 rounded-[15px]"><FaReact color="#fff" style={{width:"2rem", height:"auto"}}/></div>
                <p className="text-[#868686] text-[0.9rem]">Intermediate · 8 weeks</p>
                <h2 className="font-semibold text-[1.4rem]">React Mastery</h2>
                <p className="text-[#6a6a6a] text-[0.95rem] mt-1">Build modern, fast, scalable user interfaces with React 18.</p>
                <button className="w-[100%] py-2 rounded-[12px] mt-[15px] bg-[#fff] font-semibold text-purple-600 border-purple-400 border-[1px]">View Details</button>
              </Grid>
               <Grid  item size={{xl:4,lg:4, md:4, sm:6,xs:12}} sx={{boxShadow:"0px 0px 3px grey",padding:'1rem',borderRadius:"1rem"}}>
                <div className="bg-purple-500 mb-4 w-fit p-3 rounded-[15px]"><FaReact color="#fff" style={{width:"2rem", height:"auto"}}/></div>
                <p className="text-[#868686] text-[0.9rem]">Intermediate · 8 weeks</p>
                <h2 className="font-semibold text-[1.4rem]">React Mastery</h2>
                <p className="text-[#6a6a6a] text-[0.95rem] mt-1">Build modern, fast, scalable user interfaces with React 18.</p>
                <button className="w-[100%] py-2 rounded-[12px] mt-[15px] bg-[#fff] font-semibold text-purple-600 border-purple-400 border-[1px]">View Details</button>
              </Grid>
               <Grid  item size={{xl:4,lg:4, md:4, sm:6,xs:12}} sx={{boxShadow:"0px 0px 3px grey",padding:'1rem',borderRadius:"1rem"}}>
                <div className="bg-purple-500 mb-4 w-fit p-3 rounded-[15px]"><FaReact color="#fff" style={{width:"2rem", height:"auto"}}/></div>
                <p className="text-[#868686] text-[0.9rem]">Intermediate · 8 weeks</p>
                <h2 className="font-semibold text-[1.4rem]">React Mastery</h2>
                <p className="text-[#6a6a6a] text-[0.95rem] mt-1">Build modern, fast, scalable user interfaces with React 18.</p>
                <button className="w-[100%] py-2 rounded-[12px] mt-[15px] bg-[#fff] font-semibold text-purple-600 border-purple-400 border-[1px]">View Details</button>
              </Grid>
               <Grid  item size={{xl:4,lg:4, md:4, sm:6,xs:12}} sx={{boxShadow:"0px 0px 3px grey",padding:'1rem',borderRadius:"1rem"}}>
                <div className="bg-purple-500 mb-4 w-fit p-3 rounded-[15px]"><FaReact color="#fff" style={{width:"2rem", height:"auto"}}/></div>
                <p className="text-[#868686] text-[0.9rem]">Intermediate · 8 weeks</p>
                <h2 className="font-semibold text-[1.4rem]">React Mastery</h2>
                <p className="text-[#6a6a6a] text-[0.95rem] mt-1">Build modern, fast, scalable user interfaces with React 18.</p>
                <button className="w-[100%] py-2 rounded-[12px] mt-[15px] bg-[#fff] font-semibold text-purple-600 border-purple-400 border-[1px]">View Details</button>
              </Grid>
               <Grid  item size={{xl:4,lg:4, md:4, sm:6,xs:12}} sx={{boxShadow:"0px 0px 3px grey",padding:'1rem',borderRadius:"1rem"}}>
                <div className="bg-purple-500 mb-4 w-fit p-3 rounded-[15px]"><FaReact color="#fff" style={{width:"2rem", height:"auto"}}/></div>
                <p className="text-[#868686] text-[0.9rem]">Intermediate · 8 weeks</p>
                <h2 className="font-semibold text-[1.4rem]">React Mastery</h2>
                <p className="text-[#6a6a6a] text-[0.95rem] mt-1">Build modern, fast, scalable user interfaces with React 18.</p>
                <button className="w-[100%] py-2 rounded-[12px] mt-[15px] bg-[#fff] font-semibold text-purple-600 border-purple-400 border-[1px]">View Details</button>
              </Grid>
            </Grid>
            </Container>
        </section>
        </div>
    )
}
export default Courses
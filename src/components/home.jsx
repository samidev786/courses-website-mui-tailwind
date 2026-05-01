import Navbar from "./navbar";
import Footer from "./footer"
import { Grid } from "@mui/material";
const Home = () => {
    return(
        <section className="flex flex-col">
        <Navbar></Navbar>
        <Grid container className="flex flex-grow items-center flex-wrap w-[90%] mx-auto mt-[3rem]">
            <Grid size={{xs:12,sm:12, md:12,lg:6,xl:6}} item className="w-[50%]">
                <p className="text-blue-800 font-medium">New courses every week</p>
                <h1 className="font-bold text-[3.5rem] leading-[2.5rem] mt-[2rem]">Upgrade Your</h1>
                <h1 className="mb-[2rem] text-purple-600 font-bold text-[3.5rem]">Skills Online</h1>
                <p className=" text-[#656565] text-[1.2rem]">Join thousands of learners building tomorrow's skills today. Curated courses, expert mentors, and a delightful learning experience.</p>
                <button className="bg-purple-500 text-[#fff] px-5 py-2 my-7 text-[1.2rem] rounded-[0.8rem] font-medium">Browse Courses</button>
                <button className="bg-[#fff] text-purple-500 border-[1px] ml-3 border-purple-500 px-5 py-2 my-7 text-[1.2rem] rounded-[0.8rem] font-medium">Sign in</button>
            </Grid>
            <Grid size={{xs:12,sm:12, md:12,lg:6,xl:6}} item className="flex justify-center items-center w-[50%]">
            <img className="w-[400px] h-auto" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQylhPDpx2G97n1sZajjm13CDvpUu7PT9lDKw&s" alt="study" loading="lazy" />
            </Grid>
        </Grid>
        <Footer></Footer>
        </section>
    )
}
export default Home
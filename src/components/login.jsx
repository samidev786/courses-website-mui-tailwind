import { IoSchool } from "react-icons/io5";
import { MdOutlineMarkEmailUnread } from "react-icons/md";
import { RiLockPasswordLine } from "react-icons/ri";
import Navbar from "./navbar"
import Footer from './footer'
const Login = () => {
    return (
        <section>
        <Navbar></Navbar>
        <div className="h-[100vh] w-[100vw] flex justify-center items-center">
            <div className="w-fit px-[2rem] py-[3rem] rounded-[1.8rem] shadow-[0_0px_4px_0px_#000] flex flex-col mx-[10px]">
            <IoSchool className="self-center w-[50px] h-auto"/>
            <h3 className="text-center text-3xl font-bold mb-[0.5rem]">Welcome back</h3>
            <p className="text-center mb-[2rem] text-[#444]">Sign in to continue your learning journey</p>

            {/* input field  */}
            <div className="mb-[1rem] rounded-[15px] flex items-center border-[1px] border-gray-300 p-[12px] gap-[7px]">
                <MdOutlineMarkEmailUnread className="w-[25px] h-auto"/>
                 <input type="email" className="outline-none w-[200px] text-[17px]" placeholder="you@example.com" />
            </div>
            <div className="rounded-[15px] flex items-center border-[1px] border-gray-300 p-[12px] gap-[7px]">
                <RiLockPasswordLine  className="w-[25px] h-auto"/>
                 <input type="email" className="outline-none w-[200px] text-[17px]" placeholder="password" />
            </div>
            

            {/* extra actions  */}
            <div className="mt-[15px] flex justify-between">
                <div className="flex gap-[5px]">
                    <input type="checkbox" name="" id="" />
                    <p className="text-[#444]">Remember me</p>
                </div>
                <p className="text-blue-600 font-medium">Forgot?</p>
            </div>

            <button className="w-100 p-[8px] bg-purple-500 text-[#fff] font-medium text-[20px] rounded-[10px] mt-[20px]">Login</button>
        </div>
        </div>
        <Footer></Footer>
        </section>
    )
}

export default Login
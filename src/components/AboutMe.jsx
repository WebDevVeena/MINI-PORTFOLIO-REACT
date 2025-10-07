import { faHome } from "@fortawesome/free-solid-svg-icons";
import profile from '../assets/modal.jpg';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link } from "react-router";

const AboutMe = () => {
    return ( 
        <div className="w-4xl mx-auto flex justify-between h-screen items-center">
            <div className="w-[40%] text-center">
                <img src={profile} className="w-full h-full object-cover" alt="" />
                <Link to='/' className="inline-block mt-5 px-5 py-1 bg-gradient-to-bl from-blue-200 to-blue-600 text-white font-medium text-md rounded-md cursor-pointer hover:scale-105 duration-500">Home <FontAwesomeIcon icon={faHome} /></Link>
            </div>
            <div className="w-1/2">
                <h1 className="text-2xl font-semibold">About Me</h1>
                <p className="pt-5 text-justify">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Omnis voluptatibus, voluptatum fugit aliquid adipisci cum numquam facilis repellat dolor ipsam accusamus quis quidem maiores expedita.</p>
                <p className="pt-5 text-justify">Lorem ipsum dolor sit amet consectetur adipisicing elit. Illum, rem necessitatibus. Atque, vitae! Ut reiciendis earum laborum eius. Odit, libero?</p>
            </div>
        </div>
    )
}

export default AboutMe;
import React from "react";
import { MdOutlineEmail } from "react-icons/md";
import { CiLinkedin } from "react-icons/ci";
import { FaGithub } from "react-icons/fa";

const Footer = () => {
  return (
    <div
      id="Footer"
      className="flex justify-around bg-[#465697] text-white p-5 md:p-5 items-center"
    >
      <div>
        <h1 className="text-2xl md:text-6xl font-bold">Contact</h1>
        <h3 className="text-sm md:text-2xl font-normal">
          Feel Free To reach out!
        </h3>
      </div>

      <ul className="text-sm md:text-xl">
        <li className="flex gap-1 items-center">
          <MdOutlineEmail size={20} />
          <a href="mailto:rehmatullahkhan37@gmail.com">rehmatullahkhan37@gmail.com</a>
        </li>
        <li className="flex gap-1 items-center">
          <CiLinkedin />
         <a href="https://linkdlin.com/in/rehmatullah-khan-504b00163" target="_blank">linkdlin.com/in/rehmatullah-khan-504b00163</a> 
        </li>
        <li className="flex gap-1 items-center">
          <FaGithub />
         <a href="https://github.com/rehmatullakhan" target="_blank">github.com/Rehmatullakhan</a> 
        </li>
      </ul>
    </div>
  );
};

export default Footer;

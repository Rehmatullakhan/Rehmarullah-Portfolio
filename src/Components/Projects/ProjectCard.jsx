import React from "react";
import bannerImg from "../../assets/erp1.png";
const ProjectCard = ({ title, main, demo , source,sourceBackend="h",images }) => {
  return (
    <div className="p-3 md:p-6 flex flex-col w-80 bg-[#0c0e19] shadow-xl shadow-slate-900 rounded-2xl">
      {/* <img className="p-4" src={image} alt="" /> */}

<div className="flex gap-3 overflow-x-auto p-2">
  {images?.map((img,index)=>(
<img className="rounded-lg w-72 h-40 object-cover flex-shrink-0" key={index}
src={img}
/>

  ))}
</div>

      <h3 className="px-4 text-xl md:text-2xl font-bold leading-normal">
        {title}
      </h3>
      <p className="px-4 text-sm md:text-md leading-tight py-2">{main}</p>
      <div className="mt-1 p-2 md:p-1 flex gap-1 md:gap-1">
        <button className="md:mt-5 text-white py-2 px-3 text-sm md:text-lg md:py-2 md:px-4 hover:opacity-85 duration-300 hover:scale-105 font-semibold rounded-3xl bg-[#465697]">
          <a href={demo} target="_blank">Demo</a>
        </button>
        <button className="md:mt-5 text-white py-2 px-3 text-sm md:text-lg md:py-2 md:px-4 hover:opacity-85 duration-300 hover:scale-105 font-semibold rounded-3xl bg-[#465697]">
         <a href={source}  target="_blank">Source Code</a> 
           
        </button>
         <button className="md:mt-5 text-white py-2 px-3 text-sm md:text-lg md:py-2 md:px-4 hover:opacity-85 duration-300 hover:scale-105 font-semibold rounded-3xl bg-[#465697]">
         <a href={sourceBackend}  target="_blank">Backend</a> 
           
        </button>
      </div>
    </div>
  );
};

export default ProjectCard;

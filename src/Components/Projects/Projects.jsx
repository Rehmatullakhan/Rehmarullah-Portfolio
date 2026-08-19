import React from "react";
import ProjectCard from "./ProjectCard";
import erp1 from "../../assets/erp1.png";
import erp2 from "../../assets/erpcourse.png";
import erp3 from "../../assets/erpc.png";
import linkedin1 from "../../assets/linkedin1.png" 
import linkedin2 from "../../assets/linkedin2.png"
import linkedin3 from "../../assets/linkedin3.png"
import tic1 from "../../assets/tic1.png";
import tic2 from "../../assets/tic2.png";
import tic3 from "../../assets/tic3.png";
import food1 from "../../assets/foody1.png";
import food2 from "../../assets/foody2.png";
import food3 from "../../assets/foody3.png";
import ws1 from "../../assets/wscube1.png";
import ws2 from "../../assets/wscube2.png";
import ws3 from "../../assets/wscube3.png";
import netflix1 from "../../assets/netflix1.png";
import netflix2 from "../../assets/netflix2.png";
import netflix3 from "../../assets/netflix3.png";
import rock1 from "../../assets/rock1 (1).png";
import rock2 from "../../assets/rock1 (2).png";
import rock3 from "../../assets/rock1 (3).png";
import mee1 from "../../assets/media (1).png";
import mee2 from "../../assets/media (2).png";
import mee3 from "../../assets/media (3).png";
import { MdShop2 } from "react-icons/md";
import sh1 from "../../assets/sh5 (1).png"
import sh2 from "../../assets/sh5 (2).png"
import sh3 from "../../assets/sh5 (3).png"
import sh4 from "../../assets/sh5 (4).png"
import sh5 from "../../assets/sh5 (5).png"
import sh6 from "../../assets/sh5 (6).png"




const Projects = () => {
  return (
    <div id="Projects" className="p-10 md:p-24 text-white ">
      <h1 className="text-2xl md:text-4xl text-white font-bold">Projects</h1>
      <div className="py-12 px-8 flex flex-wrap gap-5">
        <ProjectCard
          images={[erp1,erp2,erp3 ]}
          title="Student Enrollment System"
          main="This is a student enrollment system built in MERN Stack. Admin can upload the courses and student can
          enroll in that courses with their student_ids"
          demo="https://enrollment-system-red.vercel.app"
          source="https://github.com/Rehmatullakhan/enrollment-system"
      //    sourceBackend="https://github.com/Rehmatullakhan/enrollment-system-backend"
        />
        <ProjectCard
         images={[sh1,sh2,sh3,sh4,sh5,sh6]}
          title="E-commerce Website"
          main="This is a ecommerce website builtin nextjs. user can place item automatically to whatsapp after checkout and filling form" 
          demo="https://chotu-shop.vercel.app/"
          source="https://github.com/Rehmatullakhan/Chotu-Shop.git"
       
          />
        <ProjectCard
         images={[mee1 ,mee2, mee3 ]}
          title="Media Search"
          main="This is a media search website built in React and RTK for state management"
       demo="https://redux-practice-project.vercel.app"
       source="https://github.com/Rehmatullakhan/redux-practice-project.git"

       />
        <ProjectCard
           images={[rock1,rock2,rock3]}
          title="Rock Paper Scissor"
          main="Rock Paper Scissor game built in html, css and JS"
      demo="https://rock-paper-scissor-game-gold-psi.vercel.app"
      source="https://github.com/Rehmatullakhan/Rock-Paper-Scissor-Game.git"
    />
      <ProjectCard
       images={[netflix1,netflix2,netflix3]}
          title="Netflix Clone"
          main="netflix clone built in html css and JS"
      demo="https://newname-green.vercel.app"
      source="https://github.com/Rehmatullakhan/newname.git"
    />
      <ProjectCard
        images={[ws1,ws2,ws3]}
          title="WS cube clone"
          main="this is WScube tech clone built in bootstrap. "
           demo="https://bootstrap-henna-six.vercel.app"
           source="https://github.com/Rehmatullakhan/bootstrap.git"
      />
 <ProjectCard
  images={[food1,food2,food3]}
          title="Foodzone"
          main="this is a food menu app website. RTK features are used in it"
           demo=" https://foodzone-4.vercel.app"
               source="https://github.com/Rehmatullakhan/foodzone-4.git"

     />
    <ProjectCard
      images={[tic1,tic2,tic3]}
          title="Tic Tac Toe"
          main="Tic Tac Toe game built in html css and JS"
     demo="  https://tic-tac-toe-game-beta-gilt.vercel.app"
     source="https://github.com/Rehmatullakhan/tic-tac-toe-game.git"
/>
   <ProjectCard
      images={[linkedin1,linkedin2,linkedin3]}
          title="Linkedin clone"
          main="Linkedin clone built in html css and JS"
     demo="https://linked-in-clone-lake.vercel.app"
     source="https://github.com/Rehmatullakhan/LinkedInClone.git"
/>
  
      </div>
    </div>
  );
};

export default Projects;

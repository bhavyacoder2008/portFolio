import Header from "./Header";
import img from "../assets/Frame 1.png";
import {
  FaInstagram,
  FaWhatsapp,
  FaLinkedinIn,
  FaGithub,
  FaDiscord,
} from "react-icons/fa";
import Typing from "./Typing";
import Projects from "./Projects";
import ssi from "../assets/projectimg/image1.png";
import portfolio from "../assets/projectimg/image.png";
import vortex from "../assets/projectimg/image2.png";
import { motion } from "motion/react";

const Background = ({ pop, toggle }) => {
  return (
    <>
      <Header pop={pop} togglePopup={toggle} />
      <div className="">
        <div className="grid grid-cols-[1fr_auto] gap-8 bg-transparent">
          <div className="flex items-center bg-[#111] w-auto">
            <div className="relative">
              <img
                src={img}
                alt=""
                className="w-auto sm:w-96 md:w-[420px] lg:w-[500px] xl:w-[550px] object-contain "
              />
              <div className="z-30 sm:w-[640px] text-center text-nowrap w-auto">
                <div
                  className="font-fera text-sm sm:text-2xl md:text-3xl
        bg-[#0f172a] 
        text-green-400
        sm:px-6 sm:py-4
        rounded-xl
        shadow-lg shadow-black/40
        border border-green-400/20
        hover:scale-105
        transition-all duration-300
        tracking-wide
        backdrop-blur-md
    "
                >
                  $<div className="text-yellow-500 inline">echo </div>
                  <Typing />
                </div>
              </div>
              <div className="hidden md:block absolute left-full top-1/4 -translate-y-1/2 ml-6 ">
                <div className="text-4xl text-nowrap">
                  <motion.h1 className="text-6xl m-4 font-mono text-yellow-500"
                  initial = {{
                    scale:0.4,
                    opacity: 0
                  }}
                  animate = {{
                    scale:1,
                    opacity: 1
                  }}
                  transition = {{
                    duration: 0.3,
                    delay: 0.2
                  }}
                  >
                    "Hello, Everyone"
                  </motion.h1>
                  <h5 className="text-gray-300 m-8">I'm Bhavya Minocha</h5>
                  <p className="text-gray-300 m-8">An amateur Web Developer</p>
                  <p className="text-gray-300 m-8">
                    I try to make cool Websites (sometimes)
                  </p>
                  <p className="text-gray-300 m-8">
                    Check out{" "}
                    <motion.div
                      className="bg-blue-600 text-white sm:py-2 sm:max-h-14 sm:m- sm:px-6 px-1 py-3  rounded-xl font-semibold  hover:bg-green-700 shadow-lg hover:shadow-2x cursor-pointer sm:text-3xl h-auto w-fit text-xs hidden md:inline"
                      animate = {{
                        scale: 1,
                        rotate: 0
                      }}
                        whileHover={{
                            scale: 1.2,
                            rotate: 20
                        }}
                    >
                      <a href="#project">My work</a>
                    </motion.div>
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="ml-auto w-fit flex flex-col gap-4 mt-12 sm:gap-16">
            <div className="text-green-500 text-xl sm:text-6xl hover:scale-110">
              <a href="https://wa.me/917701939134" target="_blank" className="">
                <FaWhatsapp />
              </a>
            </div>
            <div className="text-xl sm:text-6xl hover:scale-110">
              <a
                href="https://www.instagram.com/bhavyaminocha1?igsh=bzFycnBwc2tmYWFm"
                target="_blank"
              >
                <FaInstagram />
              </a>
            </div>
            <div className="text-blue-700 text-xl sm:text-6xl hover:scale-110">
              <a
                href="https://www.linkedin.com/in/bhavya-minocha-b09630369?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                target="_blank"
              >
                <FaLinkedinIn />
              </a>
            </div>
            <div className="sm:text-6xl hover:scale-110">
              <a href="https://github.com/bhavyacoder2008" target="_blank">
                <FaGithub />
              </a>
            </div>
            <div className="sm:text-6xl hover:scale-110">
              <a
                href="https://discord.com/users/1466365855649763368"
                target="_blank"
              >
                <FaDiscord />
              </a>
            </div>
          </div>
        </div>
        <div className="max-md:block hidden text-xl ">
          <div className="text-nowrap">
            <h1 className=" m-2 font-mono text-yellow-500">
              "Hello, Everyone"
            </h1>
            <h5 className="text-gray-300-700 m-2 text-lg">
              I'm Bhavya Minocha
            </h5>
            <h4 className="text-gray-300-700 m-2 text-lg">
              An amateur Web Developer
            </h4>
            <p className="text-lg">I try to make cool Websites (sometimes)</p>
            <br />
            <p>
              Check out{" "}
              <div
                className="bg-blue-600 text-white rounded-xl font-semibold 
                          hover:bg-green-700 hover:scale-105 transition-all duration-300 
                              shadow-lg hover:shadow-2x cursor-pointer inline mt-12 h-auto items-start justify-start text-xs p-2 max-w-fit"
              >
                <a href="#project">My work</a>
              </div>
            </p>
          </div>
        </div>
        <div className="" id="project">
          <div className="text-lg text-center md:text-3xl md:mt-12 mt-32 text-teal-500 font-bold underline">
            Click On the Cards to visit The Sites
          </div>
          <div
            className="mt-24 grid md:grid-cols-[1fr_1fr] grid-cols-[1fr] gap-20 sm:gap-32 "
            id="project"
          >
            <div>
              <Projects
                image={vortex}
                link={`https://vortex-blue-eight.vercel.app/`}
                description={{
                  name: "Vortex",
                  desc: "A Social Media website where users can create an account, post their thoughts, like and comment on other posts. It is built using the MERN stack (MongoDB, Express.js, React.js, Node.js). It is a responsive website that works on all devices. It has a clean and modern design. It is easy to navigate and use. It's backend is hosted on render so first time loading may take some time.",
                  tech: "MERN Stack",
                }}
              />
            </div>
            <div>
              <Projects
                image={ssi}
                link={`https://bhavyacoder2008.github.io/SSI/#/`}
                description={{
                  name: "Shine Scientific International",
                  desc: "A website for a company that provides scientific equipment and services. It is built using React . It is a responsive website that works on all devices. It has a clean and modern design. It is easy to navigate and use. It has a contact form that allows users to get in touch with the company.",
                  tech: "Frontend",
                }}
              />
            </div>
            <div>
              <Projects
                image={portfolio}
                link={`/`}
                description={{
                  name: "My Portfolio",
                  desc: "A website that showcases my skills and projects as a web developer. It is built in React and Tailwind CSS. It is a responsive wesite that works on all devices.",
                  tech: "Frontend",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Background;

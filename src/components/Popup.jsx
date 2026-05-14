import { FaReact, FaNodeJs } from "react-icons/fa";
import { SiMongodb, SiExpress } from "react-icons/si";

const Popup = ({ fun }) => {
  return (
    <div
      className="h-full flex items-center inset-0 justify-center bg-transparent p-4 fixed z-30 md:w-full backdrop-blur-sm transition-opacity duration-300"
      onClick={fun}
    >
      <div
        className="sm:w-full max-w-4xl backdrop-blur-md flex flex-col bg-[#161616] rounded-2xl shadow-2xl p-6 md:p-10 transform transition-all duration-300 ease-out scale-95 opacity-0 animate-popup "
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Section (Grid Layout) */}
        <div className="grid grid-cols-[1fr_auto] items-start">
          {" "}
          {/* items-start is vertical alignment and defaukt value of it is stretch matlab grid cell ki poori height lena which we don't want and 1fr auto means that h2 will take 1 fraction of width and cross would take auto width that is jitni use content ki hai*/}
          <h1 className="justify-self-center text-3xl md:text-6xl font-semibold text-blue-300">
            About Me
          </h1>
          <div
            className="justify-self-end text-2xl font-bold text-white hover:scale-150 transition-transform duration-200 cursor-pointer hover:text-red-600"
            onClick={fun}
          >
            {" "}
            {/* grid ke andar agar individual elements ko dekhna hai to justify-self and items-self se dekhna hoga */}
            &times;
          </div>
        </div>

        {/* Paragraph */}
        <p className="mt-6 text-base md:text-lg leading-relaxed text-gray-200">
          I'm Bhavya, a Computer Science student who loves building things with
          code. I'm currently focused on Full Stack Development, learning how
          modern web applications are designed and scaled. I enjoy building
          projects, and constantly exploring new fields and technologies. I have
          a passion for learning and am always looking for ways to improve my
          skills and knowledge.
        </p>
        <div>
          <h2 className="text-center text-3xl md:text-6xl my-4 text-teal-400">
            Tech Stack
          </h2>
          <div className="grid grid-cols-4 text-center">
            <div>
              <div className="hidden sm:block sm:text-3xl ">MongoDB</div>
              <div className="text-center justify-self-center p-4 md:m-4">
                <SiMongodb className="text-3xl sm:text-5xl text-green-500 hover:scale-110 cursor-pointer" />
              </div>
            </div>
            <div>
              <div className="hidden sm:block sm:text-3xl">ExpressJS</div>
              <div className="text-center justify-self-center p-4 md:m-4">
                <SiExpress className="text-3xl sm:text-6xl text-black-500 hover:scale-110 cursor-pointer" />
              </div>
            </div>
            <div>
              <div className="hidden sm:block sm:text-3xl">React</div>
              <div className="text-center justify-self-center p-4 md:m-4">
                <FaReact className="text-3xl sm:text-5xl text-blue-400 animate-slow-spin hover:scale-120 cursor-pointer" />
              </div>
            </div>
            <div>
              <div className="hidden sm:block sm:text-3xl">Node.JS</div>
              <div className="text-center justify-self-center p-4 md:m-4">
                <FaNodeJs className="text-3xl sm:text-5xl text-green-400 hover:scale-110 cursor-pointer" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Popup;

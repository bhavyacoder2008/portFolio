import vortex from "../assets/projectimg/image2.png";
import scientific from "../assets/projectimg/image1.png";

export const projects = [
  {
    id: "vortex",
    name: "Vortex",
    category: "Social platform",
    image: vortex,
    summary: "A space to share a thought. And start a conversation.",
    description:
      "A full-stack social app with accounts, posts, likes, and comments. Built to connect people through the things they share.",
    stack: ["MongoDB", "Express", "React", "Node.js"],
    url: "https://vortex-blue-eight.vercel.app/",
  },
  {
    id: "scientific",
    name: "Shine Scientific",
    category: "Business website",
    image: scientific,
    summary: "Bringing scientific equipment to the web.",
    description:
      "A React website for Shine Scientific International, presenting equipment and services with a direct path to enquiries.",
    stack: ["React", "JavaScript", "CSS"],
    url: "https://shinescientificinternational.vercel.app/",
  },
];

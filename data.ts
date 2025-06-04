import { AiFillLinkedin, AiOutlineGithub } from "react-icons/ai"
import {
  FaDiscord,
  FaRegListAlt,
  FaRegUser,
  FaTelegram,
  FaEye
} from "react-icons/fa"
import { FiSend } from "react-icons/fi"
import { MdComputer, MdDashboard } from "react-icons/md"
import {
  SiFigma,
  SiFirebase,
  SiFiverr,
  SiNextdotjs,
  SiNodedotjs,
} from "react-icons/si"
import About from "./components/aboutPage/About"
// import Blogs from "./components/blogsPage/Blogs"
// import DevBlogs from "./components/blogsPage/DevBlogs"
// import Contact from "./components/contactPage/Contact"
// import GuestBook from "./components/guestbookPage/GuestBook"
import Resume from "./components/resumePage/Resume"
// import Stats from "./components/statistics/Stats"
import Works from "./components/worksPage/Works"
import {
  ClientData,
  MenuData,
  ServiceData,
  SocialMedia,
  StatisticsData,
  TestimonialData,
} from "./types"

export const menus: MenuData[] = [
  {
    id: 1,
    label: "about",
    Icon: FaRegUser,
    Component: About,
  },
  {
    id: 2,
    label: "resume",
    Icon: FaRegListAlt,
    Component: Resume,
  },
  {
    id: 3,
    label: "works",
    Icon: FaEye,
    Component: Works,
  },
  // {
  //   id: 4,
  //   label: "blog",
  //   Icon: FaRegNewspaper,
  //   Component: DevBlogs,
  // },
  // {
  //   id: 5,
  //   label: "stats",
  //   Icon: MdDashboard,
  //   Component: Stats,
  // },
  // {
  //   id: 6,
  //   label: "contact",
  //   Icon: FiSend,
  //   Component: Contact,
  // },
  // {
  //   id: 7,
  //   label: "guest book",
  //   Icon: MdComputer,
  //   Component: GuestBook,
  // },
]

export const socialMedia: SocialMedia[] = [
  {
    id: 2,
    Icon: FaTelegram,
    label: "GitHub",
    logoColor: "#171515",
    mediaUrl: "https://www.github.com/athenaweb629",
    info: "Star my projects on Github",
  },
  {
    id: 3,
    Icon: AiOutlineGithub,
    label: "Telegram",
    logoColor: "#171515",
    mediaUrl: "https://www.github.com/athenaweb629",
    info: "Discuss in Telegram",
  },
  {
    id: 4,
    Icon: AiFillLinkedin,
    label: "Linkedin",
    logoColor: "#0072b1",
    mediaUrl: "https://www.linkedin.com/in/ryan-smith-dev",
    info: "Let's connect on Linkedin",
  },
  {
    id: 5,
    Icon: FaDiscord,
    label: "Discord",
    logoColor: "#5865f2",
    mediaUrl: "https://www.discord.com",
    info: "Let's chat on Discord. My username - galaxyguru2023",
  },
]

export const services: ServiceData[] = [
  {
    id: 1,
    title: "Front-end",
    Icon: SiNextdotjs,
    description:
      "Modern and mobile-ready website that will help you reach all of your marketing.",
  },
  {
    id: 2,
    title: "Back-end",
    Icon: SiNodedotjs,
    description:
      "Back-end with a NoSQL DB and API written in a standard express router or tRPC.",
  },
  {
    id: 3,
    title: "UI/UX design",
    Icon: SiFigma,
    description:
      "Modern user Interface trends with a highly professional and unique design.",
  },
  {
    id: 4,
    title: "Firebase",
    Icon: SiFirebase,
    description:
      "Fully functional firebase app with authentication, firestore, storage, etc.",
  },
]

export const clients: ClientData[] = [
  {
    id: 1,
    linkLocation: "https://www.linkedin.com/",
    imgLocation: "/images/lin.png",
  },
  {
    id: 2,
    linkLocation: "https://www.freelancer.com/",
    imgLocation: "/images/freelancer.png",
  },
  {
    id: 3,
    linkLocation: "https://www.upwork.com/",
    imgLocation: "/images/upwork.png",
  },
  {
    id: 4,
    linkLocation: "https://www.envato.com/",
    imgLocation: "/images/envato.png",
  },
]

export const quoteData: TestimonialData = {
  id: "quote",
  quote:
    "Any fool can write code that a computer can understand. Good programmers write code that humans can understand.",
  userName: "Martin Fowler",
  userProfession: "Software Developer",
  userImage: { url: "/images/martin.jpg" },
}

export const statisticsData: StatisticsData[] = [
  {
    title: "stack",
    info: "MERN or T3",
  },
  {
    title: "projects",
    info: "70+",
  },
  {
    title: "clients",
    info: "40+",
  },
]

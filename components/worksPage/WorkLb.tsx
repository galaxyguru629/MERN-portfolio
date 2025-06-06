import Image from "next/image";
import { MouseEvent, useMemo, useState } from "react";
import { AiFillCloseCircle } from "react-icons/ai";
import { HiOutlineViewGridAdd } from "react-icons/hi";
import MyInfo from "../MyInfo";
import { motion } from "framer-motion";
import { SingleWorkData } from "../../types";
import { ReactiveVar, useQuery } from "@apollo/client";
import Loader from "../Loader";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { BsGithub } from "react-icons/bs";

interface Props {
  workId: string;
  reactiveVar: ReactiveVar<string | null>;
}

const worksData: SingleWorkData[] = [
{
    id: "1",
    description: "This is the weather forecast website with impact design for US regions.",
    title: "Weather Forecast for US regions",
    workUrl: "https://weather-forecast-eta-rose.vercel.app/overview",
    githubUrl: "https://github.com/athenaweb629/weather-forecast",
    clientName: "Dery Deck",
    ownerName: "Milky Kamil",
    techStack: ["React"],
    userActions: [],
    images: [
      {
        url: "/images/works/weather1.jpg",
      },
       {
        url: "/images/works/weather2.jpg",
      },
    ],
    date: new Date("2023/11/8"),
  },
  {
    id: "2",
    description: "This is the online ecommerce website with smart design.",
    title: "Ecommerce Online Shop",
    workUrl: "https://evershop.io",
    githubUrl: "https://github.com/athenaweb629/ecommerce-evershop",
    clientName: "Dery Deck",
    ownerName: "Milky Kamil",
    techStack: ["React"],
    userActions: [],
    images: [
      {
        url: "/images/works/ecommerce/ecommerce1.jpg",
      },
      {
        url: "/images/works/ecommerce/ecommerce2.jpg",
      },
      {
        url: "/images/works/ecommerce/ecommerce3.jpg",
      },
    ],
    date: new Date("2023/11/8"),
  },
  {
    id: "3",
    description: "This is the Healthcare website to meet doctors.",
    title: "Healthcare website",
    workUrl: "https://hospital-website-lovat-six.vercel.app/",
    githubUrl: "https://github.com/athenaweb629/hospital-website",
    clientName: "Luis's hospital group",
    ownerName: "Milky Kamil",
    techStack: ["Angular/Typescript", "Express"],
    userActions: [],
    images: [
      {
        url: "/images/works/medical1.jpg",
      },
      {
        url: "/images/works/medical2.jpg",
      },
      {
        url: "/images/works/medical3.jpg",
      },
    ],
    date: new Date("2024/7/2"),
  },
  {
    id: "4",
    description: "This is the Restaurant Webstie.",
    title: "Spice-Digital",
    workUrl: "https://spontaneous-tapioca-7747fd.netlify.app/",
    githubUrl: "https://github.com/athenaweb629/spice-digital",
    clientName: "Michael Chef",
    ownerName: "Milky Kamil",
    techStack: ["Emailjs"],
    userActions: [],
    images: [
      {
        url: "/images/works/restaurant.jpg",
      },
    ],
    date: new Date("2023/2/6"),
  },
  {
    id: "5",
    description: "This is the Cafe Website for Advertisement.",
    title: "Irish Cafe",
    workUrl: "https://irishcafe.onrender.com/",
    githubUrl: "https://github.com/athenaweb629/IrishCafe",
    clientName: "Jennifer",
    ownerName: "Milky Kamil",
    techStack: ["Javascript", "CDN"],
    userActions: [],
    images: [
      {
        url: "/images/works/irishcafe1.jpg",
      },
      {
        url: "/images/works/irishcafe2.jpg",
      },
      {
        url: "/images/works/irishcafe3.jpg",
      },
    ],
    date: new Date("2025/2/8"),
  },
];

export default function WorkLb({ workId, reactiveVar }: Props) {
  function closeLb(e: MouseEvent): void {
    if ((e.target as Element).classList.contains("lb")) {
      reactiveVar(null);
    }
  }

  const workModalData = useMemo(() => {
    return worksData.filter((w) => w.id === workId)[0];
  }, [workId]);
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2, type: "spring" }}
      onClick={closeLb}
      className={`lb fixed top-0 left-0 w-screen h-screen bg-gray-900/70 z-50 flex justify-center transition-all duration-200`}
    >
      <main className="h-full w-[70rem] max-w-[90%] bg-gray-800 flex justify-center items-center">
        {workModalData == undefined ? (
          <Loader />
        ) : (
          <div className="w-full h-full max-h-full overflow-y-scroll myScroll">
            <div className="w-full relative h-[45rem]">
              <AiFillCloseCircle
                onClick={() => reactiveVar(null)}
                className="absolute z-10 text-5xl cursor-pointer top-6 right-8 text-main-orange"
              />
              <Image
                src={workModalData.images[0].url}
                alt="project description"
                layout="fill"
                objectFit="cover"
              />
            </div>
            <section className="py-14 px-14">
              <div className="flex flex-wrap items-center justify-between gap-6 mb-4 text-4xl font-semibold tracking-wide text-gray-300 capitalize">
                {workModalData.title}

                <div className="flex items-center gap-x-4">
                  <a
                    rel="noreferrer"
                    href={workModalData.workUrl}
                    target="_blank"
                    className="text-[1.4rem] flex items-center gap-2 rounded-full py-1.5 px-6 tracking-wide font-semibold capitalize hover:bg-sky-600 transition-all duration-300 text-white bg-sky-500"
                  >
                    view
                    <HiOutlineViewGridAdd className="text-3xl" />
                  </a>

                  <a
                    rel="noreferrer"
                    href={workModalData.githubUrl}
                    target="_blank"
                    className="text-[1.4rem] flex items-center gap-2 rounded-full py-1.5 px-6 tracking-wide font-semibold capitalize shadow-lg hover:bg-gray-700 transition-all duration-300 text-white bg-gray-900"
                  >
                    github
                    <BsGithub className="text-3xl" />
                  </a>
                </div>
              </div>
              <p className="text-xl tracking-wide text-gray-400 capitalize">
                project
              </p>

              <ul className="grid grid-cols-1 mt-10 sm:grid-cols-2 gap-y-2">
                <MyInfo field="created by" value={workModalData.ownerName} />
                <MyInfo
                  field="date"
                  value={new Date(workModalData.date).toLocaleDateString()}
                />
                <MyInfo field="client" value={workModalData.clientName} />
                <MyInfo field="categories" value="Project" />
              </ul>

              <article className="my-10 prose max-w-none">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {workModalData.description}
                </ReactMarkdown>
              </article>

              {workModalData.techStack.length &&
                workModalData.userActions.length && (
                  <div className="grid grid-cols-1 sm:grid-cols-3 mb-10 gap-2 text-gray-300 text-[1.4rem] tech-func">
                    <div className="mb-6 sm:mb-0">
                      <h1 className="mb-4 text-2xl font-semibold text-gray-200 capitalize">
                        tech-stack
                      </h1>
                      <ul className="flex flex-col gap-y-2">
                        {workModalData.techStack.map((t, idx) => (
                          <li key={idx} className="flex gap-2">
                            {t}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="col-span-2">
                      <h1 className="mb-4 text-2xl font-semibold text-gray-200 capitalize">
                        user-actions
                      </h1>
                      <ul className="flex flex-col gap-y-2">
                        {workModalData.userActions.map((u, idx) => (
                          <li key={idx} className="flex gap-2">
                            {u}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

              {workModalData.images.slice(1).map((img, idx) => (
                <div
                  key={idx}
                  className={`w-full relative h-[52rem] ${
                    idx !== workModalData.images.length - 2 && "mb-8"
                  }`}
                >
                  <Image
                    src={img.url}
                    alt="project description"
                    layout="fill"
                    objectFit="cover"
                  />
                </div>
              ))}
            </section>
          </div>
        )}
      </main>
    </motion.section>
  );
}

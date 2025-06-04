import { useQuery } from "@apollo/client";
import { FaReact } from "react-icons/fa";
import { SkillData } from "../../types";
import BackEnd from "./BackEnd";
import FrontEnd from "./FrontEnd";
import IconTitle from "./IconTitle";
import Knowledge from "./Knowledge";
import Languages from "./Languages";
import resumeOperations from "../../graphqlOperations/resume";

export default function Skills() {
  const skills = {
    backend: [
      {
        id: "1",
        value: "99",
        field: "Node/Express/Nest",
      },
      {
        id: "2",
        value: "95",
        field: "Python/Flask",
      },
      {
        id: "3",
        value: "100",
        field: "PHP",
      },
      {
        id: "4",
        value: "90",
        field: "AWS",
      },
    ],
    frontend: [
      {
        id: "1",
        value: "95",
        field: "React / Typescript",
      },
      {
        id: "2",
        value: "85",
        field: "UI/UX design",
      },
    ],
    knowledge: [
      "Responsive and mobile-ready",
      "GraphCMS Development",
      "Full-stack web app",
      "Blockchain & Web 3.0",
      "API Integration",
      "Authentication",
      "Database Integration",
      "W3C validated coding",
    ],
    language: [
      {
        id: "1",
        value: "8",
        field: "English",
      },
    ],
  };

  return (
    <>
      <ul className="grid grid-cols-1 sm:grid-cols-2">
        <li className="px-12 py-6">
          <IconTitle title="back-end" Icon={FaReact} />
          <BackEnd backend={skills.backend} />
        </li>
        <li className="relative px-12 py-6 vCustomLine sm:before:block before:hidden before:left-0">
          <IconTitle title="knowledge" Icon={FaReact} />
          <Knowledge knowledge={skills.knowledge} />
        </li>
      </ul>

      <ul className="grid grid-cols-1 sm:grid-cols-2">
        <li className="px-12 pt-6">
          <IconTitle title="front-end" Icon={FaReact} />
          <FrontEnd frontend={skills.frontend} />
        </li>
        <li className="relative px-12 pt-6 vCustomLine before:left-0 sm:before:block before:hidden">
          <IconTitle title="languages" Icon={FaReact} />
          <Languages languages={skills.language} />
        </li>
      </ul>
    </>
  );
}

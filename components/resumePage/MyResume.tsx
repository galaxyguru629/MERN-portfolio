import IconTitle from "./IconTitle";
import ResumeItem from "./ResumeItem";
import { FaGraduationCap, FaNetworkWired } from "react-icons/fa";
import ResumeSkeleton from "./ResumeSkeleton";
import resumeOperations from "../../graphqlOperations/resume";
import { ExperienceData } from "../../types";
import { useQuery } from "@apollo/client";
import { useMemo } from "react";

const data: ExperienceData[] = [
  {
    id: "1",
    badge: "2022 - Present",
    experience: true,
    subTitle: "Upwork Inc.",
    logo: {
      url: "/images/upwork.png",
    },
    title: "Web developer",
    desc: "Built advanced web applications with JS framework for various clients",
  },
  {
    id: "2",
    badge: "2022 - Present",
    experience: false,
    subTitle: "Malaysia",
    logo: {
      url: "/images/upwork.png",
    },
    title: "Master Degree",
    desc: "National College of Malaysia, majored in Computer Science",
  },
];

export default function MyResume() {

  const filteredData = useMemo<
    [ExperienceData[], ExperienceData[]] | undefined
  >(() => {
    if (data === undefined) return undefined;
    const experience: ExperienceData[] = [];
    const education: ExperienceData[] = [];
    data.forEach((r) => {
      if (r.experience) {
        experience.push(r);
      } else {
        education.push(r);
      }
    });
    return [experience, education];
    //react-hooks/exhaustive-deps
  }, []);

  return (
    <ul className="grid sm:grid-cols-2 grid-cols-1">
      <li className="py-8 px-12">
        <IconTitle title="experience" Icon={FaNetworkWired} />

        {filteredData === undefined ? (
          <>
            <ResumeSkeleton border />
            <ResumeSkeleton border />
            <ResumeSkeleton />
          </>
        ) : (
          filteredData[0].map((r, idx) => (
            <ResumeItem
              key={r.id}
              resume={r}
              border={idx !== filteredData[0].length - 1}
            />
          ))
        )}
      </li>

      <li className="py-8 px-12 relative vCustomLine sm:before:block before:hidden before:left-0">
        <IconTitle title="education" Icon={FaGraduationCap} />

        {filteredData === undefined ? (
          <>
            <ResumeSkeleton border />
            <ResumeSkeleton border />
            <ResumeSkeleton />
          </>
        ) : (
          filteredData[1].map((r, idx) => (
            <ResumeItem
              key={r.id}
              resume={r}
              border={idx !== filteredData[1].length - 1}
            />
          ))
        )}
      </li>
    </ul>
  );
}

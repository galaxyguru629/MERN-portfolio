import { useQuery } from "@apollo/client";
import workOperations from "../graphqlOperations/work";
import { currentWorkTab } from "../apollo-client";
import { MouseEvent } from "react";

interface Props {
  name: string;
  currentMenu?: string;
  setCurrentTab?: any;
}

interface Menu {
  tab: string;
}

export default function Title({ name, currentMenu, setCurrentTab }: Props) {
  // const { data: menus } = useQuery<TabsQuery>(workOperations.Queries.getTabs)
  const menus: Menu[] = [
    {
      tab: "All",
    },
    {
      tab: "Recent",
    },
    {
      tab: "Design",
    },
    {
      tab: "Favorite",
    },
  ];

  return (
    <div className="customLine relative before:bottom-0 borderLeft z-20 py-10 flex flex-wrap gap-8 justify-center sm:justify-between items-center">
      <span className="ml-12 customCircle relative tracking-wide capitalize text-3xl text-gray-300 font-medium">
        {name}
      </span>

      {currentMenu && menus && (
        <ul className="flex flex-wrap items-center gap-6 mr-12 ml-12">
          {menus.map((menu, idx) => (
            <li
              key={idx}
              onClick={() => setCurrentTab(menu.tab)}
              className={`text-[1.4rem] cursor-pointer tracking-wide ${
                currentMenu === menu.tab ? "text-blue-500" : "text-gray-300"
              }`}
            >
              {menu.tab}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

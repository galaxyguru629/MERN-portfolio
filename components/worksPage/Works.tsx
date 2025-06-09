import { useMemo, useState } from "react";
import Title from "../Title";
import Work from "./Work";
import { WorksData } from "../../types";
import WorksSkeleton from "./WorksSkeleton";
import { currentWorkTab } from "../../apollo-client";
import { useReactiveVar } from "@apollo/client";
import InfiniteScroll from "react-infinite-scroll-component";
import Loader from "../Loader";
import { motion, AnimatePresence } from "framer-motion";

const worksData: WorksData[] = [
  {
    id: "1",
    title: "Weather Forecast for US regions",
    images: [
      {
        url: "/images/works/weather1.jpg",
      },
    ],
    workTabs: [
      {
        tab: "All",
      },
      {
        tab: "Favorite",
      },
    ],
  },
  {
    id: "2",
    title: "Ecommerce website (Evershop)",
    images: [
      {
        url: "/images/works/ecommerce/ecommerce1.jpg",
      },
    ],
    workTabs: [
      {
        tab: "All",
      },
    ],
  },

  {
    id: "3",
    title: "Health Care Website",
    images: [
      {
        url: "/images/works/medical1.jpg",
      },
    ],
    workTabs: [
      {
        tab: "All",
      },
      {
        tab: "Recent",
      },
      {
        tab: "Favorite",
      },
    ],
  },

  {
    id: "4",
    title: "Restaurant (Spice-Digtal)",
    images: [
      {
        url: "/images/works/restaurant.jpg",
      },
    ],
    workTabs: [
      {
        tab: "All",
      },
    ],
  },

  {
    id: "5",
    title: "Irish Cafe",
    images: [
      {
        url: "/images/works/irishcafe1.jpg",
      },
    ],
    workTabs: [
      {
        tab: "All",
      },
      {
        tab: "Favorite",
      },
    ],
  },
];

export default function Works() {

  const [currentTab, SetCurrentTab] = useState("All");

  const filteredWorks = useMemo(() => {
    console.log(currentTab)
    return worksData.filter((w) => {
      return w.workTabs.some((t) => t.tab === currentTab);
    });
  }, [currentTab]);

  if (worksData === undefined) return <WorksSkeleton />;

  return (
    <div
      id="scrollableDiv"
      className="lg:h-full h-[95rem] overflow-y-scroll myScroll"
    >
      <Title name="works" currentMenu={currentTab} setCurrentTab={SetCurrentTab} />

      <InfiniteScroll
        dataLength={worksData.length}
        next={() => {
          return [];
        }}
        hasMore={false}
        loader={
          <div className="flex justify-center mb-8">
            <Loader />
          </div>
        }
        scrollableTarget="scrollableDiv"
      >
        <motion.ul
          // layout="position"
          className="grid grid-cols-1 sm:grid-cols-2 relative vCustomLine before:hidden sm:before:block before:left-1/2 before:-translate-x-1/2 pt-12"
        >
          <AnimatePresence>
            {filteredWorks &&
              filteredWorks.map((w) => (
                <Work
                  key={w.id}
                  title={w.title}
                  imageUrl={w.images[0].url}
                  projectId={w.id}
                />
              ))}
          </AnimatePresence>
        </motion.ul>
      </InfiniteScroll>
    </div>
  );
}

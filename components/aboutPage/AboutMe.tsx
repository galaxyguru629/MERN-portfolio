import MyInfo from "../MyInfo";
import AboutMeSkeleton from "./AboutMeSkeleton";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface GetUserBio {
  profiles: [{ bio: string }];
}

export default function AboutMe() {
  // const { loading, error, data } = useQuery<GetUserBio>(
  //   profileOperations.Queries.getBio
  // )

  // if (error) {
  //   console.log(error)
  //   return <AboutMeSkeleton />
  // }

  // if (loading || data === undefined) return <AboutMeSkeleton />

  return (
    <div className="px-12 py-10">
      <article className="prose max-w-none prose-h2:mb-2.5 prose-h2:text-[1.6rem] prose-p:text-2xl prose-p:leading-[1.65]">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>
          I am a motivated and independent
          developer who enjoys problem-solving and has a keen interest in
          exploring emerging technologies, including Blockchain. As a full-stack
          developer, I have a good understanding of both front-end and back-end
          technologies. Proficient with programming languages like HTML, CSS,
          JavaScript, and PHP and frameworks like React, Vue, Angular, Node, and
          Laravel Frameworks. Also, I have experience working with databases
          such as MySQL and MongoDB, and server-side technologies such as Apache
          and Nginx. Extensive knowledge in smart contracts, consensus
          algorithms, and data structures and experience with creating web3
          wallets, defi, dex apps, and NFT marketplaces. I am a problem solver
          and enjoy working with teams to create innovative solutions. My strong
          communication skills and attention to detail make me an asset to any
          project.
        </ReactMarkdown>
      </article>

      <ul className="location grid grid-cols-1 sm:grid-cols-2 mt-6 gap-y-2">
        <MyInfo field="age" value="26" />
        <MyInfo field="residence" value="Malaysia" />
        <MyInfo field="freelance" value="Available" />
        <MyInfo field="address" value="Malaysia Central" />
      </ul>
    </div>
  );
}

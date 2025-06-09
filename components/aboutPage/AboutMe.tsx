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
          I am a highly motivated and independent full-stack developer with a
          passion for problem-solving and a strong interest in emerging
          technologies, particularly blockchain. With a comprehensive
          understanding of both front-end and back-end development, I excel at
          crafting seamless and innovative digital solutions. Proficient in
          programming languages such as HTML, CSS, JavaScript, and PHP, I have
          hands-on experience with modern frameworks including React, Vue,
          Angular, Node.js, and Laravel. My expertise extends to working with
          databases like MySQL and MongoDB, as well as server technologies such
          as Apache and Nginx. I possess in-depth knowledge of blockchain
          concepts, including smart contracts, consensus algorithms, and data
          structures. Additionally, I have practical experience developing Web3
          wallets, DeFi platforms, DEX applications, and NFT marketplaces. A
          dedicated problem solver, I thrive in collaborative environments and
          enjoy working with teams to develop innovative and efficient
          solutions. My strong communication skills, attention to detail, and
          commitment to quality make me a valuable asset to any project.
        </ReactMarkdown>
      </article>

      <ul className="location grid grid-cols-1 sm:grid-cols-2 mt-6 gap-y-2">
        <MyInfo field="age" value="26" />
        <MyInfo field="residence" value="Malaysia" />
        <MyInfo field="freelance" value="Available" />
        <MyInfo field="address" value="Kuala Lumpur, Malaysia" />
      </ul>
    </div>
  );
}

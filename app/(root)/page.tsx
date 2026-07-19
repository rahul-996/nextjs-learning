

import Hello from "../../components/hello";

const Home = () => {
  console.log("What type of component is this?");
  return (
    <main>
    <div className="text-3xl font-bold underline">Welcome to the Next.js 16. Home page</div>
    < Hello />

    </main>
  )
}

export default Home
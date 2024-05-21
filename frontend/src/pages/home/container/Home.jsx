import { images } from "../../../constants";

const Home = () => {
  return (
    <section className="w-3/4 mx-auto flex items-center gap-3 px-5 py-5" id="home">
    <div className="w-1/2 flex flex-col items-start gap-7">
      <h1 className="text-5xl font-extralight">
         Make continuing education simple with <span className="font-semibold">FormationNet,</span> essential tool for <span className="font-semibold">managing continuing education.</span>
      </h1>
      <p className="text-2xl font-light">FormationNet the best management of continuing education.</p>
      <a href="#">
        <div className="text-white font-medium p-3 rounded-xl bg-[#204AC0] hover:bg-[#212f55] duration-150 w-fit">
          Get Started
        </div>
      </a>
    </div>
    <div className="w-1/2">
      <img src={images.HomeImg} alt="" />
    </div>
  </section>
  )
};

export default Home

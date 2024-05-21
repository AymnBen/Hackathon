import { images } from "../../../constants";

const Home = () => {
  return (
    <section className="w-11/12 lg:w-3/4 mx-auto flex flex-col lg:flex-row items-center gap-5 px-5 py-5 mb-10" id="home">
      <div className="w-full lg:w-1/2 flex flex-col items-center lg:items-start gap-7">
        <h1 className="text-3xl lg:text-5xl lg:text-start text-center font-extralight">
          Make continuing education simple with <span className="font-semibold">FormationNet,</span> the essential tool for <span className="font-semibold">managing continuing education.</span>
        </h1>
        <p className="text-xl lg:text-2xl text-center lg:text-start font-light">FormationNet, the best management tool for continuing education.</p>
        <a href="#">
          <div className="text-white font-medium p-3 rounded-xl bg-[#204AC0] hover:bg-[#212f55] duration-150 w-fit">
            Get Started
          </div>
        </a>
      </div>
      <div className="hidden lg:block lg:w-1/2">
        <img src={images.HomeImg} alt="Home" className="w-full h-auto"/>
      </div>
    </section>
  )
};

export default Home

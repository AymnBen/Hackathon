import Features from "../../../components/Features";
import {featuresData} from "../../../data/featuresData";

const OurFeatures = () => {
  return (
    <section className="w-3/4 mx-auto flex flex-col gap-10 px-5 py-5" id="our features">
      <div className="flex flex-col gap-4 w-[614px]">
        <h1 className="text-5xl font-semibold">What makes us unique?</h1>
        <p className="text-2xl font-medium text-[#6A6A6A]">We make your job much easier by using the newest technologies out there.</p>
      </div>
      <div className="grid grid-cols-3 gap-10">
        {
          featuresData.map((item, index) => (
            <Features key={index} bgColor={item.bgColor} img={item.iconName} title={item.title} description={item.description}/>
          ))
        }
      </div>
    </section>
  )
};

export default OurFeatures
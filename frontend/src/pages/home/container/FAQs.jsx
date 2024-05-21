import { images } from '../../../constants';
import AccordionItem from '../../../components/AccordionItem';
import accordianData from '../../../data/accordianData';
import { useState } from 'react';

const FAQs = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const handleItemClick = (index) => {
    setActiveIndex((prevIndex) => (prevIndex === index ? null : index));
  };

  return (
    <section className="w-11/12 lg:w-3/4 mx-auto mb-20" id="faqs">
      <h1 className="text-3xl lg:text-5xl mb-2 font-bold">FAQs</h1>
      <p className="text-xl lg:text-2xl font-medium mb-10 lg:mb-20 text-[#6A6A6A]">Questions? We are here</p>
      <div className='flex flex-col lg:flex-row gap-10 lg:gap-20'>
        <div className='container w-full lg:w-1/2'>
          {accordianData.map((item, index) => (
            <AccordionItem
              key={index}
              question={item.question}
              answer={item.answer}
              isOpen={activeIndex === index}
              onClick={() => handleItemClick(index)}
            />
          ))}
        </div>
        <div className="hidden lg:block lg:w-1/2">
          <img src={images.FAQs} alt="FAQs" className="max-w-full h-auto" />
        </div>
      </div>
    </section>
  );
};

export default FAQs;

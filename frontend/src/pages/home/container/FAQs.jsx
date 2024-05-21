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
    <section className="w-3/4 mx-auto flex gap-20" id="home">
      <div className='container w-1/2'>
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
      <div className="w-1/2">
        <img src={images.FAQs} alt="" />
      </div>
    </section>
  )
};

export default FAQs

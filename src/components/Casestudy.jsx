import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "./Casestudy.css";


import case1 from "../assets/case-study-1.jpg";
import case2 from "../assets/reNature-preview.jpg";
import case3 from "../assets/case-study-3.jpg";
import case4 from "../assets/case-study-7.jpg";

const slides = [
  {
    title: "Herzog August  Bibliothek",
    desc: "One of the most important and old libraries in Europe, The Herzog August Library. Located in Lower Saxony, founded in 1572",
    img: case3,
  },
  {
    title: "Essence of Berlin",
    desc: "A genuine market leader in private tour experiences, cruise ship shore excursions, and corporate events.",
    img: case2,
  },
  {
    title: "reNature",
    desc: "An empowering Dutch platform to support global farmers &#038; corporates in the transition to Regenerative Agroforestry",
    img: case1,
  },
  {
    title: "Consileon",
    desc: "A beautiful corporate website for one of the German leading Consulting companies with 430+ employees across the EU",
    img: case4,
  },
];

const Casestudy = () => {
  return (
    <div className="slider-wrapper">
      <Swiper
        modules={[Navigation]}
        navigation
        loop={true}
        className="case-swiper"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="slide-content">
              <div className="text-side">
                <h1>Latest Case Studies</h1>
                <a href="#" className="view-all">View all Case Studies</a>
                <h1>{slide.title}</h1>
                <p>{slide.desc}</p>
                <a href="#" className="view-btn">View case study</a>
                <span className="counter">{`0${index + 1} / 04`}</span>
              </div>
              <div className="image-side">
                <img src={slide.img} alt={slide.title} />
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Casestudy;
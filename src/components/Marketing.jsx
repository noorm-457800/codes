import "./Marketing.css";


import market1 from "../assets/market1.png";
import market2 from "../assets/market2.png";
import market3 from "../assets/market3.png";
import market4 from "../assets/market4.png";
import market5 from "../assets/market5.png";

const services = [
  { img: market1 },
  { img: market2 },
  { img: market3 },
  { img: market4 },
  { img: market5 },
];

const Marketing = () => {
  return (
    <div className="wrapper">
      <div className="content">
        <h1 className="heading">Online Marketing</h1>

            <button className="readBtn">Read More Information</button>

        <div className="iconGrid">
          {services.map((item, index) => (
            <div key={index} className="iconItem">
              <img src={item.img} alt={`Marketing ${index + 1}`} className="service-img" />
            </div>
          ))}
        </div>

    
      </div>
    </div>
  );
};

export default Marketing;
import { useEffect } from "react";
import "./PromoBanner.css";



export default function PromoBanner() {
  useEffect(() => {
    const spans = document.querySelectorAll(".has-gif");
    const overlay = document.getElementById("gif-overlay");
    const arrow = document.querySelector(".arrow");

    spans.forEach((span) => {
      span.onmouseenter = () => {
        const gifUrl = span.getAttribute("data-gif");
        overlay.innerHTML = `<img src="${gifUrl}" alt="gif" />`;
        overlay.style.display = "block";
        arrow.classList.add("bounce");
      };
      span.onmouseleave = () => {
        overlay.style.display = "none";
        overlay.innerHTML = "";
        arrow.classList.remove("bounce");
      };
    });
  }, []);

  return (
    <div className="promo-banner">
      <div className="promo-content">
        <h1>
          Mobiteam is the proven{" "}
          <span  className="red has-gif">
            design
          </span>
          , <br />
          <span className="orange has-gif">
            development
          </span>
          <br />
          and{" "}
          <span  className="blue has-gif underline">
            creative
          </span>{" "}
          partner from{" "}
          <span className="teal has-gif">
            Berlin
          </span>
          !
        </h1>
      </div>


      <div id="gif-overlay">
        <h1>
          Mobiteam is the proven{" "}
          <span data-gif="/src/assets/design-gif.gif" className="red has-gif ">
            design
          </span>
          , <br />
          <span data-gif="/src/assets/development-gif.gif" className="orange has-gif ">
            development
          </span>
          <br />
          and{" "}
          <span data-gif="/src/assets/mobiteam-impressive.gif" className="blue has-gif underline">
            creative
          </span>{" "}
          partner from{" "}
          <span data-gif="/src/assets/Berlin-Video-v2.gif" className="teal has-gif">
            Berlin
          </span>
          !
        </h1>
      </div>

      <div className="footer">
        <div className="arrow">↓</div>
        <p className="award">
          Mobiteam GmbH is the 2025<br /> award-winning company<br /> in Germany
        </p>
        <div className="badge">
          <img src alt="Award Badge" />
          <p>TechBehemoths<br /> Award 2025</p>
        </div>
      </div>
    </div>
  );
}
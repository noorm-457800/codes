import { useState } from "react";
import "./Service.css";

// Import icons properly
import icon1 from "../assets/icon-1@2x.png";
import icon2 from "../assets/icon-2@2x.png";
import icon3 from "../assets/icon-3@2x.png";
import icon4 from "../assets/icon-4@2x.png";
import icon5 from "../assets/icon-5@2x.png";
import icon6 from "../assets/icon-6@2x.png";

const servicesData = [
  {
    key: 0,
    title: "Web Design",
    icon: icon1,
    paragraphs: [
      "A website is your business’ online representation, doing it right can take your activity to the next level. We create eye-candy and user-friendly websites. Modern & responsive for mobile devices.",
      "We create a custom made design for every client. There is no predefined universal design that fits all the requirements and websites. Which is why before starting any project we will learn as much as possible about your user persona, the project’s philosophy, your goal.",
    ],
  },
  {
    key: 1,
    title: "Online Shops",
    icon: icon2,
    paragraphs: [
      "eCommerce is the future. Use the momentum and create your online store. Mobiteam will build a high-end online shop, clever, elegant, and easy to use. On the latest technologies like Shopify or WooCommerce.",
      "In 2020 alone, e-commerce sales are expected to account for 18.5% of retail sales worldwide. Ecommerce sales in Europe grew to €621 billion euros in 2019, from €547 billion in 2017. Use the momentum!",
    ],
  },
  {
    key: 2,
    title: "Visual Identity & Logo Design",
    icon: icon3,
    paragraphs: [
      "Are you planning a visual rebranding & modernization? Or starting a new venture? We will create your new brand identity, corporate colors, and logo. Based on your needs, target audience, and requirements.",
      "Knowing your audience is really important. Decide how you want to resonate with them and continually tie that back to your core values. A corporate identity is a manner in which your institution, firm, or business presents itself to the public.",
    ],
  },
  {
    key: 3,
    title: "Online Marketing & SEO",
    icon: icon4,
    paragraphs: [
      "We will bring you the online exposure you need to succeed. From basic Search Engine Optimization (SEO) to advanced Social Media Marketing campaigns, we do that by providing you with the best options for your budget.",
      "Mobiteam is on Google page 1, position 1 for our industry. That is how you found us. What better example can there be of our knowledge in this field?",
    ],
  },
  {
    key: 4,
    title: "Web Projects Consulting",
    icon: icon5,
    paragraphs: [
      "Even our well-established clients need a different perspective on their thoughts. Our proven track record is a solid added value before any project is started. Or, when a sharp, experienced, and neutral perspective is needed.",
      "Mobiteam is hired also for consulting on how to better create a web project. How to fit the market? How to validate a web product? It’s clear why - because of the proven track record we have.",
    ],
  },
  {
    key: 5,
    title: "Technical Maintenance",
    icon: icon6,
    paragraphs: [
      "Even though once the project is complete, we deliver an extensive tutorial document on how to edit, customize, update the website, 9 out of 10 our clients continue using our maintenance and support services.",
      "Most of the time, what takes hours for a non-technical person to do, takes a specialist only minutes. And especially when we did the project - that is ultra-fast and affordable.",
    ],
  },
];

export default function Service() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section className="services-section">
      <h2 className="services-heading">Services</h2>
    <div className="services-container">
        <ul className="services-tabs">
          {servicesData.map((service) => (
            <li
              key={service.key}
              className={`tab ${activeTab === service.key ? "active" : ""}`}
              onClick={() => setActiveTab(service.key)}
            >
              {service.title}
            </li>
          ))}
        </ul>

        <div className="services-content">
          {servicesData.map((service) =>
            activeTab === service.key ? (
              <div key={service.key} className="content active">
                <img src={service.icon} alt={`${service.title} Icon`} />
                {service.paragraphs.map((text, i) => (
                  <p key={i}>{text}</p>
                ))}
                <a
                  href="https://mobiteam.de/en/services/"
                  className="read-more"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Read more
                </a>
              </div>
            ) : null
          )}
        </div>
      </div>
    </section>
  );
}
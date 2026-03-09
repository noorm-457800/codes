import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import './Feedback.css';


const testimonials = [
  {
    name: 'KAI ELSNER',
    role: 'PROJECT MANAGER',
    feedback:
      'Working with Mobiteam was not only easy, it was also enjoyable. They were always available to answer questions, make adjustments on the fly, and ensure we were completely satisfied with the outcome. The final website exceeded our expectations in both design and functionality. We highly recommend Mobiteam to any business looking for a talented, reliable, and passionate web development partner.',
    
  },
  {
    name: 'LISA MEYER',
    role: 'MARKETING LEAD',
    feedback:
      'It is with great confidence that I recommend Mobiteam, a trusted web development partner, for their instrumental role in elevating the online brand of Luxury Catz and Dogz. From the very first meeting, Marcel Sobieski and his team have listened carefully to my needs and took note of all the pain points of my e-commerce business. Their professionalism, creativity, and expertise in user experience and interface design have delivered impressive results. I felt confident that I was in good hands with Mobiteam. They are professionals who are dedicated to delivering results, and I couldn’t be happier to endorse them for the great work they did.',
    
  },
  {
    name: 'JAN SCHMIDT',
    role: 'CEO',
    feedback:
      'Mobiteam has built several websites for The DO GmbH over the years and it&#8217;s always a pleasure to work with the team in so many ways. Super reliable, always quick to respond, and incredible problem-solving capabilities that have been a life-saver so many times when I&#8217;ve been lost in a technical jungle. If you want a smooth and stress-free process for your next big website, these are your guys. Could not recommend enough!',
    
  },
  {
    name: 'ANNA KLEIN',
    role: 'PRODUCT OWNER',
    feedback:
      'Mobiteam have won our respect with their sincerity and hard work. I recommend Mobiteam to anyone looking for someone who can build a website. They proved to be a reliable and professional partner. During website design, Mobiteam has fully considered our needs and fully designed the corporate website.',
   
  },
  {
    name: 'MARKUS VOGEL',
    role: 'CREATIVE DIRECTOR',
    feedback:
      'Mobiteam helped us complete a website development project which covered creating a fully mobile optimized site, improving website UX, and a backend fully integrated with our management software API. We are extremely happy with the end product. We would have no hesitation in recommending Mobiteam to anyone.',
   
  },
  {
    name: 'SOPHIE LANG',
    role: 'BRAND MANAGER',
    feedback:
      'We chose Mobiteam for the project because they could quickly understand our needs and advise us about important details. From the beginning, the team made it clear that good communication would be key to a successful workflow and final result. Throughout the process, every member had promptly answered our questions, always in a friendly and polite manner.',
    
  },
  {
    name: 'TOM BAUER',
    role: 'TECH LEAD',
    feedback:
      'Mobiteam worked on two website development projects, which had to be realized in a very short period of time. Within this timeframe, Mobiteam managed to develop highly innovative products which fully met our expectations. Mobiteam proved to be a reliable and professional partner, who fully understands their craft and the needs of their customers.',
   
  },
  {
    name: 'JULIA FISCHER',
    role: 'OPERATIONS HEAD',
    feedback:
      'Mobiteam has proven an invaluable partner in the development of digital products for our clients. Mobiteam is able to adjust, innovate, and tailor solutions for each project, delivering a high-quality end product, that meets both our expectations and the expectations of our clients. I&#8217;m confident about the services they deliver and I wholeheartedly recommend them.',
    
  },
];

export default function Feedback() {
  return (
    <div className="testimonial-section">
      <h2 className="section-title">Clients Feedback</h2>
      <Swiper
        modules={[Navigation, Autoplay]}
        navigation
        autoplay={{ delay: 9000 }}
        loop
        className="testimonial-swiper"
      >
        {testimonials.map((item, index) => (
          <SwiperSlide key={index}>
            <div className="testimonial-slide">
              <div className="testimonial-image">
                <img src={item.image} alt={item.name} />
              </div>
              <div className="testimonial-content">
                <h3 className="company">elderbrook</h3>
                <p className="tagline">linking minds</p>
                <p className="feedback">“{item.feedback}”</p>
                <p className="author">{item.name} - {item.role}</p>
                <a href="#" className="read-more">Read Full Feedback →</a>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="quote-btn-wrapper">
        <a href="#" className="quote-btn">Get a Quote</a>
      </div>
    </div>
  );
}
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

const Banner = () => {
  const navigate = useNavigate();
  const [typedText, setTypedText] = useState('');
  const [textIndex, setTextIndex] = useState(0);
  const titles = [
    'Global Excellence Scholarships',
    'STEM Research Grants',
    'Diversity Leadership Awards',
    'International Student Fund'
  ];

  
  useEffect(() => {
    const currentText = titles[textIndex];
    let charIndex = 0;

    const interval = setInterval(() => {
      if (charIndex <= currentText.length) {
        setTypedText(currentText.slice(0, charIndex));
        charIndex++;
      } else {
        clearInterval(interval);
        setTimeout(() => {
          setTextIndex((prevIndex) => (prevIndex + 1) % titles.length);
        }, 2000);
      }
    }, 100);

    return () => clearInterval(interval);
  }, [textIndex]);

  const slides = [
    {
      img: "https://i.ibb.co/QjQqPHN4/s1.png",
      alt: "University graduation ceremony",
      subtitle: "Fully funded opportunities worldwide",
      btnColor: "from-teal-600 to-teal-900"
    },
    {
      img: "https://i.ibb.co/2171rVTy/s2.png",
      alt: "Students studying in library",
      subtitle: "For outstanding science students",
      btnColor: "from-teal-900 to-teal-600"
    },
    {
      img: "https://i.ibb.co/Z1Yqw3Qf/s3.png",
      alt: "Diverse group of students",
      subtitle: "Supporting underrepresented communities",
      btnColor: "from-teal-900 to-teal-600"
    },
    {
      img: "https://i.ibb.co/TMdqhvd3/s4.png",
      alt: "International students on campus",
      subtitle: "Special grants for overseas applicants",
      btnColor: "from-teal-900 to-teal-600"
    }
  ];

  return (
    <div className="w-full h-[70vh] relative group rounded-xl overflow-hidden">
      <Swiper
        spaceBetween={0}
        autoplay={{ delay: 3500, disableOnInteraction: false }}
        loop={true}
        pagination={{ clickable: true }}
        navigation={{ nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' }}
        modules={[Autoplay, Pagination, Navigation]}
        className="h-full"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="relative w-full h-full">
              <img
                src={slide.img}
                alt={slide.alt}
                className="w-full h-full object-cover brightness-75"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-teal-900/40 to-teal-600/30" />
              <div className="absolute inset-0 flex items-end justify-start px-5 lg:px-16 pb-8 md:pb-14">
                <div className="text-left max-w-xl">
                  <h2 className="text-xl sm:text-2xl md:text-4xl font-bold mb-2 text-white drop-shadow-lg leading-snug">
                    {typedText}
                    <span className="animate-pulse text-white font-bold">|</span>
                  </h2>
                  <p className="text-sm sm:text-base md:text-lg mb-5 text-teal-100 drop-shadow-md">
                    {slide.subtitle}
                  </p>
                  <button
                    onClick={() => navigate('/scholarships')}
                    className={`px-5 py-2 sm:px-6 sm:py-3 bg-gradient-to-r ${slide.btnColor} text-white font-semibold rounded-lg shadow-md hover:opacity-90 transition-all text-sm sm:text-base`}
                  >
                    Apply Now →
                  </button>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}

        
        <div className="swiper-button-prev z-10 absolute left-2 top-1/2 transform -translate-y-1/2 bg-teal-700 text-white w-10 h-10 rounded-full flex items-center justify-center hover:scale-110 transition duration-200 cursor-pointer">
          
        </div>
        <div className="swiper-button-next z-10 absolute right-2 top-1/2 transform -translate-y-1/2 bg-teal-700 text-white w-10 h-10 rounded-full flex items-center justify-center hover:scale-110 transition duration-200 cursor-pointer">
          
        </div>
      </Swiper>
    </div>
  );
};

export default Banner;

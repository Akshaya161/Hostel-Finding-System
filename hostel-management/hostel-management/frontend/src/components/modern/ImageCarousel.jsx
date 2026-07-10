import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, EffectFade } from 'swiper/modules';
import { motion } from 'framer-motion';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

const ImageCarousel = ({ images = [], className = '' }) => {
  const defaultImages = [
    'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=1200',
    'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=1200',
    'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=1200',
  ];

  const displayImages = images.length > 0 ? images : defaultImages;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className={`relative rounded-2xl overflow-hidden shadow-2xl ${className}`}
    >
      <Swiper
        modules={[Navigation, Pagination, Autoplay, EffectFade]}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        effect="fade"
        loop={displayImages.length > 1}
        className="w-full h-full"
      >
        {displayImages.map((image, index) => (
          <SwiperSlide key={index}>
            <div className="relative w-full h-full">
              <img
                src={image}
                alt={`Slide ${index + 1}`}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </motion.div>
  );
};

export default ImageCarousel;

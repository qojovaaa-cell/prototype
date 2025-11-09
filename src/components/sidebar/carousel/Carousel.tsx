import Slider from 'react-slick';
import { verticals } from '@/data/verticals';
import { useState } from 'react';
import { IconButton } from '@/lib/mui';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { div } from '@mui/material';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

type Vertical = {
  id: number;
  name: string;
  src: any;
  srcActive: any;
}

// Custom arrow components
const NextArrow = ({ onClick }: { onClick?: () => void }) => (
  <IconButton
    onClick={onClick}
    sx={{
      position: 'absolute',
      right: -25,
      top: '50%',
      transform: 'translateY(-50%)',
      zIndex: 2,
      '&:hover': {
        backgroundColor: 'rgba(0,0,0,0.7)',
      }
    }}
  >
    <ChevronRight color="white" size={20} />
  </IconButton>
);

const PrevArrow = ({ onClick }: { onClick?: () => void }) => (
  <IconButton
    onClick={onClick}
    sx={{
      position: 'absolute',
      left: -25,
      top: '50%',
      transform: 'translateY(-50%)',
      zIndex: 2,
      '&:hover': {
        backgroundColor: 'rgba(0,0,0,0.7)',
      }
    }}
  >
    <ChevronLeft color="white" size={20} />
  </IconButton>
);

const Carousel = () => {
  const [activeWidget, setActiveWidget] = useState(1);

  const settings = {
    dots: false,
    infinite: false,
    speed: 500,
    slidesToShow: Math.min(3, verticals.length),
    slidesToScroll: 1,
    centerMode: true,
    centerPadding: '0px',
    focusOnSelect: true,
    arrows: verticals.length > 3,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    initialSlide: activeWidget,
    vertical: false,
  };

  return (
    <div className='w-full pt-4 pb-0 pr-5 pl-5'>
      <Slider {...settings}>
        {verticals.map((vertical: Vertical) => {
          return (
            <div
              key={vertical.name}
              style={{
                transform: activeWidget === vertical.id
                  ? 'translateY(-10px)'
                  : 'translateY(0px)',
              }}
            >
              <IconButton onClick={() => setActiveWidget(vertical.id)} >
                <img
                  src={activeWidget === vertical.id ? vertical.srcActive : vertical.src}
                  alt={vertical.name}
                  style={{
                    width: '80px',
                    height: '120px',
                    objectFit: 'contain',
                  }}
                />
              </IconButton>
            </div>
          )
        })}
      </Slider>
    </div>
  );
};

export default Carousel;
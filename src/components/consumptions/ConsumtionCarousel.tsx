'use client';

import { useState } from 'react';

import { Swiper as SwiperObject } from "swiper";

import { Swiper, SwiperSlide } from 'swiper/react';
import { FreeMode, Navigation, Thumbs } from "swiper/modules";

import { Consumo } from '@/interfaces';
import { ConsumptionCard } from './ConsumptionCard';

import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';
import './carousel.css';

interface Props{
  consumos: Consumo[];
}

export const ConsumtionCarousel = ({consumos}: Props) => {
    const [thumbsSwiper, setThumbsSwiper] = useState<SwiperObject>();

  return (
    <>
        {/* thumbs */}
        <div className="SwiperConsumptionGraphic__Chips">
            <div className="ChipsSwiper__container swiper swiper-container-initialized swiper-container-horizontal swiper-container-pointer-events">
                <Swiper
                onSwiper={setThumbsSwiper}
                spaceBetween={16}
                slidesPerView={'auto'}
                freeMode={true}
                watchSlidesProgress={true}
                navigation
                modules={[FreeMode, Navigation, Thumbs]}
                className="ChipsSwiper__wrapper"
                >
                    {
                        consumos.map((consumo, i)=>(
                            <SwiperSlide
                            key={`consumtion-thumb-1-${i}`}
                            className="ChipsSwiper__slide"
                            >
                                <button 
                                className="Chip__Button">
                                    {consumo.nombreProducto}
                                </button>
                            </SwiperSlide>
                        ))
                    }
                </Swiper>
            </div>
        </div>
        

        {/* graphics */}
        <div className="MTRD_swiper-container">
            <Swiper
                slidesPerView={1}
                thumbs={{swiper: thumbsSwiper}}
                modules={[FreeMode, Navigation, Thumbs]}
                className="SwiperConsumptionGraphic__Wrapper"
            >
                {
                    consumos.map((consumo, i) =>(
                        <SwiperSlide key={`consumtion-card-1-${i}`}>
                            <ConsumptionCard consumo={consumo}/>
                        </SwiperSlide>
                    ))
                }
                
            </Swiper>
        </div>
 
    </>
  )
}

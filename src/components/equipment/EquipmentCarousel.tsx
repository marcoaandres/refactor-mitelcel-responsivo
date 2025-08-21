'use client';

import { Navigation} from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';

import { EquipmentCard } from './EquipmentCard';
import { Equipment as EquipmentInterface } from '@/interfaces';

interface Props {
  equipments: EquipmentInterface[];
}
export const EquipmentCarousel = ({equipments}: Props) => {
  return (
    <Swiper
      modules={[Navigation]}
      spaceBetween={16}
      navigation
      breakpoints={{
        0:{
          slidesPerView: 1,
          spaceBetween: 10,
          centeredSlides: true
        },
        414:{
          slidesPerView: 1.4,
          spaceBetween: 10,
          centeredSlides: true
        },
        1024:{
          slidesPerView: 3.5,
        }
      }}
    >
      { 
        equipments.map((equipo, i) =>(
          <SwiperSlide key={`equipment-${i}`} >
            <EquipmentCard equipment={equipo} />
          </SwiperSlide>
        ))
      }
    </Swiper>
  )
}

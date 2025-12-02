"use client"
import React, { useEffect, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Autoplay,EffectFade, Navigation, Pagination } from 'swiper/modules';

const Slider = () => {
    let [allProductsImg , setAllProductsImg] = useState([])
    useEffect(()=>{
        fetch('Products.json').then(res => res.json()).then(data => setAllProductsImg(data))
    },[])
    
    return (
        
        <div className='h-[100%]'>

        <Swiper
        spaceBetween={70}
        effect={'fade'}
        navigation={false}
        
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        modules={[Autoplay,EffectFade, Navigation, Pagination]}
        className="mySwiper"
      >
            {
                allProductsImg.map( slideImg => {
                    return (
                        <SwiperSlide className='h-full'>
                           <img className=' w-100 object-cover mx-auto h-70' src={slideImg.category.image} alt="" />
                        </SwiperSlide>
                    )
                })
                
            }
        </Swiper>
        </div>
    );
};

export default Slider;
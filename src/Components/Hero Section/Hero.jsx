
import Image from 'next/image';
import React from 'react';
import HeroImg from '../../../public/img/slider-hero-img.png'
import { Button } from '@heroui/react';


const Hero = () => {
    return (
    <div className=' py-10'>
        <div className='container flex items-center justify-between'>
            <div>
              <div className='bg-orange-400 font-bold rounded-lg text-sm py-1.5s px-4 w-fit'>COVID-19 PRODUCTS </div>
                <h1 className='text-7xl font-bold'>Face Mask <br /> Thermemter</h1>
            </div>

            <div>
              <Image src={HeroImg} alt='Thermometer Image With A Mask'></Image>
            </div>

        </div>

    </div>
    );
};

export default Hero;
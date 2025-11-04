'use client'

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';
import 'swiper/css/bundle';
import { useRouter } from 'next/navigation';

const Category = () => {
    const router = useRouter()

    const handleTypeClick = (type: string) => {
        router.push(`/shop/breadcrumb1?type=${type}`);
    };

    return (
        <>
            <div className="trending-block style-six md:pt-20 pt-10">
                <div className="container">
                    <div className="list-trending section-swiper-navigation style-small-border style-outline">
                        <Swiper
                            spaceBetween={12}
                            slidesPerView={2}
                            navigation
                            loop={true}
                            modules={[Navigation, Autoplay]}
                            breakpoints={{
                                576: {
                                    slidesPerView: 3,
                                    spaceBetween: 12,
                                },
                                768: {
                                    slidesPerView: 3,
                                    spaceBetween: 20,
                                },
                                992: {
                                    slidesPerView: 4,
                                    spaceBetween: 20,
                                },
                                1290: {
                                    slidesPerView: 5,
                                    spaceBetween: 30,
                                },
                            }}
                            className='h-full'
                        >
                            <SwiperSlide>
                                <div className="trending-item block relative cursor-pointer" onClick={() => handleTypeClick('smart')}>
                                    <div className="bg-img rounded-full bg-surface1 border-surface2 border-2 overflow-hidden">
                                        <Image
                                            src={'/images/collection/category-watch1.png'}
                                            width={300}
                                            height={300}
                                            alt='Smart watch'
                                            priority={true}
                                            placeholder="blur"
                                            blurDataURL="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 300'%3E%3Crect fill='%23e5e5e5' width='300' height='300'/%3E%3C/svg%3E"
                                            className='w-full'
                                            style={{ width: '100%', height: 'auto' }}
                                        />
                                    </div>
                                    <div className="trending-name text-center mt-5 duration-500">
                                        <span className='heading6 text-white'>Smart watch</span>
                                    </div>
                                </div>
                            </SwiperSlide>
                            <SwiperSlide>
                                <div className="trending-item block relative cursor-pointer" onClick={() => handleTypeClick('luxury')}>
                                    <div className="bg-img rounded-full bg-surface1 border-surface2 border-2 overflow-hidden">
                                        <Image
                                            src={'/images/collection/category-watch2.png'}
                                            width={300}
                                            height={300}
                                            alt='Luxury'
                                            priority={true}
                                            placeholder="blur"
                                            blurDataURL="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 300'%3E%3Crect fill='%23e5e5e5' width='300' height='300'/%3E%3C/svg%3E"
                                            className='w-full'
                                            style={{ width: '100%', height: 'auto' }}
                                        />
                                    </div>
                                    <div className="trending-name text-center mt-5 duration-500">
                                        <span className='heading6 text-white'>Luxury</span>
                                    </div>
                                </div>
                            </SwiperSlide>
                            <SwiperSlide>
                                <div className="trending-item block relative cursor-pointer" onClick={() => handleTypeClick('classic')}>
                                    <div className="bg-img rounded-full bg-surface1 border-surface2 border-2 overflow-hidden">
                                        <Image
                                            src={'/images/collection/category-watch3.png'}
                                            width={300}
                                            height={300}
                                            alt='Classic'
                                            priority={true}
                                            placeholder="blur"
                                            blurDataURL="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 300'%3E%3Crect fill='%23e5e5e5' width='300' height='300'/%3E%3C/svg%3E"
                                            className='w-full'
                                            style={{ width: '100%', height: 'auto' }}
                                        />
                                    </div>
                                    <div className="trending-name text-center mt-5 duration-500">
                                        <span className='heading6 text-white'>Classic</span>
                                    </div>
                                </div>
                            </SwiperSlide>
                            <SwiperSlide>
                                <div className="trending-item block relative cursor-pointer" onClick={() => handleTypeClick('fitness')}>
                                    <div className="bg-img rounded-full bg-surface1 border-surface2 border-2 overflow-hidden">
                                        <Image
                                            src={'/images/collection/category-watch4.png'}
                                            width={300}
                                            height={300}
                                            alt='Fitness'
                                            priority={true}
                                            placeholder="blur"
                                            blurDataURL="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 300'%3E%3Crect fill='%23e5e5e5' width='300' height='300'/%3E%3C/svg%3E"
                                            className='w-full'
                                            style={{ width: '100%', height: 'auto' }}
                                        />
                                    </div>
                                    <div className="trending-name text-center mt-5 duration-500">
                                        <span className='heading6 text-white'>Fitness</span>
                                    </div>
                                </div>
                            </SwiperSlide>
                            <SwiperSlide>
                                <div className="trending-item block relative cursor-pointer" onClick={() => handleTypeClick('apple')}>
                                    <div className="bg-img rounded-full bg-surface1 border-surface2 border-2 overflow-hidden">
                                        <Image
                                            src={'/images/collection/category-watch5.png'}
                                            width={300}
                                            height={300}
                                            alt='Apple watch'
                                            priority={true}
                                            placeholder="blur"
                                            blurDataURL="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 300'%3E%3Crect fill='%23e5e5e5' width='300' height='300'/%3E%3C/svg%3E"
                                            className='w-full'
                                            style={{ width: '100%', height: 'auto' }}
                                        />
                                    </div>
                                    <div className="trending-name text-center mt-5 duration-500">
                                        <span className='heading6 text-white'>Apple watch</span>
                                    </div>
                                </div>
                            </SwiperSlide>
                            <SwiperSlide>
                                <div className="trending-item block relative cursor-pointer" onClick={() => handleTypeClick('sport')}>
                                    <div className="bg-img rounded-full bg-surface1 border-surface2 border-2 overflow-hidden">
                                        <Image
                                            src={'/images/collection/category-watch3.png'}
                                            width={300}
                                            height={300}
                                            alt='Sport'
                                            priority={true}
                                            placeholder="blur"
                                            blurDataURL="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 300'%3E%3Crect fill='%23e5e5e5' width='300' height='300'/%3E%3C/svg%3E"
                                            className='w-full'
                                            style={{ width: '100%', height: 'auto' }}
                                        />
                                    </div>
                                    <div className="trending-name text-center mt-5 duration-500">
                                        <span className='heading6 text-white'>Sport</span>
                                    </div>
                                </div>
                            </SwiperSlide>
                        </Swiper>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Category
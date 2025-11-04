'use client'

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';
import 'swiper/css/bundle';
import { useRouter } from 'next/navigation';

const Collection = () => {
    const router = useRouter()

    const handleCategoryClick = (category: string) => {
        router.push(`/shop/breadcrumb1?category=${category}`);
    };

    return (
        <>
            <div className="trending-block style-six md:pt-20 pt-10">
                <div className="container">
                    <div className="heading3 text-center">Shop By Categories
                    </div>
                    <div className="list-trending section-swiper-navigation style-small-border style-outline md:mt-10 mt-6">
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
                                    slidesPerView: 4,
                                    spaceBetween: 20,
                                },
                                992: {
                                    slidesPerView: 5,
                                    spaceBetween: 20,
                                },
                                1290: {
                                    slidesPerView: 6,
                                    spaceBetween: 30,
                                },
                            }}
                            className='h-full'
                        >
                            <SwiperSlide>
                                <div className="trending-item block relative cursor-pointer" onClick={() => handleCategoryClick('pet')}>
                                    <div className="bg-img rounded-[32px] overflow-hidden">
                                        <Image
                                            src={'/images/collection/food.png'}
                                            width={300}
                                            height={300}
                                            alt='Food'
                                            priority={true}
                                            placeholder="blur"
                                            blurDataURL="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 300'%3E%3Crect fill='%23e5e5e5' width='300' height='300'/%3E%3C/svg%3E"
                                            className='w-full'
                                            style={{ width: '100%', height: 'auto' }}
                                        />
                                    </div>
                                    <div className="trending-name text-center mt-5 duration-500">
                                        <span className='heading6'>Food</span>
                                    </div>
                                </div>
                            </SwiperSlide>
                            <SwiperSlide>
                                <div className="trending-item block relative cursor-pointer" onClick={() => handleCategoryClick('pet')}>
                                    <div className="bg-img rounded-[32px] overflow-hidden">
                                        <Image
                                            src={'/images/collection/outfit.png'}
                                            width={300}
                                            height={300}
                                            alt='Outfits'
                                            priority={true}
                                            placeholder="blur"
                                            blurDataURL="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 300'%3E%3Crect fill='%23e5e5e5' width='300' height='300'/%3E%3C/svg%3E"
                                            className='w-full'
                                            style={{ width: '100%', height: 'auto' }}
                                        />
                                    </div>
                                    <div className="trending-name text-center mt-5 duration-500">
                                        <span className='heading6'>Outfits</span>
                                    </div>
                                </div>
                            </SwiperSlide>
                            <SwiperSlide>
                                <div className="trending-item block relative cursor-pointer" onClick={() => handleCategoryClick('pet')}>
                                    <div className="bg-img rounded-[32px] overflow-hidden">
                                        <Image
                                            src={'/images/collection/bed.png'}
                                            width={300}
                                            height={300}
                                            alt='Beds'
                                            priority={true}
                                            placeholder="blur"
                                            blurDataURL="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 300'%3E%3Crect fill='%23e5e5e5' width='300' height='300'/%3E%3C/svg%3E"
                                            className='w-full'
                                            style={{ width: '100%', height: 'auto' }}
                                        />
                                    </div>
                                    <div className="trending-name text-center mt-5 duration-500">
                                        <span className='heading6'>Beds</span>
                                    </div>
                                </div>
                            </SwiperSlide>
                            <SwiperSlide>
                                <div className="trending-item block relative cursor-pointer" onClick={() => handleCategoryClick('pet')}>
                                    <div className="bg-img rounded-[32px] overflow-hidden">
                                        <Image
                                            src={'/images/collection/toys.png'}
                                            width={300}
                                            height={300}
                                            alt='Toys'
                                            priority={true}
                                            placeholder="blur"
                                            blurDataURL="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 300'%3E%3Crect fill='%23e5e5e5' width='300' height='300'/%3E%3C/svg%3E"
                                            className='w-full'
                                            style={{ width: '100%', height: 'auto' }}
                                        />
                                    </div>
                                    <div className="trending-name text-center mt-5 duration-500">
                                        <span className='heading6'>Toys</span>
                                    </div>
                                </div>
                            </SwiperSlide>
                            <SwiperSlide>
                                <div className="trending-item block relative cursor-pointer" onClick={() => handleCategoryClick('pet')}>
                                    <div className="bg-img rounded-[32px] overflow-hidden">
                                        <Image
                                            src={'/images/collection/supplements.png'}
                                            width={300}
                                            height={300}
                                            alt='Supplements'
                                            priority={true}
                                            placeholder="blur"
                                            blurDataURL="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 300'%3E%3Crect fill='%23e5e5e5' width='300' height='300'/%3E%3C/svg%3E"
                                            className='w-full'
                                            style={{ width: '100%', height: 'auto' }}
                                        />
                                    </div>
                                    <div className="trending-name text-center mt-5 duration-500">
                                        <span className='heading6'>Supplements</span>
                                    </div>
                                </div>
                            </SwiperSlide>
                            <SwiperSlide>
                                <div className="trending-item block relative cursor-pointer" onClick={() => handleCategoryClick('pet')}>
                                    <div className="bg-img rounded-[32px] overflow-hidden">
                                        <Image
                                            src={'/images/collection/pharmacy.png'}
                                            width={300}
                                            height={300}
                                            alt='Pharmacy'
                                            priority={true}
                                            placeholder="blur"
                                            blurDataURL="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 300'%3E%3Crect fill='%23e5e5e5' width='300' height='300'/%3E%3C/svg%3E"
                                            className='w-full'
                                            style={{ width: '100%', height: 'auto' }}
                                        />
                                    </div>
                                    <div className="trending-name text-center mt-5 duration-500">
                                        <span className='heading6'>Pharmacy</span>
                                    </div>
                                </div>
                            </SwiperSlide>
                            <SwiperSlide>
                                <div className="trending-item block relative cursor-pointer" onClick={() => handleCategoryClick('pet')}>
                                    <div className="bg-img rounded-[32px] overflow-hidden">
                                        <Image
                                            src={'/images/collection/ring.png'}
                                            width={300}
                                            height={300}
                                            alt='Ring'
                                            priority={true}
                                            placeholder="blur"
                                            blurDataURL="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 300'%3E%3Crect fill='%23e5e5e5' width='300' height='300'/%3E%3C/svg%3E"
                                            className='w-full'
                                            style={{ width: '100%', height: 'auto' }}
                                        />
                                    </div>
                                    <div className="trending-name text-center mt-5 duration-500">
                                        <span className='heading6'>Ring</span>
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

export default Collection
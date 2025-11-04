import React from 'react'
import TopNavOne from '@/components/Header/TopNav/TopNavOne'
import MenuEleven from '@/components/Header/Menu/MenuEleven'
import SliderEleven from '@/components/Slider/SliderEleven'
import TrendingNow from '@/components/Home11/TrendingNow'
import productData from '@/data/Product.json'
import MenFashion from '@/components/Home11/MenFashion'
import Banner from '@/components/Home11/Banner'
import WomenFashion from '@/components/Home11/WomenFashion'
import Benefit from '@/components/Home11/Benefit'
import Seatbelts from '@/components/Home11/seatbelts'
import Newsletter from '@/components/Home11/Newsletter'
import Footer from '@/components/Footer/Footer'
import ModalNewsletter from '@/components/Modal/ModalNewsletter'

export default function Home() {
  return (
    <>
      <TopNavOne props="style-one bg-black" slogan="New customers save 10% with the code GET10" />
      <div id="header" className='relative w-full'>
        <MenuEleven />
        <SliderEleven />
      </div>
      <TrendingNow />
      <MenFashion data={productData} start={0} limit={3} />
      <Banner />
      <WomenFashion data={productData} start={0} limit={3} />
      <Benefit props="md:mt-20 mt-10 py-10 px-2.5 bg-surface rounded-[32px]" />
      <Seatbelts data={productData} start={0} limit={8} />
      <Newsletter />
      <Footer />
      <ModalNewsletter />
    </>
  )
}

import React from 'react'
import BlogItem from '../Blog/BlogItem'
import Seatbelts from './seatbelts'
import { BlogType } from '@/type/BlogType'
import { ProductType } from '@/type/ProductType'

interface Props {
    data: Array<BlogType>;
    productData: Array<ProductType>;
    start: number;
    limit: number;
    productStart?: number;
    productLimit?: number;
}
const NewsInsight: React.FC<Props> = ({ data, productData, start, limit, productStart = 0, productLimit = 12 }) => {
    return (
        <>
            <div className="news-block md:pt-20 pt-10">
                <div className="container">
                    <div className="heading3 text-center">News insight</div>
                    <div className="list-blog grid md:grid-cols-3 gap-[30px] md:mt-10 mt-6">
                        {data.slice(start, limit).map((prd, index) => (
                            <BlogItem key={index} data={prd} type='style-one' />
                        ))}
                    </div>
                </div>
            </div>
            <Seatbelts data={productData} start={productStart} limit={productLimit} />
        </>
    )
}

export default NewsInsight

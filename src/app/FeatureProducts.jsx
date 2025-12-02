"use client"
import Link from 'next/link';
import React, { useEffect, useState } from 'react';

const FeatureProducts = () => {
    let [allProducts , setAllProducts] = useState([])
        useEffect(()=>{
            fetch('Products.json').then(res => res.json()).then(data => setAllProducts(data))
        },[])
    return (
        <div className='flex justify-center items-center flex-col'>
            <h1 className='text-3xl mb-6'>Feature Products </h1>
            <div className='sm:grid grid-cols-4 gap-5'>
                {
                    allProducts.slice(0,8).map(product => 
                        <div key={product.id} className='bg-white p-2'>
                              <div>
                                <img src={product.category.image} className='h-20 mx-auto' alt="" />
                              </div>
                              <div className='space-y-2'>
                                <p>{product.title}</p>
                                <Link className='border block text-center border-gray-500 px-3 py-1 rounded' href={`/${product.id}`}>View</Link>
                              </div>
                        </div>
                    )
                }
            </div>
        </div>
    );
};

export default FeatureProducts;
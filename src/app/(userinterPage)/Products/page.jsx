"use client"
import Link from 'next/link';
import React, { useEffect, useState } from 'react';

const page = () => {
     let [allProducts , setAllProducts] = useState([])
     let [catagoryList,setCatagoryList] = useState([])
        useEffect(()=>{
            fetch('Products.json').then(res => res.json()).then(data => setAllProducts(data))
        },[])


        // catagory list setting
        allProducts.map(cata => {
            if(!catagoryList.includes(cata.category.name)){
                setCatagoryList([...catagoryList,cata.category.name])
            }
        })
        
    return (
        <div className='w-11/12 mx-auto'>
            <div className='flex  '>
                {
                    catagoryList.map(catagori => <button key={catagori} className='ml-6 border-b '>{catagori}</button>)
                }
            </div>
           <div className='sm:grid grid-cols-4 gap-5 mt-7 '>
                {
                  
                   allProducts.map(product => 
                        <div key={product.id} className='bg-white p-2'>
                              <div>
                                <img src={product.category.image} className='h-30 mx-auto' alt="" />
                              </div>
                              <div className='space-y-2'>
                                <p>{product.title.slice(0,30)}</p>
                                <div className='flex flex-col'>
                                    <span>Category : {product.category.name}</span>
                                    <span>Price : {product.price}</span>
                                </div>
                                <Link className='border block text-center border-gray-500 px-3 py-1 rounded' href={`/${product.id}`}>View</Link>
                              </div>
                        </div>
                    )
                }
            </div>
        </div>
    );
};

export default page;
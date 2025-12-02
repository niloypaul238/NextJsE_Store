"use client"
import Link from 'next/link';
import { useParams } from 'next/navigation';
import React, { use, useContext, useEffect, useState } from 'react';
import { MyContext } from '../Context';

const page = () => {
    let [allProducts , setAllProducts] = useState([])
            useEffect(()=>{
                fetch('Products.json').then(res => res.json()).then(data => setAllProducts(data))
            },[])

            
            let {ProductId} = useParams()
            let fillteer = allProducts.filter(pro => pro.id == ProductId)
           
            let [value, setValue] = useContext(MyContext)
            // buy function create 
            let buyFun = (e)=>{
                let findPro = allProducts.filter(prodUct => prodUct.id == e)
                let newArr = [...value,findPro[0]]
                setValue(newArr)
            }
            console.log(value);
    return (
        <div className='' >
        {
            fillteer.map(pro => {
                return(
                    <div key={pro.id} className='w-11/12 mx-auto mt-6 sm:grid grid-cols-2 border border-gray-300 p-4'>
                        <div>
                            <img src={pro.category?.image}  className='h-50 mx-auto' alt="" />
                            <div>

                            </div>
                        </div>
                        <div>
                            <p className='text-2xl'>{pro?.title.toUpperCase()}</p>
                            <p className='text-gray-600 '>{pro?.description}</p>
                            <p>Category  : {pro.category.name}</p>
                            <div>
                                <p className='flex '> Price : <span className='discount'>{pro.price}</span> <span className='ms-2.5 font-semibold'>{Math.round(pro.price - (pro.price * 5/100))}TK</span></p>
                            </div>
                            <div className='mt-6 flex '>
                                <Link href={'/'} className='border w-30 p-2 rounded border-gray-400  text-sm hover:bg-gray-500 hover:text-white'>View Products</Link> <button className='border p-2 w-30 rounded border-gray-400 ms-4 text-sm cursor-pointer hover:bg-gray-500 hover:text-white' id={pro.id} onClick={()=> buyFun(pro.id)}>Buy Now</button>
                            </div>
                        </div>
                    </div>
                )
            })
        }
        </div>
    );
};

export default page;
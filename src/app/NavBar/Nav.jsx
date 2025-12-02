"use client"
import Link from 'next/link';
import React, { useContext, useRef, useState } from 'react';
import { AiOutlineShoppingCart } from "react-icons/ai";
import { IoSearchOutline } from "react-icons/io5";
import { HiMiniXMark } from "react-icons/hi2";
import { MyContext } from '../Context';



const Nav = () => {
    let [value, setValue] = useContext(MyContext)
    let slide = useRef()
    let [slideToggle, setSlideToggle] = useState(true)
    let sliderFun = () =>{
        setSlideToggle(!slideToggle)
    }
    return (
        <>
        
            <div className='shadow fixed w-full top-0   z-100 bg-white '>
                <div className='w-11/12 mx-auto py-3 flex justify-between items-center'>
                    <div>
                        <h1 className='text-3xl'><span>E</span>-<span>Store</span></h1>
                    </div>
                    <div>
                        <ul className='flex gap-x-9'>
                            <Link href={'/'}>Home</Link>
                            <Link href={'/Products'}>All Products</Link>
                            <Link href={'/Contuct'}>Contuct Us</Link>
                        </ul>
                    </div>
                    <div className='sm:flex items-center gap-5'> 
                        <div className='flex items-center border relative border-gray-400 rounded px-2 py- '>
                        <input className='outline-0 border-0 p-1' type="text" placeholder='Search ....'/>
                        <IoSearchOutline className='bg-gray-600 absolute right-0 text-white h-full text-xl w-10 p-2 ' />
                        </div>
                        <div className='relative'>
                            <AiOutlineShoppingCart  onClick={()=>sliderFun()} className='text-2xl cursor-pointer hover:text-gray-800' />
                            <span className='absolute -top-3 -right-2'>{value.length}</span>
                        </div>
                    
                    </div>
                </div>

            </div>
                <div ref={slide} className={`fixed slideDuration z-201 h-full transition duration-500 ${slideToggle == true ? '-right-104' : "right-0"} top-0 bg-gray-400 w-100`}>
                    <HiMiniXMark onClick={()=>setSlideToggle(!slideToggle)} className='m-3 text-2xl text-white cursor-pointer' />  
                        <div>
                            
                            <div>
                                
                                {
                                    value.map(sinle => {
                                        return(
                                            <div key={sinle.id}>
                                                <div>
                                                    <img src={sinle?.category?.image} className='h-10' alt="" />
                                                </div>
                                            </div>
                                        )
                                    })
                                }
                            </div>
                        </div>  
                </div>   
        </>
    );
};

export default Nav;
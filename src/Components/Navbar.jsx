import { AnimatePresence, motion } from 'framer-motion'
import { img, p } from 'framer-motion/client'
import { Search, ShoppingCartIcon, User2Icon, X } from 'lucide-react'
import React, { useState } from 'react'

const Navbar = ({ addToCart = [], removeFromCart, setaddToCart }) => {
    const [modal, setModal] = useState(false)
    const removaAll = () => {
        setaddToCart([])
        localStorage.removeItem('items')
        setModal(false)
    }
    return (
        <>
            <nav className='w-full fixed top-0 backdrop-blur-3xl border-b   '>
                <div className='py-2 mx-auto container relative'>
                    <div className="flex items-center justify-between ">
                        <h1 className='font-bold text-3xl '>MarketPlace</h1>
                        <div className="flex items-center gap-1  bg-gray-300 w-1/3 px-4 py-2 text-gray-400 rounded-xl ">
                            <Search />
                            <input type="text" placeholder='Qidirish' className='outline-none placeholder:text-gray-400 ' />
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="relative">
                                <ShoppingCartIcon onClick={() => setModal(true)} />
                                <div className="rounded-full p-1 bg-blue-600 text-white text-sm absolute top-0 right-0"></div>
                            </div>
                            <User2Icon />
                        </div>

                    </div>
                </div>
            </nav>
            {modal && (
                <>
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setModal(fasle)} className="fixed inset-0 bg-black/60 z-[150] backdrop-blur-md" />
                    <motion.div initial={{ x: '0%' }} animate={{ x: 0 }} exit={{ x: '0%' }} className="fixed top-0 right-0 h-full w-[85%] max-w-[320px] bg-white z-[160] p-6 flex flex-col">
                        <div className="flex flex-col gap-2 relative ">
                            <div className="flex justify-between items-center mb-10">
                                <span className="font-black text-2xl text-[#1B6392]">MarketPlace</span>
                                <button onClick={() => setModal(false)} className="p-2 bg-gray-100 rounded-full"><X size={20} /></button>
                            </div>
                            <p className='font-semibold'>Savatdagi mahsulotlar soni {addToCart.length} ta</p>
                        </div>

                        {addToCart.length === 0 ? (
                            <div className="flex items-center justify h-screen">
                                <p>Hozircha savatingiz bo'sh</p>
                            </div>
                        ) :
                            < nav className="flex flex-col gap-1 mt-5 ">
                                {addToCart.map(item => (
                                    <div key={item.id} className="flex items-center justify-between   ">
                                        <div className="flex items-center gap-1">
                                            <img className='w-14 h-14 border border-gray-400 p-1 rounded-xl' src={item.thumbnail} alt="" />
                                            <div className="flex flex-col gap-2">
                                                <p className=' font-semibold'>{item.title}</p>
                                                <p className='text-blue-600 font-semibold'>{item.price}</p>
                                            </div>
                                        </div>
                                        <X onClick={() => removeFromCart(item.id)} />
                                    </div>
                                ))}
                                <button className='absolute bottom-0 text-center p-2 border border-blue-600 rounded-2xl hover:bg-blue-600 hover:text-white font-semibold cursor-pointer' onClick={removaAll}>Hammasini bekor qilish</button>
                            </nav>
                        }
                    </motion.div>
                </>
            )
            }
        </>
    )
}

export default Navbar

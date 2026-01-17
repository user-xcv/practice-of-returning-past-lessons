import { FileTerminalIcon, FilterIcon, Search, ShoppingBag, ShoppingCartIcon, ToggleLeft, User2Icon, X } from 'lucide-react'
import React, { useEffect, useState } from 'react'

const Home = ({ items, setAdd }) => {
    const [modal, setModal] = useState(false)
    const [filterBtn, setFilterBtn] = useState(true)
    const toggleOnFilterBtn = () => {
        setModal(true)
        setFilterBtn(false)
    }
    const toggleOffFilterBtn = () => {
        setModal(false)
        setFilterBtn(true)
    }



    return (
        <>
            <header className='mx-auto container' >

                <section className='mx-auto container'>
                    <div className="flex flex-col gap-3">
                        <div className="flex items-center justify-between">
                            <span className='font-semibold text-2xl '>Barcha mahsulotlar</span>
                            <div className="flex items-center gap-2">
                                {modal && (
                                    <div className="flex items-center gap-1">
                                        <button className="flex items-center gap-2 border rounded-sm p-1  border-gray-400 cursor-pointer " >
                                            Phone
                                        </button>
                                        <button className="flex items-center gap-2 border rounded-sm p-1  border-gray-400 cursor-pointer " >
                                            Phone
                                        </button>
                                        <button className="flex items-center gap-2 border rounded-sm p-1  border-gray-400 cursor-pointer " >
                                            Phone
                                        </button>
                                        <button className="flex items-center gap-2 border rounded-sm p-1  border-gray-400 cursor-pointer " >
                                            Phone
                                        </button>
                                    </div>

                                )}
                                {filterBtn ? (
                                    <button onClick={toggleOnFilterBtn} className="flex items-center gap-2 border rounded-sm p-1  border-gray-400 cursor-pointer " >
                                        <FilterIcon />
                                        Filterlash
                                    </button>
                                ) : (
                                    <X onClick={toggleOffFilterBtn} />
                                )}
                            </div>
                        </div>
                        <div className="grid grid-cols-4 gap-5">
                            {items.map(cart => (
                                cart.products.map(product => (
                                    <div key={product.id} className="border border-gray-300 rounded-xl flex flex-col gap-2">
                                        <img src={product.thumbnail} alt={product.thumbnail} />
                                        <div className="flex flex-col gap-4 p-4 border-t border-gray-300 ">
                                            <p className=' font-semibold '>{product.title}</p>
                                            <div className="flex items-center justify-between  ">
                                                <p className='font-semibold   '>{Math.floor(product.price)}000 so'm</p>
                                                <div onClick={() => setAdd(product)} className='p-2 rounded-xl bg-blue-700 text-white w-1/3 flex items-center justify-center gap-1 cursor-pointer hover:scale-90  '>
                                                    <ShoppingBag className='text-xs' />
                                                    Savatga
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            ))}
                        </div>
                    </div>
                </section>

            </header>
        </>
    )
}

export default Home

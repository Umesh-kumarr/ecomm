import React, { useState } from 'react';
import ProductCard from '../components/productCard';
import shoes from "../assets/shoes.svg";
import imagePro1 from "../assets/imageproduct.svg";
import imagePro2 from "../assets/imageProduct2.svg";
import imagePro3 from "../assets/imageProduct3.svg";
import imagePro4 from "../assets/imageProduct4.svg";
import imagePro5 from "../assets/imageProduct5.svg";
import imagePro6 from "../assets/imageProduct6.svg";


const cardData = {
    all: [
        { icon: imagePro1 },
        { icon: imagePro2 },
        { icon: imagePro3 },
        { icon: imagePro4 },
        { icon: imagePro5 },
        { icon: imagePro6 },
    ],
};


const Home = () => {
    const [activeTab, setActiveTab] = useState('all');

    return (

        <div className="flex flex-col gap-y-4 w-[67rem]">
            <div className="flex flex-row items-center justify-between p-4 bg-[#40bfff] text-white mt-7 rounded-xs h-80 ">
                <div className="ml-10 max-w-md">
                    <h1 className="text-3xl font-medium ">Adidas Men Running Sneakers</h1>
                    <p>Performance and design. Taken right to the edge.</p>
                    <a href="#" className="inline-block bg-white text-[#40bfff] font-semibold px-4 py-2 rounded-lg shadow hover:bg-gray-100">
                        SHOP NOW
                    </a>
                </div>
                <div className="mt-4">
                    <img src={shoes} alt="logo" className="mr-2" />
                </div>
            </div>

            <div className="p-4 bg-gray-100 text-black rounded h-14 flex items-center justify-between">
                <div className="flex items-center space-x-30">
                    <span>13 Items</span>
                    <div className="flex items-center space-x-2">
                        <label htmlFor="show" className="text-sm font-medium">
                            Sort by
                        </label>
                        <select
                            id="show"
                            className="px-3 py-1.5 border border-gray-300 rounded-md bg-white text-sm cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-400"
                        >
                            <option>Name</option>
                            <option>24</option>
                            <option>36</option>
                            <option>48</option>
                        </select>
                    </div>
                    <div className="flex items-center space-x-2">
                        <label htmlFor="show" className="text-sm font-medium">
                            Show
                        </label>
                        <select
                            id="show"
                            className="px-3 py-1.5 border border-gray-300 rounded-md bg-white text-sm cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-400"
                        >
                            <option>12</option>
                            <option>24</option>
                            <option>36</option>
                            <option>48</option>
                        </select>
                    </div>

                </div>


                <div className="flex items-center space-x-4 text-blue-500">
                    <button>
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="w-5 h-5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M4 4h6v6H4V4zm10 0h6v6h-6V4zM4 14h6v6H4v-6zm10 0h6v6h-6v-6z"
                            />
                        </svg>
                    </button>

                    <button>
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="w-5 h-5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M4 6h16M4 12h16M4 18h16"
                            />
                        </svg>
                    </button>
                </div>

            </div>


            {cardData[activeTab] && cardData[activeTab].length > 0 ? (
                <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-x-16 gap-y-6 mb-2">
                    {cardData[activeTab].map((item, idx) => (
                        <ProductCard key={idx} icon={item.icon} />
                    ))}
                </div>
            ) : (
                <div className="text-gray-500 italic">No products available</div>
            )}


            <div className="flex justify-center space-x-12 bg-[#f6f7f8] rounded-lg">
                <button className="px-7.5 py-5 rounded hover:bg-blue-100">1</button>
                <button className="px-7 py-5 rounded hover:bg-blue-100">2</button>
                <button className="px-7 py-5 rounded bg-[#33A0FF] text-white">3</button>
                <button className="px-7 py-5 rounded hover:bg-blue-100">4</button>
                <button className="px-7 py-5 rounded hover:bg-blue-100">5</button>
            </div>

        </div>
    )
}
export default Home;
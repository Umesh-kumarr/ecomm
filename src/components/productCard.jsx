const productCard = ({icon}) => {
    return (
        <div className="flex flex-col bg-[#f6f7f8] rounded-lg  w-78 h-95 relative">
            <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded">
                HOT
            </span>
            <img src={icon} alt="Puma Running Shoes" className="w-full h-66 object-contain" />
            <div className="flex flex-col p-2 bg-white w-76 ml-1 mb-1 rounded-md">
                <h2 className="text-lg font-bold text-gray-900 mb-2">Nike Air Max 270 React</h2>
                <div className="flex items-center mb-2">
                    <span className="text-yellow-400 text-lg">★</span>
                    <span className="text-yellow-400 text-lg">★</span>
                    <span className="text-yellow-400 text-lg">★</span>
                    <span className="text-yellow-400 text-lg">★</span>
                    <span className="text-gray-400 text-lg">★</span>
                </div>
                <div className="flex items-center gap-2 mb-4 h-2">
                    <span className="text-xl font-semibold text-[#33A0FF]">$299,43</span>
                    <span className="text-gray-400 line-through">$534,33</span>
                    <span className="text-red-500 font-semibold">24% Off</span>
                </div>
            </div>
        </div>
    );
};
export default productCard;
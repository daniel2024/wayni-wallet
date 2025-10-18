 const BalanceSkeleton = () => {
    return (
        <div className="px-6   text-white animate-pulse">

            <div className="flex justify-between items-center mb-10">

                <div className="flex items-center">
                    <div className="w-10 h-10 bg-gray-200 rounded-full mr-3"></div>

                    <div className="w-24 h-5 bg-gray-200 rounded-md"></div>
                </div>

            </div>

            <div className="flex flex-col items-center">
                <div className="w-20 h-4 bg-gray-200 rounded-md mb-2 opacity-70"></div>

                <div className="w-32 h-8 bg-gray-200 rounded-md"></div>
            </div>
        </div>
    );
};

export default BalanceSkeleton;
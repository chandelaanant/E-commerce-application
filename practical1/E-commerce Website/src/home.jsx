export function HomePage() {
    return (
        <>
            <div className="flex-col md:flex-row justify-between flex gap-4 items-start mx-4 py-12">

                <div className="flex bg-white rounded-lg shadow dark:bg-gray-800 flex-col w-full">

                    {/* Hero Section */}
                    <div className="relative w-full">
                        <img
                            src="https://cdn.pixabay.com/photo/2017/08/06/22/01/people-2597454_960_720.jpg"
                            alt="homepage banner"
                            className="object-cover w-full h-72 rounded-t-lg"
                        />
                    </div>

                    <div className="flex-auto p-8">

                        <div className="flex flex-wrap">
                            <h1 className="flex-auto text-3xl font-bold dark:text-gray-50">
                                Welcome to MyStore
                            </h1>

                            <div className="flex-none w-full mt-3 text-lg text-gray-500 dark:text-gray-300">
                                Discover premium products curated just for you.
                            </div>
                        </div>

                        {/* CTA Buttons */}
                        <div className="flex gap-4 mt-6 mb-8">
                            <button
                                type="button"
                                className="py-2 px-6 bg-indigo-600 hover:bg-indigo-700 text-white transition duration-200 font-semibold rounded-lg shadow-md"
                            >
                                Shop Now
                            </button>

                            <button
                                type="button"
                                className="py-2 px-6 border border-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 transition duration-200 font-semibold rounded-lg"
                            >
                                View Offers
                            </button>
                        </div>

                        {/* Featured Section */}
                        <div className="border-t pt-6">
                            <h2 className="text-xl font-semibold mb-4 dark:text-gray-50">
                                Featured Categories
                            </h2>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                                {["Electronics", "Clothing", "Accessories", "New Arrivals"].map((item) => (
                                    <div
                                        key={item}
                                        className="p-4 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-indigo-600 hover:text-white transition"
                                    >
                                        {item}
                                    </div>
                                ))}
                            </div>
                        </div>

                    </div>

                </div>
            </div>
        </>
    );
}


export function ProductCard({ product }) {
    return (
        <>
            <div className="flex-col md:flex-row justify-between flex gap-4 items-start mx-4 py-12">
                <div className="flex bg-white rounded-lg shadow dark:bg-gray-800 flex-col md:flex-row">

                    <div className="relative w-full md:w-48 flex justify-center items-center">
                        <img
                            src="https://cdn.pixabay.com/photo/2013/07/13/14/07/apparel-162180_960_720.png"
                            alt="shopping image"
                            className="object-cover w-full h-48 md:h-full rounded-t-lg md:rounded-l-lg md:rounded-t-none"
                        />
                    </div>

                    <form className="flex-auto p-6">
                        <div className="flex flex-wrap">
                            <h1 className="flex-auto text-xl font-semibold dark:text-gray-50">
                                Product name
                            </h1>
                            <div className="text-xl font-semibold text-gray-500 dark:text-gray-300">
                                $110.00
                            </div>
                            <div className="flex-none w-full mt-2 text-sm font-medium text-gray-500 dark:text-gray-300">
                                In stock
                            </div>
                        </div>

                        <div className="flex items-baseline mt-4 mb-6 text-gray-700 dark:text-gray-300">
                            <div className="flex space-x-2">

                                {["XS", "S", "M", "L", "XL"].map((size) => (
                                    <label key={size} className="text-center">
                                        <input
                                            type="radio"
                                            name="size"
                                            value={size.toLowerCase()}
                                            className="w-6 h-6 accent-violet-600"
                                        />
                                        {size}
                                    </label>
                                ))}

                            </div>

                            <a
                                href="#"
                                className="hidden ml-auto text-sm text-gray-500 underline md:block dark:text-gray-300"
                            >
                                Size Guide
                            </a>
                        </div>

                        <div className="flex mb-4 text-sm font-medium">
                            <button
                                type="button"
                                className="py-2 px-4 bg-indigo-600 hover:bg-indigo-700 text-white w-full transition ease-in duration-200 text-base font-semibold shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 rounded-lg"
                            >
                                Buy now
                            </button>
                        </div>

                        <p className="text-sm text-gray-500 dark:text-gray-300">
                            Free shipping on all continental US orders.
                        </p>
                    </form>

                </div>
            </div>
        </>
    );
}


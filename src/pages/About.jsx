import { Link } from 'react-router-dom'

const About = () => {
  return (
    <main className="min-h-screen bg-[#eef2f6] py-10 px-4 md:px-10">
      <div className="max-w-4xl mx-auto bg-white rounded-lg border border-gray-200 p-6 md:p-10 space-y-6">
        <h1 className="text-2xl md:text-3xl font-bold text-[#061836]">
          About BAZAARLY
        </h1>
        <p className="text-gray-600 text-sm md:text-base leading-relaxed">
          BAZAARLY ek modern online store hai jahan aapko electronics,
          fashion, home essentials aur beauty products ek hi jagah par
          milte hain. Hamara focus fast delivery, fair pricing aur verified
          quality par hai.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          <div className="bg-[#f4f6f9] p-4 rounded">
            <p className="text-xl font-bold text-[#1d5fd6]">10K+</p>
            <p className="text-xs text-gray-600 mt-1">Happy Customers</p>
          </div>
          <div className="bg-[#f4f6f9] p-4 rounded">
            <p className="text-xl font-bold text-[#1d5fd6]">500+</p>
            <p className="text-xs text-gray-600 mt-1">Curated Products</p>
          </div>
          <div className="bg-[#f4f6f9] p-4 rounded">
            <p className="text-xl font-bold text-[#1d5fd6]">24/7</p>
            <p className="text-xs text-gray-600 mt-1">Customer Support</p>
          </div>
        </div>

        <div>
          <Link
            to="/products"
            className="inline-block bg-[#1d5fd6] hover:bg-[#164bb0] text-white text-sm font-semibold px-5 py-2.5 rounded transition"
          >
            Explore Products
          </Link>
        </div>
      </div>
    </main>
  )
}

export default About

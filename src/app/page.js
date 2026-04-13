import Image from "next/image";
import Link from "next/link";


export const metadata = { 
  title: "MaveFoods - Home",
  description: "Welcome to MaveFoods, your one-stop shop for delicious meals. Explore our wide range of products and enjoy a seamless shopping experience.",
};


export default function Home() {
  return (
    <div className="relative min-h-screen flex items-center justify-center font-sans">

      {/* Background Image */}
      <Image
        src="/banner.png"
        alt="background"
        fill
        className="object-cover"
        priority
      />

      {/* Overlay (optional but recommended) */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center p-6 text-white">

        <h1 className="text-6xl font-bold ">
          Welcome to MaveFoods
        </h1>

        <p className="mt-4 text-lg">
          Your one-stop shop for all your needs. Explore our wide range of products and enjoy a seamless shopping experience.
        </p>

        <p className="mt-2">
          Browse foods, check details, and add them to your cart.
        </p>

        <div className="mt-10 flex gap-4">

         <Link href="/products">
            <button className="bg-red-500 rounded-2xl hover:bg-red-700 text-white font-bold py-2 px-4">
              Explore Products
            </button>
          </Link>

          <Link href="/cart">
            <button className="bg-yellow-500 rounded-2xl hover:bg-yellow-700 text-white font-bold py-2 px-4">
              View Cart
            </button>
          </Link>

        </div>

      </div>

    </div>
  );
}
import Image from "next/image";
import Link from "next/link";
import AddToCart from "../Cart/AddToCart";

const FoodCard = ({ product }) => {
  return (
    <div
      className="bg-white rounded-xl shadow-md hover:shadow-lg transition 
                    flex flex-col h-100 bg-linear-to-r from-red-950 to-black p-4"
    >
      {/* Image (fixed height) */}
      <div className="relative w-full h-40">
        <Image
          src={product.image_link}
          alt={product.dish_name}
          fill
          sizes="(max-width: 640px) 100vw,
         (max-width: 768px) 50vw,
         (max-width: 1024px) 33vw,
         25vw"
          className="object-cover rounded-lg"
        />
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 mt-3">
        {/* Title (fixed lines) */}
        <h2 className="text-lg font-semibold text-white line-clamp-2">
          {product.dish_name}
        </h2>

        {/* Category */}
        <p className="text-sm text-white capitalize mt-1">{product.category}</p>

        {/* Rating */}
        <div className="text-yellow-500 text-sm mt-1">
          {"⭐".repeat(product.rating)}
        </div>

        {/* Price */}
        <p className="text-base font-bold text-green-600 mt-2">
          ৳{product.price}
        </p>

        {/* Button pushed to bottom */}
        <Link href={`/products/${product.id}`} className="mt-auto">
          <button className="w-full bg-black text-white py-2 rounded-md hover:bg-gray-800 transition">
            View Details
          </button>
        </Link>

        <div className="flex items-center justify-center mt-5">
              <AddToCart data={product}></AddToCart>
        </div>
      




      </div>
    </div>
  );
};

export default FoodCard;

import AddToCart from '@/Components/Cart/AddToCart';
import Image from 'next/image';
import React from 'react';

const ProductDetailsPage =async ({params}) => {

    const { productID } =await params;

    const res = await fetch(`https://phi-lab-server.vercel.app/api/v1/lab/foods/${productID}`);
    const product = await res.json();
    const data = product.data;
    console.log(data);

    return (
        <div className="min-h-screen bg-linear-to-r from-red-900 to-black flex items-center justify-center p-6">

  <div className="max-w-3xl w-full border border-white rounded-2xl p-6 text-white shadow-lg">

    {/* Image */}
    <div className="flex justify-center mb-6">
      <div className="relative w-64 h-64">
        <Image
          src={data.image_link}
          alt={data.dish_name}
          fill
          sizes="256px"
          className="object-cover rounded-xl"
        />
      </div>
    </div>

    {/* Title */}
    <h1 className="text-3xl font-bold text-center mb-4">
      {data.dish_name}
    </h1>

    {/* Category */}
    <p className="text-center text-gray-300 mb-4 capitalize">
      Category: {data.category}
    </p>


    <div className='flex justify-center mb-6'>

      <AddToCart data ={data}></AddToCart>

    </div>

    {/* Price + Rating */}
    <div className="flex justify-between items-center mb-6">
      <p className="text-xl font-semibold text-green-400">
        ৳{data.price}
      </p>
      <p className="text-yellow-400">
        {"⭐".repeat(data.rating)}
      </p>
    </div>

    {/* Ingredients */}
    <div className="mb-6">
      <h2 className="text-xl font-semibold mb-2">Main Ingredients</h2>
      <ul className="list-disc list-inside text-gray-300 space-y-1">
        {data.main_ingredients.slice(0, 5).map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>

    {/* Nutrition */}
    <div className="mb-6">
      <h2 className="text-xl font-semibold mb-2">Nutrition</h2>
      <div className="grid grid-cols-2 gap-2 text-gray-300">
        <p>Calories: {data.approximate_nutrition_per_serving.calories}</p>
        <p>Protein: {data.approximate_nutrition_per_serving.protein}</p>
        <p>Carbs: {data.approximate_nutrition_per_serving.carbohydrates}</p>
        <p>Fat: {data.approximate_nutrition_per_serving.fat}</p>
      </div>
    </div>

    {/* Cooking Steps */}
    <div>
      <h2 className="text-xl font-semibold mb-2">Cooking Steps</h2>
      <ol className="list-decimal list-inside text-gray-300 space-y-2">
        {data.cooking_steps.slice(0, 3).map((step, index) => (
          <li key={index}>{step}</li>
        ))}
      </ol>
    </div>

  </div>
</div>
    );
};

export default ProductDetailsPage;
import FoodCard from "@/Components/FoodCard/FoodCard";
import React from "react";

export const metadata = {
    title: 'Products - MaveFoods',
    description: 'Explore our wide range of delicious meals and food products at MaveFoods.',
};

const ProductPage = async () => {

    const res = await fetch("https://phi-lab-server.vercel.app/api/v1/lab/foods");
    const products = await res.json();
    const data = products.data;
    console.log(data);

  return (

    <div className="bg-linear-to-r from-red-900 to-black text-white  gap-4 font-sans ">


      <div>
        <h1 className="text-center text-4xl font-bold  ">Products</h1>
        <p className="text-center font-bold ">Welcome to our products page!</p>
      </div>


     <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 p-5 mt-10 w-[90%] mx-auto">
        {
        data.map((product) => (<FoodCard key={product.id} product={product}></FoodCard>))
       }
     </div>

   









    </div>
  );
};

export default ProductPage;

import { useState } from "react";
import AddProductForm from "../components/AddProductForm";

const Products = () => {
  const [isActive, setIsActive] = useState(true)

  return (
    <section id="products" className="page overflow-x-hidden">
      <AddProductForm isActive={isActive} setIsActive={setIsActive} />
      <h2>Products</h2>
      <div className="mt-5 mb-3 flex justify-between sm:justify-start items-center gap-3">
        <select
          className="border border-gray-400 rounded p-1 text-sm sm:text-[16px] cursor-pointer outline-none text-(--text-clr)"
          name="categories"
        >
          <option value="all">All</option>
          <option value="vegetables">Vegetables</option>
          <option value="fruits">Fruits</option>
          <option value="groceries(kirana)">Groceries (Kirana)</option>
          <option value="non-vegetables">Non-Vegetables</option>
        </select>
        <button onClick={()=>setIsActive(true)} className="px-3 py-1 bg-(--primary-clr) text-white rounded text-sm sm:text-[16px] cursor-pointer hover:bg-(--secondary-clr) transition">
          Add Product
        </button>
      </div>
      <div className="overflow-x-auto w-full">
        <table className="w-full">
          <thead>
            <tr>
              <th>Product Id</th>
              <th>Name</th>
              <th>Price</th>
              <th>Category</th>
              <th>Stock</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>tomato12345</td>
              <td>Tomato</td>
              <td>₹ 40</td>
              <td>Fruit</td>
              <td>Available</td>
              <td className="cursor-pointer">Edit / Delete</td>
            </tr>
            <tr>
              <td>tomato12345</td>
              <td>Tomato</td>
              <td>₹ 40</td>
              <td>Fruit</td>
              <td>Available</td>
              <td className="cursor-pointer">Edit / Delete</td>
            </tr>
            <tr>
              <td>tomato12345</td>
              <td>Tomato</td>
              <td>₹ 40</td>
              <td>Fruit</td>
              <td>Available</td>
              <td className="cursor-pointer">Edit / Delete</td>
            </tr>
            <tr>
              <td>tomato12345</td>
              <td>Tomato</td>
              <td>₹ 40</td>
              <td>Fruit</td>
              <td>Available</td>
              <td className="cursor-pointer">Edit / Delete</td>
            </tr>
            <tr>
              <td>tomato12345</td>
              <td>Tomato</td>
              <td>₹ 40</td>
              <td>Fruit</td>
              <td>Available</td>
              <td className="cursor-pointer">Edit / Delete</td>
            </tr>
            <tr>
              <td>tomato12345</td>
              <td>Tomato</td>
              <td>₹ 40</td>
              <td>Fruit</td>
              <td>Available</td>
              <td className="cursor-pointer">Edit / Delete</td>
            </tr>
            <tr>
              <td>tomato12345</td>
              <td>Tomato</td>
              <td>₹ 40</td>
              <td>Fruit</td>
              <td>Available</td>
              <td className="cursor-pointer">Edit / Delete</td>
            </tr>
            <tr>
              <td>tomato12345</td>
              <td>Tomato</td>
              <td>₹ 40</td>
              <td>Fruit</td>
              <td>Available</td>
              <td className="cursor-pointer">Edit / Delete</td>
            </tr>
            <tr>
              <td>tomato12345</td>
              <td>Tomato</td>
              <td>₹ 40</td>
              <td>Fruit</td>
              <td>Available</td>
              <td className="cursor-pointer">Edit / Delete</td>
            </tr>
            <tr>
              <td>tomato12345</td>
              <td>Tomato</td>
              <td>₹ 40</td>
              <td>Fruit</td>
              <td>Available</td>
              <td className="cursor-pointer">Edit / Delete</td>
            </tr>
            <tr>
              <td>tomato12345</td>
              <td>Tomato</td>
              <td>₹ 40</td>
              <td>Fruit</td>
              <td>Available</td>
              <td className="cursor-pointer">Edit / Delete</td>
            </tr>
            <tr>
              <td>tomato12345</td>
              <td>Tomato</td>
              <td>₹ 40</td>
              <td>Fruit</td>
              <td>Available</td>
              <td className="cursor-pointer">Edit / Delete</td>
            </tr>
            <tr>
              <td>tomato12345</td>
              <td>Tomato</td>
              <td>₹ 40</td>
              <td>Fruit</td>
              <td>Available</td>
              <td className="cursor-pointer">Edit / Delete</td>
            </tr>
            <tr>
              <td>tomato12345</td>
              <td>Tomato</td>
              <td>₹ 40</td>
              <td>Fruit</td>
              <td>Available</td>
              <td className="cursor-pointer">Edit / Delete</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default Products;

"use client"
import Image from "next/image";
import { useState } from "react";

const items = [
  {
    image: "testing.jpg",
    name: "Jewellary 1",
    caret: 12
  },
  {
    image: "testing.jpg",
    name: "Jewellary 2",
    caret: 18
  },
  {
    image: "testing.jpg",
    name: "Jewellary 3",
    caret: 24
  }
]

export default function Home() {
  let [currentGoldPrice, setCurrentGoldPrice] = useState<any>(0)

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 font-sans">
      <div className="w-3xl">
        <label htmlFor="">Current Gold Price of 24 carat</label>
        <input
          type="text"
          placeholder="Enter your name"
          value={currentGoldPrice}
          onChange={(e) => setCurrentGoldPrice(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-10">
        {
          items.length > 0 && items.map((item : any, index: number) => (
            <div className="w-full p-6 border border-gray-200 rounded-xl shadow-xl">
              <a href="#" className="flex justify-center">
                <img className="rounded-base h-[200px] w-[200px]" src={item.image} alt="" />
              </a>
              <a href="#">
                <h5 className="mt-6 mb-2 text-2xl font-semibold tracking-tight text-heading">{item.name}</h5>
              </a>
              <p className="mb-6 text-body">caret : {item.caret}</p>
              <p>Price : { currentGoldPrice * (item.caret/24) }</p>
            </div>
          ))
        }
      </div>
    </div>
  );
}

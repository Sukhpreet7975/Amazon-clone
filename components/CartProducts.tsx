"use client";

import CartProduct from "@/components/CartProduct";
import CartSummary from "@/components/CartSummary";
import { store } from "@/lib/store";
import { Product } from "@/type";
import Link from "next/link";

const CartProducts = () => {
    const {cartProduct}=store()
  return (
    <div>
        {cartProduct?.length > 0 ? (
            <>
            <h1 className="text-3xl font-bold tracking-wide text-gray-900 sm:text-4xl">Shopping Cart</h1>
            <div className="mt-10 lg:grid lg:grid-cols-12 lg:items-start lg:gap-x-12">
                <section className="lg:col-span-7">
                    <div className="divide-y divide-gray-200 border-b border-t border-r-gray-200 last:border-b-0">
                        {cartProduct?.map((product:Product)=>(
                            <CartProduct key={product?.id} product={product}/>
                        ))}
                    </div>
                </section>
                <CartSummary />
            </div>
            </>
            ):(
            <div className="bg-white h-96 my-10 flex flex-col gap-4 items-center justify-center py-5 rounded-lg border border-gray-200 drop-shadow-2xl">
                <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Shopping Cart</h1>
                <p className="text-base max-w-[700px] text-center text-gray-600 tracking-wide leading-6">Your cart is empty. Lorem, ipsum dolor sit amet consectetur adipisicing elit. Recusandae nisi est exercitationem accusamus reiciendis cum corrupti vitae natus ipsum, distinctio pariatur provident vero veritatis eveniet animi, nulla ut. Cum, reprehenderit!</p>
                <Link href={"/"} className="bg-gray-800 text-gray-200 px-8 py-4 rounded-md hover:bg-black hover:text-white duration-200 uppercase text-sm font-semibold tracking-wide"> go to shopping</Link>
            </div>
            )}
    </div>
  )
}

export default CartProducts
import { useState } from "react";
export default function Quantity(){

    const[Quantity, setQuantity] = useState(1);
    return (
        <>
        <button onClick={
            ()=> setQuantity(Quantity+1)
        }>
            Increase
        </button>

        <button onClick={
            ()=> setQuantity(Quantity-1)
        }>
            Decrease
        </button>

        <button onClick={
            ()=> setQuantity(0)
        }>
            Reset
        </button>

        <h1>Bill!</h1>
        <h2>Total price: {Quantity * 500}</h2>

        </>
    );
}
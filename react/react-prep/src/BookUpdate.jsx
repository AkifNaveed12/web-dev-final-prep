import { useState } from "react";

export default function BookUpdate() {
  const [book, setBook] = useState({
    title: "45 laws of power",
    price: 1000,
    stock: 200,
    Writer: {
      name: "Abc",
      age: 47,
    },
  });

  function handleUpdate() {
    setBook((prev) => ({
      ...prev,
      price: prev.price - (prev.price * 0.1),
      Writer: {
        ...prev.Writer,
        name: "def",
      },
    }));
  }

  return (
    <div>
      <p>
        {book.title} — ${book.price} (Writer: {book.Writer.name})
      </p>
      <button onClick={handleUpdate}>Apply discount & update writer</button>
    </div>
  );
}
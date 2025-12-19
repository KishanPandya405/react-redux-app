import { useDispatch } from "react-redux";
import { addProduct } from "../Products/ProductSlice";
import { useState } from "react";

export default function ProductCrud() {
  const dispatch = useDispatch();
  const [title, setTitle] = useState("");

  const add = () => {
    dispatch(addProduct({ id: Date.now(), title, price: 100 }));
    setTitle("");
  };

  return (
    <>
      <h2>Add Product</h2>
      <input value={title} onChange={e => setTitle(e.target.value)} />
      <button onClick={add}>Add</button>
    </>
  );
}

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../Products/ProductSlice";

export default function ProductList() {
  const dispatch = useDispatch();
  const { list, loading } = useSelector(state => state.products);

  useEffect(() => {
    dispatch(fetchProducts());
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <>
      <h2>Total Products: {list.length}</h2>
      <table border="1">
        <thead>
          <tr>
            <th>Title</th>
            <th>Price</th>
          </tr>
        </thead>
        <tbody>
          {list.map(p => (
            <tr key={p.id}>
              <td>{p.title}</td>
              <td>${p.price}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

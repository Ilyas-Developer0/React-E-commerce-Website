import { useState, useEffect } from "react";
import { useCart } from '../context/CartContext'

function Products({ searchQuery }) {
  const { cartItems, addToCart, removeFromCart } = useCart()
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("https://fakestoreapi.com/products");
        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }
        const data = await response.json();
        
        setProducts(data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchProducts();

  }, []);

  if (loading) {
    return <h2 className="text-center mt-10">Loading Products...</h2>;
  }
  if (error) {
    return <h2 className="text-center text-red-500">{error}</h2>;
  }

  const query = searchQuery.trim().toLowerCase()
  const filteredProducts = query
    ? products.filter((product) =>
        product.title.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query)
      )
    : products

  if (filteredProducts.length === 0) {
    return <h2 className="text-center mt-10">No products found.</h2>
  }

  return (
    <div className="grid md:grid-cols-3 gap-6 p-6">

      {filteredProducts.map(product => {
        const inCart = cartItems.some((item) => item.id === product.id)
        return (
          <div
            key={product.id}
            className="border rounded-xl p-4 shadow hover:shadow-lg transition"
          >

            <img
              src={product.image}
              alt={product.title}
              className="h-40 mx-auto object-contain"
            />

            <h2 className="font-semibold mt-3 text-sm">
              {product.title}
            </h2>

            <p className="text-orange font-bold mt-2">
              ${product.price}
            </p>

            <button
              onClick={() => inCart ? removeFromCart(product.id) : addToCart(product)}
              className={`w-full mt-3 py-2 rounded-lg text-white ${inCart ? 'bg-red-600 hover:bg-red-500' : 'bg-orange-600 hover:bg-orange-500'}`}
            >
              {inCart ? 'Remove Item' : 'Add To Cart'}
            </button>

          </div>
        )
      })}

    </div>
  );
}

export default Products;

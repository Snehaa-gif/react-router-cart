import { useCart } from "../context/CartContext";

/**
 * ProductCard shows one product: image, category, title, description and price.
 * The button shows "Add to Cart", or "Remove from Cart" if the product is already in the cart.
 */
function ProductCard({ product }) {
  const { isInCart, addToCart, removeFromCart } = useCart();
  const { id, title, price, image, category, description } = product;
  const inCart = isInCart(id);

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-100 transition hover:-translate-y-1 hover:shadow-lg">
      <div className="flex h-52 items-center justify-center bg-white p-6">
        <img src={image} alt={title} className="h-full w-full object-contain" loading="lazy" />
      </div>

      <div className="flex flex-1 flex-col gap-2 border-t border-slate-100 p-5">
        <span className="w-fit rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium capitalize text-indigo-600">
          {category}
        </span>
        <h2 className="line-clamp-2 font-semibold leading-snug" title={title}>
          {title}
        </h2>
        <p className="line-clamp-3 text-sm text-slate-500">{description}</p>

        <div className="mt-auto flex items-center justify-between gap-3 pt-3">
          <p className="text-xl font-bold text-slate-900">${price.toFixed(2)}</p>
          {inCart ? (
            <button
              type="button"
              onClick={() => removeFromCart(id)}
              className="rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm font-medium text-red-600 transition hover:bg-red-100 focus:outline-none focus:ring-4 focus:ring-red-100"
            >
              Remove from Cart
            </button>
          ) : (
            <button
              type="button"
              onClick={() => addToCart(product)}
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-200"
            >
              Add to Cart
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

export default ProductCard;

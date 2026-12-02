import { Link } from "react-router-dom";
import { useCart, DISCOUNT_RATE } from "../context/CartContext";

const money = (value) => `$${value.toFixed(2)}`;

/**
 * CartPage lists every cart item with quantity controls, the price for each item
 * (price x quantity), and an order summary with the 10% discount.
 */
function CartPage() {
  const { cart, removeFromCart, increaseQuantity, decreaseQuantity, itemCount, subtotal, discount, finalTotal } = useCart();

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-md py-20 text-center">
        <p className="text-6xl" aria-hidden="true">🛒</p>
        <h1 className="mt-4 text-2xl font-bold">Your cart is empty</h1>
        <p className="mt-2 text-slate-500">Browse the products and add something you like.</p>
        <Link
          to="/"
          className="mt-6 inline-block rounded-lg bg-indigo-600 px-5 py-2.5 font-medium text-white transition hover:bg-indigo-700"
        >
          Go to Products
        </Link>
      </div>
    );
  }

  return (
    <>
      <h1 className="mb-6 text-3xl font-bold tracking-tight">
        Your Cart <span className="text-lg font-medium text-slate-400">({itemCount} {itemCount === 1 ? "item" : "items"})</span>
      </h1>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Cart items */}
        <ul className="space-y-4 lg:col-span-2">
          {cart.map((item) => (
            <li key={item.id} className="flex flex-col gap-4 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-100 sm:flex-row sm:items-center">
              <img src={item.image} alt={item.title} className="h-24 w-24 flex-shrink-0 self-center object-contain" />

              <div className="min-w-0 flex-1">
                <h2 className="font-semibold leading-snug">{item.title}</h2>
                <p className="mt-1 text-sm text-slate-500">{money(item.price)} each</p>

                <div className="mt-3 flex flex-wrap items-center gap-4">
                  {/* Quantity controls */}
                  <div className="flex items-center rounded-lg ring-1 ring-slate-200">
                    <button
                      type="button"
                      onClick={() => decreaseQuantity(item.id)}
                      disabled={item.quantity === 1}
                      className="px-3 py-1.5 text-lg font-semibold text-slate-600 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
                      aria-label={`Decrease quantity of ${item.title}`}
                    >
                      −
                    </button>
                    <span className="min-w-10 text-center font-semibold" aria-live="polite">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => increaseQuantity(item.id)}
                      className="px-3 py-1.5 text-lg font-semibold text-slate-600 transition hover:bg-slate-100"
                      aria-label={`Increase quantity of ${item.title}`}
                    >
                      +
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeFromCart(item.id)}
                    className="rounded-lg border border-red-200 px-3 py-1.5 text-sm font-medium text-red-600 transition hover:bg-red-50"
                  >
                    Remove from Cart
                  </button>
                </div>
              </div>

              {/* Price for this item = price x quantity */}
              <p className="text-right text-lg font-bold sm:min-w-24">{money(item.price * item.quantity)}</p>
            </li>
          ))}
        </ul>

        {/* Order summary */}
        <aside className="h-fit rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100 lg:sticky lg:top-24">
          <h2 className="text-lg font-semibold">Order Summary</h2>
          <dl className="mt-4 space-y-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-slate-500">Total ({itemCount} {itemCount === 1 ? "item" : "items"})</dt>
              <dd className="font-medium">{money(subtotal)}</dd>
            </div>
            <div className="flex justify-between text-emerald-600">
              <dt>Discount ({DISCOUNT_RATE * 100}%)</dt>
              <dd className="font-medium">−{money(discount)}</dd>
            </div>
            <div className="flex justify-between border-t border-slate-100 pt-3 text-base">
              <dt className="font-semibold">Final Price</dt>
              <dd className="text-xl font-bold text-indigo-600">{money(finalTotal)}</dd>
            </div>
          </dl>
          <Link to="/" className="mt-6 block text-center text-sm font-medium text-indigo-600 hover:underline">
            ← Continue shopping
          </Link>
        </aside>
      </div>
    </>
  );
}

export default CartPage;

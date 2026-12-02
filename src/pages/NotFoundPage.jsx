import { Link } from "react-router-dom";

/** NotFoundPage is shown for any URL that doesn't match a route. */
function NotFoundPage() {
  return (
    <div className="py-24 text-center">
      <p className="text-6xl font-bold text-indigo-600">404</p>
      <h1 className="mt-4 text-2xl font-bold">Page not found</h1>
      <Link to="/" className="mt-6 inline-block font-medium text-indigo-600 hover:underline">
        Back to Products
      </Link>
    </div>
  );
}

export default NotFoundPage;

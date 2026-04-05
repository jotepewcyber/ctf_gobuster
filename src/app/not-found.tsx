export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center text-red-800 font-mono">

      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">
          Access Denied !!
        </h1>

        <p className="text-gray-500 mb-6">
          This path does not exist...Try searching other paths !!!
        </p>

        <a
          href="/"
          className="bg-yellow-600 px-4 py-2 rounded-2xl"
        >
          Go Back Home
        </a>
      </div> 

    </div>
  );
}
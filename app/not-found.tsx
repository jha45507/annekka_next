import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex items-center justify-center py-10 bg-white px-6">
      
      <div className="max-w-md w-full text-center">
        
        {/* 404 Circle */}
        <div className="mx-auto flex items-center justify-center 
                        w-40 h-40 rounded-full 
                        bg-primary shadow-xl">
          <h1 className="text-6xl font-extrabold text-white">404</h1>
        </div>

        {/* Text */}
        <h2 className="mt-8 text-2xl font-bold text-gray-800">
          Page Not Found
        </h2>

        <p className="mt-3 text-gray-600">
          Sorry, the page you are looking for doesn’t exist or has been moved.
        </p>

        {/* Buttons */}
        <div className="mt-8 flex justify-center gap-4">
          
          <Link
            href="/"
            className="px-6 py-3 rounded-lg 
                       bg-primary text-white font-semibold
                       shadow-md hover:opacity-90 
                       transition duration-300"
          >
            Go Home
          </Link>



        </div>
      </div>

    </div>
  );
}
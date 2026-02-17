import { Link } from 'react-router';

export default function NotFoundPage() {
  return (
    <div className="h-screen flex items-center justify-center bg-slate-300">
      <div className="w-95 rounded-2xl bg-linear-to-b from-slate-100 to-slate-500 shadow-2xl px-8 py-10">
        <h1 className="text-center text-6xl font-extrabold text-blue-950 drop-shadow-sm">
          404
        </h1>

        <p className="mt-4 text-center text-lg font-semibold text-gray-800">
          Page Not Found
        </p>

        <div className="mt-10 flex flex-col gap-4">
          <Link
            to="/"
            className="
              w-full py-2 rounded-xl
              bg-linear-to-b from-zinc-100 to-gray-400
              text-blue-950 text-lg font-bold
              flex items-center justify-center gap-2
              transition-all duration-200
              hover:translate-y-0.5 hover:shadow-xl
            "
          >
            <span className="material-symbols-outlined">arrow_back</span>
            Back to HomePage
          </Link>
        </div>
      </div>
    </div>
  );
}

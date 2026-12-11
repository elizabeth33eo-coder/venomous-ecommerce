import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center bg-black px-6 text-center">

      <h1 className="text-8xl font-black">404</h1>

      <p className="mt-5 text-gray-400">
        Lo sentimos, la página que buscás no existe.
      </p>

      <Link
        href="/"
        className="mt-8 border border-white px-8 py-3 transition hover:bg-white hover:text-black"
      >
        VOLVER AL INICIO
      </Link>

    </main>
  );
}
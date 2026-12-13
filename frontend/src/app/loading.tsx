export default function Loading() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-black">
      <div className="text-center">
        <h1 className="animate-pulse text-3xl font-bold tracking-[0.4em] text-white">
          VENOMOUS
        </h1>

        <p className="mt-4 text-sm tracking-widest text-gray-500">
          CARGANDO...
        </p>
      </div>
    </main>
  );
}
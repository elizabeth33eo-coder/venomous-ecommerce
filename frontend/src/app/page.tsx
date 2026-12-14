import CatalogGrid from "@/components/CatalogGrid";

export default function Home() {
  return (
    <main>
      <section className="flex min-h-[450px] flex-col items-center justify-center px-6 text-center">
        <p className="mb-5 text-xs tracking-[0.5em] text-gray-400">
          BIENVENIDO/A A VENOMOUS 🤍
        </p>

        <h1 className="text-5xl font-black tracking-[0.15em] sm:text-7xl">
          VENOMOUS
        </h1>

        <p className="mt-6 max-w-md text-sm leading-7 text-gray-400">
          Descubrí nuestra colección y encontrá lo que estás buscando.
        </p>

        <a
          href="#productos"
          className="mt-8 border border-white px-10 py-4 text-xs tracking-widest transition hover:bg-white hover:text-black"
        >
          EXPLORAR
        </a>
      </section>

      <div id="productos">
        <CatalogGrid />
      </div>
    </main>
  );
}
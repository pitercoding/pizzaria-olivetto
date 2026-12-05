import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Página não encontrada",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <>
      <Header />

      <main className="flex min-h-[70vh] flex-col items-center justify-center px-4 pt-24 pb-16 text-center">
        <p className="text-7xl font-serif font-bold text-red-600">404</p>
        <h1 className="mt-4 text-3xl md:text-4xl font-serif font-bold">
          Página não encontrada
        </h1>
        <p className="mt-4 max-w-md text-gray-700 font-sans">
          O endereço que você abriu não existe ou foi movido. Que tal voltar ao
          início ou reservar uma mesa?
        </p>

        <div className="mt-8 flex flex-col sm:flex-row gap-3">
          <Link
            href="/"
            className="bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition"
          >
            Voltar ao início
          </Link>
          <Link
            href="/reservations"
            className="px-6 py-3 rounded-lg font-semibold border border-gray-300 hover:bg-gray-100 transition"
          >
            Reservar uma mesa
          </Link>
        </div>
      </main>

      <Footer />
    </>
  );
}

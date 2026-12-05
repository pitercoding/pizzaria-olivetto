import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Image from "next/image";
import ReservationForm from "@/components/ReservationForm";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Reservas",
  description:
    "Reserve sua mesa na Pizzaria Olivetto, no centro do Rio de Janeiro. Preencha o formulário e receba a confirmação por e-mail.",
  path: "/reservations",
});

export default function ReservationsPage() {
  return (
    <>
      <Header />

      {/* Banner */}
      <div className="relative w-full h-64 md:h-80 lg:h-96 mb-10 flex items-center justify-center">
        <Image
          src="/gallery/reservations-banner.webp"
          alt="Banner Reservas"
          fill
          className="object-cover object-center rounded-lg"
          priority
        />
        <div className="absolute inset-0 bg-black/30 rounded-lg flex items-center justify-center">
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white text-center px-4">
            Reservas
          </h1>
        </div>
      </div>

      {/* Conteúdo principal */}
      <main className="max-w-2xl mx-auto px-4 py-16">
        <h2 className="text-3xl md:text-4xl font-bold font-serif text-center mb-10">
          Preencha o Formulário
        </h2>

        <p className="mt-2 text-sm md:text-base text-gray-600 font-sans text-center leading-relaxed pb-3">
          Processamos os pedidos de reserva dentro de poucas horas – sua reserva é ativada assim que você receber nossa confirmação por e-mail.
        </p>

        <ReservationForm />

        <p className="mt-2 text-sm md:text-base text-gray-600 font-sans text-center leading-relaxed pt-10 italic">
          Arrivederci! Até breve!
        </p>

      </main>

      <Footer />
    </>
  );
}

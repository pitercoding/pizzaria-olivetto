import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative w-full h-[80vh] md:h-[90vh] flex items-center justify-center text-center text-white pt-16">
      {/* Background image */}
      <Image
        src="/hero.jpg"
        alt="Banner do restaurante"
        fill
        className="object-cover object-center"
        preload
      />

      {/* Dark overlay for text contrast */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Hero content */}
      <div className="relative z-10 w-full max-w-3xl px-4">
        {/* Title */}
        <h1 className="text-5xl min-[400px]:text-6xl font-serif font-bold mb-4">
          PIZZARIA OLIVETTO
        </h1>

        {/* Subtitle */}
        <p className="text-2xl sm:text-3xl lg:text-4xl mb-6 font-sans font-medium">
          Um pedaço da Itália no centro do Rio de Janeiro
        </p>

        {/* Transparent button linking to /reservations */}
        <Link
          href="/reservations"
          className="bg-transparent border border-white text-white py-3 px-6 rounded-xl font-bold hover:scale-105 transition-transform duration-300 font-sans inline-block"
        >
          Reserve uma mesa
        </Link>

        {/* Explanatory paragraph */}
        <p className="mt-4 text-sm md:text-base text-white/90 font-sans">
          Processamos os pedidos de reserva o mais rápido possível – sua reserva é ativada assim que você receber nossa confirmação.
        </p>
      </div>
    </section>
  );
}

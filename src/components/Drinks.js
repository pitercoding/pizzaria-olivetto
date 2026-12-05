import Image from "next/image";

export default function Drinks() {
  return (
    <section className="relative h-screen flex flex-col justify-center items-center text-white">
      {/* Background image */}
      <Image
        src="/drinks-bg.jpg"
        alt="Fundo da seção de bebidas"
        fill
        className="object-cover object-center -z-10"
      />

      {/* Overlay for contrast */}
      <div className="absolute inset-0 bg-black/40 -z-10"></div>

      {/* Content */}
      {/* Title */}
      <h2 className="text-7xl sm:text-[90px] font-serif font-bold mb-6 text-center px-4">Bebidas</h2>

      {/* Button/link to the PDF */}
      <a 
      href="/bebidas.pdf"
      target="_blank"
      rel="noopener noreferrer"
      className="bg-transparent border border-white text-white py-3 px-6 rounded-xl font-bold hover:scale-105 transition-transform duration-300 font-sans">
        Descubra agora
      </a>
    </section>
  );
}

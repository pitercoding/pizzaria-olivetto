import Image from "next/image";

export default function Menu() {
  return (
    <section className="relative w-full h-screen flex flex-col justify-center items-center text-white">
      {/* Optimized background image */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/menu-bg.jpg"
          alt="Fundo do Menu"
          fill
          className="object-cover object-center"
        />
      </div>

      {/* Overlay for contrast */}
      <div className="absolute inset-0 bg-black/40 -z-10"></div>

      {/* Content */}
      {/* Title */}
      <h2 className="text-7xl sm:text-[90px] font-serif font-bold mb-6 z-10 relative text-center px-4">
        Menu
      </h2>

      {/* Button/link to the PDF */}
      <a
        href="/menu.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-transparent border border-white text-white py-3 px-6 rounded-xl font-bold hover:scale-105 transition-transform duration-300 z-10 relative font-sans"
      >
        Acesse agora
      </a>
    </section>
  );
}

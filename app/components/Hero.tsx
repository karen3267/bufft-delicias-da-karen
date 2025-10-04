import Image from 'next/image';

export default function Hero() {
  return (
    <section 
      className="relative flex flex-col items-center justify-center h-[70vh] text-center"
      style={{
  backgroundImage: "url('https://images.unsplash.com/photo-1504674900247-1a781a5c8d51?auto=format&fit=crop&w=800&q=80')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <div className="absolute inset-0 " />
  <h1 className="text-5xl md:text-7xl font-extrabold text-pink-700 drop-shadow-lg mb-4">Buffet Delicias da Karen</h1>
      <p className="text-xl md:text-2xl text-pink-900 font-medium mb-6">Uma experiencia incrível em termo de sabor de comida caseira</p>
  <a href="https://wa.me/5591982174171?text=ol%C3%A1!%0Acomo%20posso%20ajudar%3F" target="_blank" rel="noopener" className="px-8 py-3 bg-pink-600 text-white rounded-full shadow-lg hover:bg-pink-700 transition">Peça pelo WhatsApp</a>
    </section>
  );
}

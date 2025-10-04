const produtos = [
  {
  nome: 'Cardápio do Buffet',
    descricao: 'Morango fresco envolto em chocolate nobre e confeitos especiais.',
    imagem: '/morango.webp',
  },
  {
  nome: 'Personal Chef',
    descricao: 'Clássico brasileiro feito com chocolate belga e finalizado com granulado premium.',
    imagem: '/brigadeiro.jpg',
  },
  {
  nome: 'Cardápio Simples',
    descricao: 'Doce de coco cremoso, coberto com açúcar cristal e um toque de carinho.',
    imagem: '/beijinho.jpg',
  },
  {
    nome: 'Brownie de Chocolate',
    descricao: 'Brownie macio e intenso, feito com cacau puro e pedaços de chocolate.',
    imagem: '/brownie.png',
  },
  {
  nome: 'Cardápio do Buffet',
    descricao: 'Morango fresco envolto em chocolate nobre e confeitos especiais.',
    imagem: '/morango.webp',
  },
  {
  nome: 'Personal Chef',
    descricao: 'Clássico brasileiro feito com chocolate belga e finalizado com granulado premium.',
    imagem: '/brigadeiro.jpg',
  },
  {
  nome: 'Cardápio Simples',
    descricao: 'Doce de coco cremoso, coberto com açúcar cristal e um toque de carinho.',
    imagem: '/beijinho.jpg',
  },
  {
    nome: 'Brownie de Chocolate',
    descricao: 'Brownie macio e intenso, feito com cacau puro e pedaços de chocolate.',
    imagem: '/brownie.png',
  },
];

export default function Produtos() {
  return (
    <section className="py-16 px-4 bg-pink-50">
      <h2 className="text-3xl md:text-4xl font-bold text-pink-700 mb-10 text-center">Nossos Produtos</h2>
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 max-w-6xl mx-auto">
        {produtos.map((produto, idx) => (
          <div key={idx} className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center">
            <img src={produto.imagem} alt={produto.nome} className="w-32 h-32 object-cover rounded-full mb-4 border-4 border-pink-200" />
            <h3 className="text-xl font-semibold text-pink-700 mb-2">{produto.nome}</h3>
            <p className="text-gray-600 mb-4 text-center">{produto.descricao}</p>
            <a href="https://wa.me/5591982174171?text=ol%C3%A1!%0Acomo%20posso%20ajudar%3F" target="_blank" rel="noopener" className="px-6 py-2 bg-pink-600 text-white rounded-full hover:bg-pink-700 transition">Pedir pelo WhatsApp</a>
          </div>
        ))}
      </div>
    </section>
  );
}

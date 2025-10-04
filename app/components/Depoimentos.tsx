import React from 'react';

const depoimentos = [
  {
    nome: 'Maria Silva',
    descricao: 'Os doces são maravilhosos! Atendimento excelente e entrega rápida. Recomendo a todos!'
  },
  {
    nome: 'João Souza',
  descricao: 'Fiquei impressionado com a qualidade dos produtos. O cardápio do buffet é sensacional!'
  },
  {
    nome: 'Ana Paula',
    descricao: 'Comprei para uma festa e todos adoraram. Com certeza comprarei novamente!'
  }
];

export default function Depoimentos() {
  return (
    <section className="w-full py-12 bg-pink-50 flex flex-col items-center">
      <h2 className="text-2xl font-bold mb-8 text-pink-700">Depoimentos</h2>
      <div className="flex flex-col md:flex-row gap-8 justify-center">
        {depoimentos.map((dep, idx) => (
          <div key={idx} className="bg-white rounded-lg shadow-md p-6 max-w-xs flex flex-col items-center">
            <span className="text-lg font-semibold text-pink-600 mb-2">{dep.nome}</span>
            <p className="text-gray-700 text-center">{dep.descricao}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

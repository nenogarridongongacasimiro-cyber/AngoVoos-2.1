
import React from "react";

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white text-gray-900 flex flex-col">
      <header className="bg-white shadow-md py-4 px-6">
        <h1 className="text-xl font-bold">AngoVOOS ✈️</h1>
        <p className="text-sm text-gray-600">Compare os melhores preços de voos em Angola</p>
      </header>

      <main className="flex-grow px-6 py-8">
        <h2 className="text-lg font-semibold mb-4">Resultados simulados</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { destino: "Lisboa", preco: "250 000 AOA", cia: "TAAG" },
            { destino: "Joanesburgo", preco: "150 000 AOA", cia: "South African Airways" },
            { destino: "Dubai", preco: "450 000 AOA", cia: "Emirates" },
          ].map((v, i) => (
            <div key={i} className="border rounded-2xl shadow-sm p-4 bg-white flex flex-col">
              <img
                src={`https://source.unsplash.com/400x200/?${v.destino}`}
                alt={v.destino}
                className="rounded-xl mb-3 object-cover h-40"
              />
              <h3 className="text-lg font-semibold">{v.destino}</h3>
              <p className="text-sm text-gray-600">Companhia: {v.cia}</p>
              <p className="text-xl font-bold mt-2">{v.preco}</p>
              <a
                href="https://www.kiwi.com"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-block text-center px-4 py-2 rounded-xl bg-black text-white hover:bg-gray-900"
              >
                Comprar
              </a>
            </div>
          ))}
        </div>
      </main>

      <footer className="bg-gray-100 py-4 text-center text-sm text-gray-600">
        Feito por{" "}
        <a
          href="https://instagram.com/seuusuario"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 hover:underline"
        >
          Neno Casimiro 🚀
        </a>
      </footer>
    </div>
  );
}

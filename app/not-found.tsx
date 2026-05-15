import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-16 text-center">
      <div className="text-6xl mb-6">🔍</div>
      <h1 className="text-3xl font-bold text-gray-900 mb-3">
        Página não encontrada
      </h1>
      <p className="text-gray-500 mb-8">
        A página que você está procurando não existe ou foi removida.
      </p>
      <Link
        href="/"
        className="inline-flex items-center px-6 py-3 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors shadow-sm"
      >
        ← Voltar ao Início
      </Link>
    </div>
  );
}

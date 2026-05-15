import Link from "next/link";

export default function Home() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-16">
        <div className="text-6xl mb-6">🐾</div>
        <h1 className="text-4xl font-bold text-gray-900 mb-3">
          Spring PetClinic
        </h1>
        <p className="text-lg text-gray-500 mb-1">
          Sistema de Gerenciamento de Clínica Veterinária
        </p>
        <p className="text-sm text-gray-400">
          Modernizado com Next.js, TypeScript e REST API
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-3xl mx-auto">
        <Link
          href="/owners"
          className="group bg-white rounded-2xl border border-gray-200 shadow-sm p-8 text-center hover:shadow-md hover:border-indigo-200 transition-all"
        >
          <div className="w-14 h-14 rounded-xl bg-indigo-50 flex items-center justify-center mx-auto mb-4 group-hover:bg-indigo-100 transition-colors">
            <span className="text-2xl">👥</span>
          </div>
          <h2 className="text-lg font-semibold text-gray-900 mb-1">
            Proprietários
          </h2>
          <p className="text-sm text-gray-500">
            Gerenciar proprietários e seus pets
          </p>
        </Link>

        <Link
          href="/vets"
          className="group bg-white rounded-2xl border border-gray-200 shadow-sm p-8 text-center hover:shadow-md hover:border-purple-200 transition-all"
        >
          <div className="w-14 h-14 rounded-xl bg-purple-50 flex items-center justify-center mx-auto mb-4 group-hover:bg-purple-100 transition-colors">
            <span className="text-2xl">🩺</span>
          </div>
          <h2 className="text-lg font-semibold text-gray-900 mb-1">
            Veterinários
          </h2>
          <p className="text-sm text-gray-500">
            Ver lista de veterinários e especialidades
          </p>
        </Link>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8 text-center opacity-60">
          <div className="w-14 h-14 rounded-xl bg-gray-50 flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">📊</span>
          </div>
          <h2 className="text-lg font-semibold text-gray-900 mb-1">
            Dashboard
          </h2>
          <p className="text-sm text-gray-500">Em breve...</p>
        </div>
      </div>

      <div className="mt-12 text-center">
        <p className="text-sm text-gray-400">
          API REST:{" "}
          <a
            href="http://localhost:8080/swagger-ui/index.html"
            target="_blank"
            rel="noopener noreferrer"
            className="text-indigo-500 hover:text-indigo-700 underline"
          >
            Swagger UI
          </a>
        </p>
      </div>
    </div>
  );
}

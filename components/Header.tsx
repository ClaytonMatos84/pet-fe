import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 group">
            <span className="text-2xl">🐾</span>
            <span className="text-xl font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">
              PetClinic
            </span>
          </Link>
          <nav className="flex items-center gap-1">
            <Link
              href="/owners"
              className="px-4 py-2 text-sm font-medium text-gray-700 rounded-lg hover:bg-indigo-50 hover:text-indigo-700 transition-colors"
            >
              Proprietários
            </Link>
            <Link
              href="/vets"
              className="px-4 py-2 text-sm font-medium text-gray-700 rounded-lg hover:bg-indigo-50 hover:text-indigo-700 transition-colors"
            >
              Veterinários
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}

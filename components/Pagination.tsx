import Link from "next/link";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  basePath: string;
  queryParams?: string;
}

export default function Pagination({
  currentPage,
  totalPages,
  basePath,
  queryParams = "",
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i);
  const qp = queryParams ? `&${queryParams}` : "";

  return (
    <div className="flex items-center justify-center gap-1 mt-6">
      <Link
        href={`${basePath}?page=${currentPage - 1}${qp}`}
        className={`px-3 py-2 text-sm rounded-lg transition-colors ${
          currentPage === 0
            ? "pointer-events-none text-gray-300"
            : "text-gray-700 hover:bg-indigo-50 hover:text-indigo-700"
        }`}
        aria-disabled={currentPage === 0}
      >
        ← Anterior
      </Link>
      {pages.map((page) => (
        <Link
          key={page}
          href={`${basePath}?page=${page}${qp}`}
          className={`px-3 py-2 text-sm rounded-lg transition-colors ${
            page === currentPage
              ? "bg-indigo-600 text-white font-medium"
              : "text-gray-700 hover:bg-indigo-50 hover:text-indigo-700"
          }`}
        >
          {page + 1}
        </Link>
      ))}
      <Link
        href={`${basePath}?page=${currentPage + 1}${qp}`}
        className={`px-3 py-2 text-sm rounded-lg transition-colors ${
          currentPage >= totalPages - 1
            ? "pointer-events-none text-gray-300"
            : "text-gray-700 hover:bg-indigo-50 hover:text-indigo-700"
        }`}
        aria-disabled={currentPage >= totalPages - 1}
      >
        Próximo →
      </Link>
    </div>
  );
}

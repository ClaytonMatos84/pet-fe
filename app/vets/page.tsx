import { api } from "@/lib/api";
import { Vet, PaginatedResponse } from "@/lib/types";
import Pagination from "@/components/Pagination";

interface PageProps {
  searchParams: Promise<{ page?: string }>;
}

export default async function VetsPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const page = parseInt(params.page || "0");

  let data: PaginatedResponse<Vet>;
  let error: string | null = null;

  try {
    data = await api<PaginatedResponse<Vet>>(
      `/api/vets?page=${page}&size=10`
    );
  } catch (e) {
    error = e instanceof Error ? e.message : "Erro ao carregar veterinários.";
    data = {
      content: [],
      totalPages: 0,
      totalElements: 0,
      number: 0,
      size: 10,
      first: true,
      last: true,
    };
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Veterinários</h1>
        <p className="text-sm text-gray-500 mt-1">
          {data.totalElements} veterinário{data.totalElements !== 1 ? "s" : ""}{" "}
          cadastrado{data.totalElements !== 1 ? "s" : ""}
        </p>
      </div>

      {error ? (
        <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center">
          <p className="text-red-800 font-medium">⚠️ {error}</p>
        </div>
      ) : data.content.length === 0 ? (
        <div className="rounded-xl border border-gray-200 bg-white p-12 text-center">
          <p className="text-gray-500">Nenhum veterinário encontrado.</p>
        </div>
      ) : (
        <>
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="px-6 py-3.5 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Nome
                  </th>
                  <th className="px-6 py-3.5 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Especialidades
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {data.content.map((vet) => (
                  <tr
                    key={vet.id}
                    className="hover:bg-indigo-50/50 transition-colors"
                  >
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">
                      {vet.firstName} {vet.lastName}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-wrap gap-1.5">
                        {vet.specialties.length > 0 ? (
                          vet.specialties.map((spec) => (
                            <span
                              key={spec}
                              className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-700"
                            >
                              {spec}
                            </span>
                          ))
                        ) : (
                          <span className="text-sm text-gray-400 italic">
                            Nenhuma
                          </span>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <Pagination
            currentPage={data.number}
            totalPages={data.totalPages}
            basePath="/vets"
          />
        </>
      )}
    </div>
  );
}

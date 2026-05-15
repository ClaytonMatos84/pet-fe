import Link from "next/link";
import { api } from "@/lib/api";
import { Owner, PaginatedResponse } from "@/lib/types";
import Pagination from "@/components/Pagination";
import SearchOwners from "./SearchOwners";

function formatPhoneForDisplay(value: string) {
  const digits = value.replace(/\D/g, "");

  if (digits.length === 11) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
  }
  if (digits.length === 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }

  return value;
}

interface PageProps {
  searchParams: Promise<{ page?: string; name?: string }>;
}

export default async function OwnersPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const page = parseInt(params.page || "0");
  const name = params.name || "";
  const queryString = name
    ? `?page=${page}&size=8&name=${encodeURIComponent(name)}`
    : `?page=${page}&size=8`;

  let data: PaginatedResponse<Owner>;
  let error: string | null = null;

  try {
    data = await api<PaginatedResponse<Owner>>(`/api/owners${queryString}`);
  } catch (e) {
    error = e instanceof Error ? e.message : "Erro ao carregar proprietários.";
    data = {
      content: [],
      totalPages: 0,
      totalElements: 0,
      number: 0,
      size: 8,
      first: true,
      last: true,
    };
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Proprietários</h1>
          <p className="text-sm text-gray-500 mt-1">
            {data.totalElements} proprietário{data.totalElements !== 1 ? "s" : ""}{" "}
            encontrado{data.totalElements !== 1 ? "s" : ""}
          </p>
        </div>
        <Link
          href="/owners/new"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors shadow-sm"
        >
          + Adicionar Proprietário
        </Link>
      </div>

      <SearchOwners initialName={name} />

      {error ? (
        <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center">
          <p className="text-red-800 font-medium">⚠️ {error}</p>
        </div>
      ) : data.content.length === 0 ? (
        <div className="rounded-xl border border-gray-200 bg-white p-12 text-center">
          <div className="text-4xl mb-3">🔍</div>
          <p className="text-gray-500">Nenhum proprietário encontrado.</p>
        </div>
      ) : (
        <>
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-200">
                    <th className="px-6 py-3.5 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Nome
                    </th>
                    <th className="px-6 py-3.5 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Endereço
                    </th>
                    <th className="px-6 py-3.5 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Cidade
                    </th>
                    <th className="px-6 py-3.5 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Telefone
                    </th>
                    <th className="px-6 py-3.5 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      E-mail
                    </th>
                    <th className="px-6 py-3.5 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Pets
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {data.content.map((owner) => (
                    <tr
                      key={owner.id}
                      className="hover:bg-indigo-50/50 transition-colors"
                    >
                      <td className="px-6 py-4">
                        <Link
                          href={`/owners/${owner.id}`}
                          className="text-sm font-medium text-indigo-600 hover:text-indigo-800 hover:underline"
                        >
                          {owner.firstName} {owner.lastName}
                        </Link>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {owner.address}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {owner.city}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {formatPhoneForDisplay(owner.telephone)}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {owner.email}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-wrap gap-1">
                          {owner.pets.map((pet) => (
                            <span
                              key={pet.id}
                              className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-700"
                            >
                              {pet.name}
                            </span>
                          ))}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <Pagination
            currentPage={data.number}
            totalPages={data.totalPages}
            basePath="/owners"
            queryParams={name ? `name=${encodeURIComponent(name)}` : ""}
          />
        </>
      )}
    </div>
  );
}

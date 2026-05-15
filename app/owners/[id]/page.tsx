import Link from "next/link";
import { api } from "@/lib/api";
import { Owner } from "@/lib/types";
import { notFound } from "next/navigation";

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
  params: Promise<{ id: string }>;
}

export default async function OwnerDetailPage({ params }: PageProps) {
  const { id } = await params;
  let owner: Owner;

  try {
    owner = await api<Owner>(`/api/owners/${id}`);
  } catch {
    notFound();
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {owner.firstName} {owner.lastName}
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Detalhes do proprietário
          </p>
        </div>
        <div className="flex gap-3">
          <Link
            href={`/owners/${owner.id}/edit`}
            className="px-5 py-2.5 text-sm font-medium text-indigo-700 bg-indigo-50 border border-indigo-200 rounded-lg hover:bg-indigo-100 transition-colors"
          >
            ✏️ Editar
          </Link>
          <Link
            href={`/owners/${owner.id}/pets/new`}
            className="px-5 py-2.5 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors shadow-sm"
          >
            + Adicionar Pet
          </Link>
        </div>
      </div>

      {/* Owner Info Card */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 mb-8">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Informações
        </h2>
        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
          <div>
            <dt className="text-xs font-medium text-gray-500 uppercase tracking-wider">
              Nome
            </dt>
            <dd className="mt-1 text-sm text-gray-900">
              {owner.firstName} {owner.lastName}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-gray-500 uppercase tracking-wider">
              E-mail
            </dt>
            <dd className="mt-1 text-sm text-gray-900">{owner.email}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-gray-500 uppercase tracking-wider">
              Endereço
            </dt>
            <dd className="mt-1 text-sm text-gray-900">{owner.address}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-gray-500 uppercase tracking-wider">
              Cidade
            </dt>
            <dd className="mt-1 text-sm text-gray-900">{owner.city}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-gray-500 uppercase tracking-wider">
              Telefone
            </dt>
            <dd className="mt-1 text-sm text-gray-900">
              {formatPhoneForDisplay(owner.telephone)}
            </dd>
          </div>
        </dl>
      </div>

      {/* Pets */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Pets ({owner.pets.length})
        </h2>

        {owner.pets.length === 0 ? (
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-8 text-center">
            <div className="text-3xl mb-2">🐾</div>
            <p className="text-gray-500 text-sm">
              Nenhum pet cadastrado ainda.
            </p>
          </div>
        ) : (
          <div className="grid gap-4">
            {owner.pets.map((pet) => (
              <div
                key={pet.id}
                className="bg-white rounded-xl border border-gray-200 shadow-sm p-5"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
                  <div>
                    <h3 className="font-semibold text-gray-900">{pet.name}</h3>
                    <p className="text-sm text-gray-500">
                      {pet.type} &middot; Nascimento:{" "}
                      {new Date(pet.birthDate + "T00:00:00").toLocaleDateString(
                        "pt-BR"
                      )}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Link
                      href={`/owners/${owner.id}/pets/${pet.id}/edit`}
                      className="px-3 py-1.5 text-xs font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                    >
                      Editar Pet
                    </Link>
                    <Link
                      href={`/owners/${owner.id}/pets/${pet.id}/visits/new`}
                      className="px-3 py-1.5 text-xs font-medium text-indigo-700 bg-indigo-50 rounded-lg hover:bg-indigo-100 transition-colors"
                    >
                      + Visita
                    </Link>
                  </div>
                </div>

                {pet.visits.length > 0 && (
                  <div className="border-t border-gray-100 pt-3">
                    <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                      Visitas
                    </h4>
                    <div className="space-y-2">
                      {pet.visits.map((visit) => (
                        <div
                          key={visit.id}
                          className="flex items-start gap-3 text-sm"
                        >
                          <span className="text-gray-400 font-mono text-xs min-w-[80px]">
                            {new Date(
                              visit.date + "T00:00:00"
                            ).toLocaleDateString("pt-BR")}
                          </span>
                          <span className="text-gray-700">
                            {visit.description}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

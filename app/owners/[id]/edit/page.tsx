import { api } from "@/lib/api";
import { Owner } from "@/lib/types";
import OwnerForm from "@/components/OwnerForm";
import Breadcrumb from "@/components/Breadcrumb";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function EditOwnerPage({ params }: PageProps) {
  const { id } = await params;
  let owner: Owner;

  try {
    owner = await api<Owner>(`/api/owners/${id}`);
  } catch {
    notFound();
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumb
        items={[
          { label: "Proprietários", href: "/owners" },
          { label: `${owner.firstName} ${owner.lastName}`, href: `/owners/${owner.id}` },
          { label: "Editar Proprietário" },
        ]}
      />
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">
          Editar Proprietário
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Atualize os dados de {owner.firstName} {owner.lastName}.
        </p>
      </div>
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
        <OwnerForm owner={owner} />
      </div>
    </div>
  );
}

import { api } from "@/lib/api";
import { PetType } from "@/lib/types";
import PetForm from "@/components/PetForm";
import Breadcrumb from "@/components/Breadcrumb";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function NewPetPage({ params }: PageProps) {
  const { id } = await params;
  const petTypes = await api<PetType[]>("/api/pettypes");

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumb
        items={[
          { label: "Proprietários", href: "/owners" },
          { label: "Detalhes", href: `/owners/${id}` },
          { label: "Novo Pet" },
        ]}
      />
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Novo Pet</h1>
        <p className="text-sm text-gray-500 mt-1">
          Adicione um novo pet ao proprietário.
        </p>
      </div>
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
        <PetForm ownerId={id} petTypes={petTypes} />
      </div>
    </div>
  );
}

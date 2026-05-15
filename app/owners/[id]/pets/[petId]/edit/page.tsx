import { api } from "@/lib/api";
import { Owner, PetType } from "@/lib/types";
import PetForm from "@/components/PetForm";
import Breadcrumb from "@/components/Breadcrumb";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{ id: string; petId: string }>;
}

export default async function EditPetPage({ params }: PageProps) {
  const { id, petId } = await params;

  let owner: Owner;
  try {
    owner = await api<Owner>(`/api/owners/${id}`);
  } catch {
    notFound();
  }

  const pet = owner.pets.find((p) => p.id === parseInt(petId));
  if (!pet) notFound();

  const petTypes = await api<PetType[]>("/api/pettypes");

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumb
        items={[
          { label: "Proprietários", href: "/owners" },
          { label: "Detalhes", href: `/owners/${id}` },
          { label: "Editar Pet" },
        ]}
      />
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Editar Pet</h1>
        <p className="text-sm text-gray-500 mt-1">
          Atualize os dados de {pet.name}.
        </p>
      </div>
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
        <PetForm ownerId={id} pet={pet} petTypes={petTypes} />
      </div>
    </div>
  );
}

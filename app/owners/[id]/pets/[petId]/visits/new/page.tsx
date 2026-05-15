import VisitForm from "@/components/VisitForm";
import Breadcrumb from "@/components/Breadcrumb";

interface PageProps {
  params: Promise<{ id: string; petId: string }>;
}

export default async function NewVisitPage({ params }: PageProps) {
  const { id, petId } = await params;

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumb
        items={[
          { label: "Proprietários", href: "/owners" },
          { label: "Detalhes", href: `/owners/${id}` },
          { label: "Nova Visita" },
        ]}
      />
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Nova Visita</h1>
        <p className="text-sm text-gray-500 mt-1">
          Registre uma nova visita para o pet.
        </p>
      </div>
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
        <VisitForm ownerId={id} petId={petId} />
      </div>
    </div>
  );
}

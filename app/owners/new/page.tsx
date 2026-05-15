import OwnerForm from "@/components/OwnerForm";
import Breadcrumb from "@/components/Breadcrumb";

export default function NewOwnerPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumb
        items={[
          { label: "Proprietários", href: "/owners" },
          { label: "Novo Proprietário" },
        ]}
      />
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">
          Novo Proprietário
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Preencha os dados para cadastrar um novo proprietário.
        </p>
      </div>
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
        <OwnerForm />
      </div>
    </div>
  );
}

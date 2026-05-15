"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { api, ApiError } from "@/lib/api";
import { Pet, PetType } from "@/lib/types";

interface PetFormProps {
  ownerId: string;
  pet?: Pet;
  petTypes: PetType[];
}

function getInitialTypeId(pet: Pet | undefined, petTypes: PetType[]): string {
  if (!pet) return "";
  const match = petTypes.find((t) => t.name === pet.type);
  return match ? String(match.id) : "";
}

export default function PetForm({ ownerId, pet, petTypes }: PetFormProps) {
  const router = useRouter();
  const isEdit = !!pet;

  const [form, setForm] = useState({
    name: pet?.name || "",
    birthDate: pet?.birthDate || "",
    typeId: getInitialTypeId(pet, petTypes),
  });

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const today = new Date().toISOString().split("T")[0];

  function validate(): boolean {
    const errors: Record<string, string> = {};
    if (!form.name.trim()) errors.name = "Nome é obrigatório.";
    if (!form.birthDate) {
      errors.birthDate = "Data de nascimento é obrigatória.";
    } else if (form.birthDate > today) {
      errors.birthDate = "Data de nascimento não pode ser futura.";
    }
    if (!form.typeId) errors.typeId = "Tipo é obrigatório.";
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setError("");

    const payload = {
      name: form.name,
      birthDate: form.birthDate,
      typeId: parseInt(form.typeId),
    };

    try {
      if (isEdit) {
        await api(`/api/owners/${ownerId}/pets/${pet.id}`, {
          method: "PUT",
          body: JSON.stringify(payload),
        });
      } else {
        await api(`/api/owners/${ownerId}/pets`, {
          method: "POST",
          body: JSON.stringify(payload),
        });
      }
      router.push(`/owners/${ownerId}`);
    } catch (err) {
      if (err instanceof ApiError && err.fieldErrors) {
        setFieldErrors(err.fieldErrors);
      } else {
        setError(err instanceof Error ? err.message : "Erro ao salvar.");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          Nome <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          placeholder="Ex: Rex"
          className={`w-full px-4 py-2.5 text-sm border rounded-lg outline-none transition-shadow ${
            fieldErrors.name
              ? "border-red-300 focus:ring-2 focus:ring-red-500"
              : "border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          }`}
        />
        {fieldErrors.name && (
          <p className="mt-1 text-xs text-red-600">{fieldErrors.name}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          Data de Nascimento <span className="text-red-500">*</span>
        </label>
        <input
          type="date"
          value={form.birthDate}
          max={today}
          onChange={(e) => setForm({ ...form, birthDate: e.target.value })}
          className={`w-full px-4 py-2.5 text-sm border rounded-lg outline-none transition-shadow ${
            fieldErrors.birthDate
              ? "border-red-300 focus:ring-2 focus:ring-red-500"
              : "border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          }`}
        />
        {fieldErrors.birthDate && (
          <p className="mt-1 text-xs text-red-600">{fieldErrors.birthDate}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          Tipo <span className="text-red-500">*</span>
        </label>
        <select
          value={form.typeId}
          onChange={(e) => setForm({ ...form, typeId: e.target.value })}
          className={`w-full px-4 py-2.5 text-sm border rounded-lg outline-none transition-shadow bg-white ${
            fieldErrors.typeId
              ? "border-red-300 focus:ring-2 focus:ring-red-500"
              : "border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          }`}
        >
          <option value="">Selecione o tipo...</option>
          {petTypes.map((t) => (
            <option key={t.id} value={t.id}>
              {t.name}
            </option>
          ))}
        </select>
        {fieldErrors.typeId && (
          <p className="mt-1 text-xs text-red-600">{fieldErrors.typeId}</p>
        )}
      </div>

      <div className="flex items-center gap-3 pt-2">
        <button
          type="submit"
          disabled={loading}
          className="px-6 py-2.5 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 disabled:opacity-50 transition-colors shadow-sm"
        >
          {loading ? "Salvando..." : isEdit ? "Atualizar" : "Cadastrar"}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="px-6 py-2.5 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
        >
          Cancelar
        </button>
      </div>
    </form>
  );
}

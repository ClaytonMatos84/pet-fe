"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { api, ApiError } from "@/lib/api";

interface VisitFormProps {
  ownerId: string;
  petId: string;
}

function getTomorrowDate() {
  return new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split("T")[0];
}

function getTodayDate() {
  return new Date().toISOString().split("T")[0];
}

export default function VisitForm({ ownerId, petId }: VisitFormProps) {
  const router = useRouter();
  const [minimumVisitDate] = useState(() => getTomorrowDate());

  const [form, setForm] = useState({
    date: minimumVisitDate,
    description: "",
  });

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function validate(): boolean {
    const errors: Record<string, string> = {};
    if (!form.date) errors.date = "Data é obrigatória.";
    if (form.date && form.date <= getTodayDate()) {
      errors.date = "Data da visita deve ser futura.";
    }
    if (!form.description.trim())
      errors.description = "Descrição é obrigatória.";
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setError("");

    try {
      await api(`/api/owners/${ownerId}/pets/${petId}/visits`, {
        method: "POST",
        body: JSON.stringify(form),
      });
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
          Data <span className="text-red-500">*</span>
        </label>
        <input
          type="date"
          value={form.date}
          min={minimumVisitDate}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
          className={`w-full px-4 py-2.5 text-sm border rounded-lg outline-none transition-shadow ${
            fieldErrors.date
              ? "border-red-300 focus:ring-2 focus:ring-red-500"
              : "border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          }`}
        />
        {fieldErrors.date && (
          <p className="mt-1 text-xs text-red-600">{fieldErrors.date}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          Descrição <span className="text-red-500">*</span>
        </label>
        <textarea
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          placeholder="Ex: Vacinação anual"
          rows={3}
          className={`w-full px-4 py-2.5 text-sm border rounded-lg outline-none transition-shadow resize-none ${
            fieldErrors.description
              ? "border-red-300 focus:ring-2 focus:ring-red-500"
              : "border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          }`}
        />
        {fieldErrors.description && (
          <p className="mt-1 text-xs text-red-600">
            {fieldErrors.description}
          </p>
        )}
      </div>

      <div className="flex items-center gap-3 pt-2">
        <button
          type="submit"
          disabled={loading}
          className="px-6 py-2.5 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 disabled:opacity-50 transition-colors shadow-sm"
        >
          {loading ? "Salvando..." : "Registrar Visita"}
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

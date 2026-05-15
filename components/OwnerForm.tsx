"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { api, ApiError } from "@/lib/api";
import { Owner } from "@/lib/types";

interface OwnerFormProps {
  owner?: Owner;
}

function onlyDigits(value: string) {
  return value.replace(/\D/g, "").slice(0, 11);
}

function formatPhone(value: string) {
  const digits = onlyDigits(value);

  if (digits.length <= 2) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export default function OwnerForm({ owner }: OwnerFormProps) {
  const router = useRouter();
  const isEdit = !!owner;

  const [form, setForm] = useState({
    firstName: owner?.firstName || "",
    lastName: owner?.lastName || "",
    address: owner?.address || "",
    city: owner?.city || "",
    telephone: formatPhone(owner?.telephone || ""),
    email: owner?.email || "",
  });

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function validate(): boolean {
    const errors: Record<string, string> = {};
    if (!form.firstName.trim()) errors.firstName = "Nome é obrigatório.";
    if (!form.lastName.trim()) errors.lastName = "Sobrenome é obrigatório.";
    if (!form.address.trim()) errors.address = "Endereço é obrigatório.";
    if (!form.city.trim()) errors.city = "Cidade é obrigatória.";
    if (!form.telephone.trim()) errors.telephone = "Telefone é obrigatório.";
    if (form.telephone.trim()) {
      const telephoneDigits = onlyDigits(form.telephone);
      if (telephoneDigits.length < 10 || telephoneDigits.length > 11) {
        errors.telephone = "Telefone deve conter 10 ou 11 dígitos.";
      }
    }
    if (!form.email.trim()) {
      errors.email = "E-mail é obrigatório.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      errors.email = "Formato de e-mail inválido.";
    }
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setError("");

    const payload = {
      ...form,
      telephone: onlyDigits(form.telephone),
    };

    try {
      if (isEdit) {
        await api<Owner>(`/api/owners/${owner.id}`, {
          method: "PUT",
          body: JSON.stringify(payload),
        });
        router.push(`/owners/${owner.id}`);
      } else {
        const created = await api<Owner>("/api/owners", {
          method: "POST",
          body: JSON.stringify(payload),
        });
        router.push(`/owners/${created.id}`);
      }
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

  function handleChange(field: string, value: string) {
    const nextValue = field === "telephone" ? formatPhone(value) : value;
    setForm((prev) => ({ ...prev, [field]: nextValue }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  }

  const fields = [
    { key: "firstName", label: "Nome", placeholder: "Ex: João" },
    { key: "lastName", label: "Sobrenome", placeholder: "Ex: Silva" },
    { key: "address", label: "Endereço", placeholder: "Ex: Rua das Flores, 123" },
    { key: "city", label: "Cidade", placeholder: "Ex: São Paulo" },
    { key: "telephone", label: "Telefone", placeholder: "Ex: 11999998888" },
    {
      key: "email",
      label: "E-mail",
      placeholder: "Ex: joao@email.com",
      type: "email",
    },
  ];

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {fields.map((f) => (
          <div key={f.key}>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              {f.label} <span className="text-red-500">*</span>
            </label>
            <input
              type={f.type || "text"}
              value={form[f.key as keyof typeof form]}
              onChange={(e) => handleChange(f.key, e.target.value)}
              placeholder={f.placeholder}
              className={`w-full px-4 py-2.5 text-sm border rounded-lg outline-none transition-shadow ${
                fieldErrors[f.key]
                  ? "border-red-300 focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  : "border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              }`}
            />
            {fieldErrors[f.key] && (
              <p className="mt-1 text-xs text-red-600">{fieldErrors[f.key]}</p>
            )}
          </div>
        ))}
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

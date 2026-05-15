"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

interface SearchOwnersProps {
  initialName: string;
}

export default function SearchOwners({ initialName }: SearchOwnersProps) {
  const router = useRouter();
  const [name, setName] = useState(initialName);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const params = name.trim()
      ? `?name=${encodeURIComponent(name.trim())}`
      : "";
    router.push(`/owners${params}`);
  }

  return (
    <form onSubmit={handleSubmit} className="mb-6">
      <div className="flex gap-3">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Buscar por nome..."
          className="flex-1 px-4 py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-shadow bg-white"
        />
        <button
          type="submit"
          className="px-5 py-2.5 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors shadow-sm"
        >
          Buscar
        </button>
        {initialName && (
          <button
            type="button"
            onClick={() => {
              setName("");
              router.push("/owners");
            }}
            className="px-4 py-2.5 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
          >
            Limpar
          </button>
        )}
      </div>
    </form>
  );
}

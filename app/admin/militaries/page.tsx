"use client";

import { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Search } from "lucide-react";

export default function MilitariesPage() {
  const [militaries, setMilitaries] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMilitaries();
  }, [search]);

  const fetchMilitaries = async () => {
    setLoading(true);
    const response = await fetch(`/api/militaries?search=${search}`);
    const data = await response.json();
    setMilitaries(data.militaries || []);
    setLoading(false);
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-primary">Militares Cadastrados</h1>

      <Card>
        <CardHeader>
          <div className="relative">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              size={18}
            />
            <Input
              placeholder="Buscar por nome, CPF..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardHeader>
        <CardContent>
          {loading ? (
            <p className="text-center py-8 text-gray-500">Carregando...</p>
          ) : militaries.length === 0 ? (
            <p className="text-center py-8 text-gray-500">
              Nenhum militar encontrado
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-border">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-semibold">
                      Nome
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold">
                      Posto/Grad
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold">
                      OM/SU
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold">
                      CPF
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold">
                      Veículos
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {militaries.map((military: any) => (
                    <tr key={military.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 text-sm font-medium">
                        {military.name} ({military.warName})
                      </td>
                      <td className="px-4 py-3 text-sm">{military.rank}</td>
                      <td className="px-4 py-3 text-sm">{military.omSu}</td>
                      <td className="px-4 py-3 text-sm font-mono">
                        {military.cpf}
                      </td>
                      <td className="px-4 py-3 text-sm">
                        {military.vehicles?.length || 0}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

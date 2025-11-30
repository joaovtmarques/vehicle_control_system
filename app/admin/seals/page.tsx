"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { getRankAbbreviation } from "@/lib/rank";
import { Download, Search, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";

export default function SealsPage() {
  const [allSeals, setAllSeals] = useState([]);
  const [seals, setSeals] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAllSeals();
  }, []);

  const loadAllSeals = async () => {
    setLoading(true);

    const response = await fetch(`/api/seals`);
    const data = await response.json();

    setAllSeals(data.seals || []);
    setSeals(data.seals || []);
    setLoading(false);
  };

  useEffect(() => {
    const filtered = allSeals.filter((seal: any) => {
      const target =
        `${seal.number} ${seal.user.warName} ${seal.user.rank} ${seal.vehicle.plate}`.toLowerCase();
      return target.includes(search.toLowerCase());
    });

    setSeals(filtered);
  }, [search, allSeals]);

  const handleDelete = async (id: number) => {
    if (!confirm("Deseja realmente excluir este selo?")) return;

    await fetch(`/api/seals/${id}`, { method: "DELETE" });
    loadAllSeals();
  };

  function downloadSeal(id: string) {
    fetch(`/api/seals/${id}/download`)
      .then((res) => res.blob())
      .then((blob) => {
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "selo.docx";
        a.click();
        URL.revokeObjectURL(url);
      });
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-primary">Selos Cadastrados</h1>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="relative flex-1">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                size={18}
              />
              <Input
                placeholder="Buscar por número, militar ou placa..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {loading ? (
            <p className="text-center py-8 text-gray-500">Carregando...</p>
          ) : seals.length === 0 ? (
            <p className="text-center py-8 text-gray-500">
              Nenhum selo encontrado
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-border">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-semibold">
                      Número
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold">
                      Militar
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold">
                      Placa
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold">
                      Status
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold">
                      Data
                    </th>
                    <th className="px-4 py-3 text-center text-sm font-semibold">
                      Ações
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {seals.map((seal: any) => (
                    <tr key={seal.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 text-sm font-mono">
                        {seal.number}
                      </td>
                      <td className="px-4 py-3 text-sm">
                        {getRankAbbreviation(seal.user.rank)}{" "}
                        {seal.user.warName}
                      </td>
                      <td className="px-4 py-3 text-sm font-mono">
                        {seal.vehicle.plate}
                      </td>
                      <td className="px-4 py-3 text-sm">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${
                            seal.status === "approved"
                              ? "bg-green-100 text-green-800"
                              : seal.status === "rejected"
                              ? "bg-red-100 text-red-800"
                              : "bg-yellow-100 text-yellow-800"
                          }`}
                        >
                          {seal.status === "approved"
                            ? "Aprovado"
                            : seal.status === "rejected"
                            ? "Rejeitado"
                            : "Pendente"}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-sm">
                        {new Date(seal.generatedAt).toLocaleDateString("pt-BR")}
                      </td>
                      <td className="px-4 py-3 text-sm">
                        <div className="flex items-center justify-center gap-2">
                          {seal && (
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => downloadSeal(seal.id)}
                            >
                              <Download size={16} />
                            </Button>
                          )}
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => handleDelete(seal.id)}
                          >
                            <Trash2 size={16} />
                          </Button>
                        </div>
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

"use client";

import { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Search } from "lucide-react";
import { getRankAbbreviation } from "@/lib/rank";

export default function VehiclesPage() {
  const [vehicles, setVehicles] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchVehicles();
  }, [search]);

  const fetchVehicles = async () => {
    setLoading(true);
    const response = await fetch(`/api/vehicles?search=${search}`);
    const data = await response.json();
    setVehicles(data.vehicles || []);
    setLoading(false);
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-primary">Veículos Cadastrados</h1>

      <Card>
        <CardHeader>
          <div className="relative">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              size={18}
            />
            <Input
              placeholder="Buscar por placa ou modelo..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardHeader>
        <CardContent>
          {loading ? (
            <p className="text-center py-8 text-gray-500">Carregando...</p>
          ) : vehicles.length === 0 ? (
            <p className="text-center py-8 text-gray-500">
              Nenhum veículo encontrado
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-border">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-semibold">
                      Placa
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold">
                      Modelo
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold">
                      Tipo
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold">
                      Proprietário
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold">
                      CNH Válida até
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {vehicles.map((vehicle: any) => (
                    <tr key={vehicle.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 text-sm font-mono font-bold">
                        {vehicle.plate}
                      </td>
                      <td className="px-4 py-3 text-sm">{vehicle.model}</td>
                      <td className="px-4 py-3 text-sm capitalize">
                        {vehicle.type}
                      </td>
                      <td className="px-4 py-3 text-sm">
                        {getRankAbbreviation(vehicle.user.rank)}{" "}
                        {vehicle.user.warName}
                      </td>
                      <td className="px-4 py-3 text-sm">
                        {new Date(
                          vehicle.licenseExpirationDate
                        ).toLocaleDateString("pt-BR")}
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

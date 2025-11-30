"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function DashboardPage() {
  const [stats, setStats] = useState({
    totalMilitaries: 0,
    totalVehicles: 0,
    totalSeals: 0,
    pendingSeals: 0,
  });

  useEffect(() => {
    async function fetchStats() {
      const [militariesRes, vehiclesRes, sealsRes] = await Promise.all([
        fetch("/api/militaries"),
        fetch("/api/vehicles"),
        fetch("/api/seals"),
      ]);

      const militaries = await militariesRes.json();
      const vehicles = await vehiclesRes.json();
      const seals = await sealsRes.json();

      setStats({
        totalMilitaries: militaries.militaries?.length || 0,
        totalVehicles: vehicles.vehicles?.length || 0,
        totalSeals: seals.seals?.length || 0,
        pendingSeals:
          seals.seals?.filter((s: any) => s.status === "pending").length || 0,
      });
    }

    fetchStats();
  }, []);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-primary">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-gray-600">
              Total de Militares
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-bold text-primary">
              {stats.totalMilitaries}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-gray-600">
              Total de Veículos
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-bold text-primary">
              {stats.totalVehicles}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-gray-600">
              Total de Selos
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-bold text-primary">
              {stats.totalSeals}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-gray-600">
              Selos Pendentes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-bold text-danger">
              {stats.pendingSeals}
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

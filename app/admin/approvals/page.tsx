"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  useEffect,
  useState,
  type AwaitedReactNode,
  type JSXElementConstructor,
  type Key,
  type ReactElement,
  type ReactNode,
  type ReactPortal,
} from "react";

export default function ApprovalsPage() {
  const [pendingSeals, setPendingSeals] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedSeal, setSelectedSeal] = useState<any>(null);
  const [isOpen, setIsOpen] = useState(false);

  const openModal = (seal: any) => {
    setSelectedSeal(seal);
    setIsOpen(true);
  };

  useEffect(() => {
    fetchPendingSeals();
  }, []);

  const fetchPendingSeals = async () => {
    setLoading(true);
    const response = await fetch("/api/seals?status=pending");
    const data = await response.json();
    setPendingSeals(data.seals || []);
    setLoading(false);
  };

  const handleApprove = async (id: number) => {
    await fetch(`/api/seals/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: "approved" }),
    });
    fetchPendingSeals();
    setIsOpen(false);
  };

  const handleReject = async (id: number) => {
    await fetch(`/api/seals/${id}`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
    });
    await fetch(`/api/vehicles/${selectedSeal.vehicle.id}`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
    });
    fetchPendingSeals();
    setIsOpen(false);
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-primary">Aprovar Selos</h1>

      {loading ? (
        <p className="text-center py-8 text-gray-500">Carregando...</p>
      ) : pendingSeals.length === 0 ? (
        <Card>
          <CardContent className="py-12">
            <p className="text-center text-gray-500">
              Nenhum selo pendente de aprovação
            </p>
          </CardContent>
        </Card>
      ) : (
        <>
          {/* LISTA DE SELOS */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {pendingSeals.map((seal) => (
              <Card
                key={seal.id}
                className="cursor-pointer hover:shadow-md transition"
                onClick={() => openModal(seal)}
              >
                <CardHeader>
                  <CardTitle>Selo #{seal.number}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>
                    <b>Militar:</b> {seal.user.rank} {seal.user.warName}
                  </p>
                  <p>
                    <b>Veículo:</b> {seal.vehicle.model}
                  </p>
                  <p>
                    <b>Placa:</b> {seal.vehicle.plate}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* MODAL FORA DO MAP */}
          <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogContent className="max-w-xl">
              {selectedSeal && (
                <>
                  <DialogHeader>
                    <DialogTitle>Selo #{selectedSeal.number}</DialogTitle>
                  </DialogHeader>

                  <div className="space-y-4 text-sm">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="font-semibold">Militar:</p>
                        <p>
                          {selectedSeal.user.rank} {selectedSeal.user.warName}
                        </p>
                      </div>
                      <div>
                        <p className="font-semibold">CPF:</p>
                        <p>{selectedSeal.user.cpf}</p>
                      </div>
                      <div>
                        <p className="font-semibold">Veículo:</p>
                        <p>{selectedSeal.vehicle.model}</p>
                      </div>
                      <div>
                        <p className="font-semibold">Placa:</p>
                        <p>{selectedSeal.vehicle.plate}</p>
                      </div>
                    </div>

                    <div>
                      <p className="font-semibold mb-2">Documentos enviados:</p>
                      <ul className="space-y-1">
                        {selectedSeal.vehicle?.documents?.map(
                          (
                            doc: {
                              path: string | undefined;
                              filename:
                                | string
                                | number
                                | bigint
                                | boolean
                                | ReactElement<
                                    any,
                                    string | JSXElementConstructor<any>
                                  >
                                | Iterable<ReactNode>
                                | ReactPortal
                                | Promise<AwaitedReactNode>
                                | null
                                | undefined;
                            },
                            i: Key | null | undefined
                          ) => (
                            <li key={i}>
                              <a
                                href={`/api/files${doc.path}`}
                                target="_blank"
                                className="text-primary underline"
                              >
                                {doc.filename}
                              </a>
                            </li>
                          )
                        )}
                      </ul>
                    </div>

                    <div className="flex gap-3 pt-4">
                      <Button
                        className="flex-1"
                        onClick={() => handleApprove(selectedSeal.id)}
                      >
                        Aprovar
                      </Button>

                      <Button
                        variant="destructive"
                        className="flex-1"
                        onClick={() => handleReject(selectedSeal.id)}
                      >
                        Rejeitar
                      </Button>
                    </div>
                  </div>
                </>
              )}
            </DialogContent>
          </Dialog>
        </>
      )}
    </div>
  );
}

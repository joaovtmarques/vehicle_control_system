"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useRouter } from "next/navigation";

const ranks = [
  { id: 1, value: "CEL", label: "Coronel" },
  { id: 2, value: "TEN_CEL", label: "Tenente Coronel" },
  { id: 3, value: "MAJ", label: "Major" },
  { id: 4, value: "CAP", label: "Capitão" },
  { id: 5, value: "TEN_1", label: "1° Tenente" },
  { id: 6, value: "TEN_2", label: "2° Tenente" },
  { id: 7, value: "STEN", label: "Sub Tenente" },
  { id: 8, value: "SGT_1", label: "1° Sargento" },
  { id: 9, value: "SGT_2", label: "2° Sargento" },
  { id: 10, value: "SGT_3", label: "3° Sargento" },
  { id: 11, value: "CB", label: "Cabo" },
  { id: 12, value: "SD_EP", label: "Soldado EP" },
  { id: 13, value: "SD_EV", label: "Soldado EV" },
];

const omsu = [
  { id: 1, value: "BIAMV_6", label: "6º BI Amv" },
  { id: 2, value: "CIACOMAMV_12", label: "12º Cia Com Amv" },
  { id: 3, value: "PELPE_12", label: "12º Pel PE Amv" },
  { id: 4, value: "QGBDAAMV", label: "QG Bda Amv" },
  { id: 5, value: "BASEADM", label: "Base Adm" },
  { id: 6, value: "CIACMDO_12", label: "12º Cia Cmdo Bda Amv" },
  { id: 6, value: "CIAPREC_2", label: "2ª Cia Prec" },
];

export default function HomePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    warName: "",
    rank: "",
    omSu: "",
    cpf: "",
    phone: "",
    email: "",
    vehicleModel: "",
    plate: "",
    color: "",
    vehicleType: "carro",
    licenseExpiration: "",
    registrationYear: new Date().getFullYear().toString(),
    documents: null as FileList | null,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formDataToSend = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        if (key !== "documents") {
          formDataToSend.append(key, value as string);
        }
      });

      if (formData.documents) {
        Array.from(formData.documents).forEach((file) => {
          formDataToSend.append("documents", file);
        });
      }

      const response = await fetch("/api/register", {
        method: "POST",
        body: formDataToSend,
      });

      const data = await response.json();

      if (response.ok) {
        alert("Cadastro realizado com sucesso! Aguarde aprovação.");
        router.refresh();
      } else {
        alert(data.error || "Erro ao cadastrar");
      }
    } catch (error) {
      alert("Erro ao enviar formulário");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="w-full bg-primary text-white py-6 px-16 shadow-lg flex items-center justify-between">
        <div className="container mx-auto px-4 flex items-center space-x-5">
          <img src="6biamv.png" alt="6 BI Amv" className="scale-125" />
          <div>
            <h1 className="text-3xl font-bold">
              6º BI Amv - Controle de Veículos
            </h1>
            <p className="text-sm mt-2">Cadastro de Militares e Veículos</p>
          </div>
        </div>

        <Button className="bg-secondary hover:bg-secondary/45">
          <a
            href="/api/files/declaracao.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            Download da declaração
          </a>
        </Button>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <form onSubmit={handleSubmit} className="space-y-8">
          <section className="bg-white p-6 rounded-lg shadow-md border border-border">
            <h2 className="text-2xl font-bold text-primary mb-4">
              Dados do Militar
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="name">Nome Completo *</Label>
                <Input
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                />
              </div>
              <div>
                <Label htmlFor="warName">Nome de Guerra *</Label>
                <Input
                  id="warName"
                  required
                  value={formData.warName}
                  onChange={(e) =>
                    setFormData({ ...formData, warName: e.target.value })
                  }
                />
              </div>
              <div>
                <Label htmlFor="rank">Posto/Graduação *</Label>
                <select
                  id="rank"
                  required
                  className="flex h-9 w-full rounded-md border border-border bg-transparent px-3 py-1 text-sm"
                  value={formData.rank}
                  onChange={(e) =>
                    setFormData({ ...formData, rank: e.target.value })
                  }
                >
                  <option value="">Selecione</option>
                  {ranks.map((r) => (
                    <option key={r.id} value={r.value}>
                      {r.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <Label htmlFor="omSu">OM/SU *</Label>
                <select
                  id="omSu"
                  required
                  className="flex h-9 w-full rounded-md border border-border bg-transparent px-3 py-1 text-sm"
                  value={formData.omSu}
                  onChange={(e) =>
                    setFormData({ ...formData, omSu: e.target.value })
                  }
                >
                  <option value="">Selecione</option>
                  {omsu.map((o) => (
                    <option key={o.id} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <Label htmlFor="cpf">CPF *</Label>
                <Input
                  id="cpf"
                  required
                  placeholder="000.000.000-00"
                  value={formData.cpf}
                  onChange={(e) =>
                    setFormData({ ...formData, cpf: e.target.value })
                  }
                />
              </div>
              <div>
                <Label htmlFor="phone">Telefone</Label>
                <Input
                  id="phone"
                  placeholder="(00) 00000-0000"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                />
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="email">E-mail</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                />
              </div>
            </div>
          </section>

          <section className="bg-white p-6 rounded-lg shadow-md border border-border">
            <h2 className="text-2xl font-bold text-primary mb-4">
              Dados do Veículo
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="vehicleModel">Modelo *</Label>
                <Input
                  id="vehicleModel"
                  required
                  value={formData.vehicleModel}
                  onChange={(e) =>
                    setFormData({ ...formData, vehicleModel: e.target.value })
                  }
                />
              </div>
              <div>
                <Label htmlFor="plate">Placa *</Label>
                <Input
                  id="plate"
                  required
                  placeholder="ABC-1234"
                  value={formData.plate}
                  onChange={(e) =>
                    setFormData({ ...formData, plate: e.target.value })
                  }
                />
              </div>
              <div>
                <Label htmlFor="color">Cor *</Label>
                <Input
                  id="color"
                  required
                  value={formData.color}
                  onChange={(e) =>
                    setFormData({ ...formData, color: e.target.value })
                  }
                />
              </div>
              <div>
                <Label htmlFor="vehicleType">Tipo *</Label>
                <select
                  id="vehicleType"
                  required
                  className="flex h-9 w-full rounded-md border border-border bg-transparent px-3 py-1 text-sm"
                  value={formData.vehicleType}
                  onChange={(e) =>
                    setFormData({ ...formData, vehicleType: e.target.value })
                  }
                >
                  <option value="carro">Carro</option>
                  <option value="moto">Moto</option>
                  <option value="van">Van</option>
                </select>
              </div>
              <div>
                <Label htmlFor="licenseExpiration">Vencimento da CNH *</Label>
                <Input
                  id="licenseExpiration"
                  type="date"
                  required
                  value={formData.licenseExpiration}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      licenseExpiration: e.target.value,
                    })
                  }
                />
              </div>
              <div>
                <Label htmlFor="registrationYear">Ano do Licenciamento *</Label>
                <Input
                  id="registrationYear"
                  type="number"
                  required
                  value={formData.registrationYear}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      registrationYear: e.target.value,
                    })
                  }
                />
              </div>
            </div>
          </section>

          <section className="bg-white p-6 rounded-lg shadow-md border border-border">
            <h2 className="text-2xl font-bold text-primary mb-4">
              Documentos Obrigatórios
            </h2>

            <p className="text-sm text-gray-600 mb-2">
              Envie CNH e Documento do Veículo (podem estar em um único PDF).
            </p>

            <div>
              <Label htmlFor="documents">Arquivos *</Label>
              <Input
                type="file"
                id="documents"
                required
                multiple
                accept="image/*,.pdf"
                className="mt-1 cursor-pointer block w-full rounded-md border border-border bg-transparent px-3 py-4 h-fit hover:bg-primary/15 duration-200"
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    documents: e.target.files,
                  })
                }
              />
            </div>
          </section>

          <div className="flex justify-center">
            <Button
              type="submit"
              size="lg"
              disabled={loading}
              className="px-12"
            >
              {loading ? "Processando..." : "Cadastrar e Gerar Selo"}
            </Button>
          </div>
        </form>
      </main>

      <footer className="bg-footerBg py-6 mt-12">
        <div className="container mx-auto px-4 text-center text-sm text-gray-600">
          <p>© 2026 6º BI Amv - Seção de Informática</p>
          <p>secinfor6biamv@gmail.com</p>
          <span className="text-xs opacity-85">
            Desenvolvido por: João Vitor da Silva Marques -
            https://github.com/joaovtmarques
          </span>
        </div>
      </footer>
    </div>
  );
}

"use client";

import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  LayoutDashboard,
  FileText,
  Users,
  Car,
  CheckCircle,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";

const menuItems = [
  {
    href: "/admin/dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
  },
  {
    href: "/admin/seals",
    label: "Selos Cadastrados",
    icon: FileText,
  },
  {
    href: "/admin/militaries",
    label: "Militares",
    icon: Users,
  },
  {
    href: "/admin/vehicles",
    label: "Veículos",
    icon: Car,
  },
  {
    href: "/admin/approvals",
    label: "Aprovar Selos",
    icon: CheckCircle,
  },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <aside
        className={`fixed top-0 left-0 z-40 w-64 h-screen transition-transform ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0 bg-white border-r border-border shadow-lg`}
      >
        <div className="h-full flex flex-col">
          <div className="p-6 border-b border-border bg-primary">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-white">6º BI Amv</h2>
                <p className="text-xs text-white/80 mt-1">Painel Admin</p>
              </div>
              <button
                onClick={() => setSidebarOpen(false)}
                className="lg:hidden text-white"
              >
                <X size={24} />
              </button>
            </div>
          </div>

          <nav className="flex-1 overflow-y-auto p-4">
            <ul className="space-y-2">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setSidebarOpen(false)}
                      className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                        isActive
                          ? "bg-primary text-white"
                          : "text-gray-700 hover:bg-gray-100"
                      }`}
                    >
                      <Icon size={20} />
                      <span className="font-medium">{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="p-4 border-t border-border">
            <Button
              onClick={handleLogout}
              variant="destructive"
              className="w-full flex items-center gap-2"
            >
              <LogOut size={18} />
              Sair
            </Button>
          </div>
        </div>
      </aside>

      <div className="lg:ml-64">
        <header className="bg-white border-b border-border shadow-sm sticky top-0 z-30">
          <div className="px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden text-gray-700"
            >
              <Menu size={24} />
            </button>

            <div className="flex-1 lg:flex-none">
              <h1 className="text-xl font-bold text-primary">
                Sistema de Gestão de Selos
              </h1>
            </div>

            <div className="hidden lg:flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm font-medium text-gray-700">
                  Administrador
                </p>
                <p className="text-xs text-gray-500">admin@6biamv.mil.br</p>
              </div>
            </div>
          </div>
        </header>

        <main className="p-4 sm:p-6 lg:p-8">{children}</main>

        <footer className="bg-footerBg border-t border-border py-6 mt-12">
          <div className="px-4 sm:px-6 lg:px-8 text-center text-sm text-gray-600">
            <p>© 2025 6º BI Amv - Sistema de Gestão de Selos Militares</p>
            <p className="mt-1 text-xs">Todos os direitos reservados</p>
          </div>
        </footer>
      </div>

      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
        />
      )}
    </div>
  );
}

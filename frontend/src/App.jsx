import { useState } from "react";
import {
  LayoutDashboard,
  UserPlus,
  Menu,
  X,
  Building2
} from "lucide-react";

import Dashboard from "./pages/Dashboard";
import Registration from "./pages/Registration";

function App() {
  const [activePage, setActivePage] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navigation = [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: LayoutDashboard
    },
    {
      id: "registration",
      label: "New Registration",
      icon: UserPlus
    }
  ];

  return (
    <div className="flex min-h-screen bg-slate-50">

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-slate-900 text-white transition-transform lg:static lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-20 items-center justify-between border-b border-white/10 px-6">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-indigo-600 p-2">
              <Building2 size={24} />
            </div>
            <div>
              <h1 className="text-xl font-extrabold">VISITFLOW</h1>
              <p className="text-xs text-slate-400">Visitor Management</p>
            </div>
          </div>

          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden"
          >
            <X size={22} />
          </button>
        </div>

        <div className="p-5">
          <p className="mb-4 px-3 text-xs font-bold uppercase tracking-widest text-slate-500">
            Main Menu
          </p>

          <nav className="space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon;
              const active = activePage === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActivePage(item.id);
                    setSidebarOpen(false);
                  }}
                  className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                    active
                      ? "bg-indigo-600 text-white shadow-lg"
                      : "text-slate-400 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <Icon size={19} />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="absolute bottom-0 w-full border-t border-white/10 p-5">
          <p className="text-xs text-slate-500">
            VISITFLOW Management System
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Visitor Portal
          </p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="min-w-0 flex-1">

        <header className="flex h-20 items-center justify-between border-b border-slate-200 bg-white px-5 sm:px-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
            >
              <Menu size={23} />
            </button>

            <div>
              <h2 className="font-bold text-slate-800">
                {activePage === "dashboard"
                  ? "Dashboard Overview"
                  : "Visitor Registration"}
              </h2>
              <p className="text-xs text-slate-500">
                Welcome to VISITFLOW
              </p>
            </div>
          </div>

          <div className="hidden rounded-xl bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-700 sm:block">
            Admin Panel
          </div>
        </header>

        {activePage === "dashboard" ? (
          <Dashboard />
        ) : (
          <Registration />
        )}

      </main>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <button
          aria-label="Close sidebar"
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

    </div>
  );
}

export default App;
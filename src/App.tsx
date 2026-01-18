import React, { useMemo, useState } from "react";
import Header from "./components/Header/Header";
import RegisterForm from "./components/RegisterForm/RegisterForm";
import StatusPanel from "./components/StatusPanel/StatusPanel";
import GuidesList from "./components/GuideList/GuidesList";
import HistoryModal from "./components/HistoryModal/HistoryModal";
import { Guide, GuideStatus } from "./types/guide";

export default function App() {
  const [view, setView] = useState<"register" | "status" | "list">("register");
  const [guides, setGuides] = useState<Guide[]>([]);

  const [historyOpen, setHistoryOpen] = useState(false);
  const [selectedGuide, setSelectedGuide] = useState<Guide | null>(null);

  const addGuide = (guide: Guide) => {
    setGuides((prev) => {
      const exists = prev.some((g) => g.id === guide.id);
      if (exists) {
        alert("Esa guía ya existe.");
        return prev;
      }
      return [...prev, guide];
    });
  };

  const updateGuideStatus = (id: string) => {
    setGuides((prev) =>
      prev.map((g) => {
        if (g.id !== id) return g;

        const nextStatus: GuideStatus =
          g.status === "pendiente"
            ? "en transito"
            : g.status === "en transito"
            ? "entregada"
            : "entregada";

        const now = new Date().toLocaleString();

        return {
          ...g,
          status: nextStatus,
          lastUpdate: now,
          history: [...g.history, { status: nextStatus, date: now }],
        };
      })
    );
  };

  const deleteGuide = (id: string) => {
    const ok = window.confirm("¿Seguro que quieres eliminar esta guía?");
    if (!ok) return;
    setGuides((prev) => prev.filter((g) => g.id !== id));
  };

  const openHistory = (id: string) => {
    const g = guides.find((x) => x.id === id) || null;
    setSelectedGuide(g);
    setHistoryOpen(true);
  };

  const counters = useMemo(() => {
    const total = guides.length;
    const pending = guides.filter((g) => g.status === "pendiente").length;
    const inTransit = guides.filter((g) => g.status === "en transito").length;
    const delivered = guides.filter((g) => g.status === "entregada").length;

    return { total, pending, inTransit, delivered };
  }, [guides]);

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, rgba(3, 22, 60, 0.95), rgba(0, 0, 0, 0.55))",
      }}
    >
      <Header currentView={view} onChangeView={setView} />

      {view === "register" && <RegisterForm onAddGuide={addGuide} />}

      {view === "status" && (
        <StatusPanel
          total={counters.total}
          pending={counters.pending}
          inTransit={counters.inTransit}
          delivered={counters.delivered}
        />
      )}

      {view === "list" && (
        <GuidesList
          guides={guides}
          onUpdateStatus={updateGuideStatus}
          onDelete={deleteGuide}
          onShowHistory={openHistory}
        />
      )}

      <HistoryModal
        open={historyOpen}
        guide={selectedGuide}
        onClose={() => setHistoryOpen(false)}
      />
    </div>
  );
}

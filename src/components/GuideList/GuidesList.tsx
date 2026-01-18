import React from "react";
import { Guide } from "../../types/guide";
import "./GuidesList.css";

type Props = {
  guides: Guide[];
  onUpdateStatus: (id: string) => void;
  onDelete: (id: string) => void;
  onShowHistory: (id: string) => void;
};

export default function GuidesList({ guides, onUpdateStatus, onDelete, onShowHistory }: Props) {
  return (
    <section className="hx-guides-page">
      <h2 className="hx-guides-title">Guías Registradas</h2>

      {guides.length === 0 ? (
        <p className="hx-guides-empty">No hay guías registradas.</p>
      ) : (
        <div className="hx-guides-card">
          <table className="hx-guides-table">
            <thead>
              <tr>
                <th>Número de Guía</th>
                <th>Estado Actual</th>
                <th>Origen</th>
                <th>Destino</th>
                <th>Última Actualización</th>
                <th>Acciones</th>
              </tr>
            </thead>

            <tbody>
              {guides.map((g) => (
                <tr key={g.id}>
                  <td>{g.id}</td>
                  <td>{g.status}</td>
                  <td>{g.origin}</td>
                  <td>{g.destination}</td>
                  <td>{g.lastUpdate}</td>
                  <td className="hx-guides-actions">
                    <button className="btn-update" onClick={() => onUpdateStatus(g.id)}>
                      Actualizar Estado
                    </button>
                    <button className="btn-history" onClick={() => onShowHistory(g.id)}>
                      Ver Historial
                    </button>
                    <button className="btn-delete" onClick={() => onDelete(g.id)}>
                      ❌ Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

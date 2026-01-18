import React from "react";
import "./StatusPanel.css";

type Props = {
  total: number;
  pending: number;
  inTransit: number;
  delivered: number;
};

export default function StatusPanel({ pending, inTransit, delivered }: Props) {
  return (
    <section className="hx-status-page">
      <h2 className="hx-status-title">Panel de Estado General</h2>

      <div className="hx-status-card">
        <div className="hx-status-block">
          <div className="hx-status-label">Numero de guias activo</div>
          <div className="hx-status-value">{pending}</div>
        </div>

        <div className="hx-status-block">
          <div className="hx-status-label">Guías en transito</div>
          <div className="hx-status-value">{inTransit}</div>
        </div>

        <div className="hx-status-block">
          <div className="hx-status-label">Guías entregadas</div>
          <div className="hx-status-value">{delivered}</div>
        </div>
      </div>
    </section>
  );
}


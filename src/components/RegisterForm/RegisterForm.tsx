import React, { useState } from "react";
import { Guide, GuideStatus } from "../../types/guide";

type Props = {
  onAddGuide: (guide: Guide) => void;
};

export default function RegisterForm({ onAddGuide }: Props) {
  const [id, setId] = useState("");
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [destinationAddress, setDestinationAddress] = useState("");
  const [date, setDate] = useState("");
  const [status, setStatus] = useState<GuideStatus>("pendiente");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!id || !origin || !destination || !destinationAddress || !date) {
      alert("Llena todos los campos.");
      return;
    }

    const newGuide: Guide = {
      id,
      origin,
      destination,
      destinationAddress,
      date,
      status,
      lastUpdate: "sin actualizar",
      history: [],
    };

    onAddGuide(newGuide);

    setId("");
    setOrigin("");
    setDestination("");
    setDestinationAddress("");
    setDate("");
    setStatus("pendiente");
  };

  return (
    <section style={{ width: "min(1100px, 92vw)", margin: "0 auto", padding: "18px" }}>
      <h2 style={{ color: "white", fontSize: "42px", marginBottom: "18px" }}>
        Registro de guías
      </h2>

      <form
        onSubmit={handleSubmit}
        style={{
          background: "rgba(255,255,255,0.08)",
          padding: "18px",
          borderRadius: "14px",
          display: "grid",
          gap: "12px",
        }}
      >
        <input placeholder="Número de guía" value={id} onChange={(e) => setId(e.target.value)} />
        <input placeholder="Origen" value={origin} onChange={(e) => setOrigin(e.target.value)} />
        <input placeholder="Destino" value={destination} onChange={(e) => setDestination(e.target.value)} />
        <input
          placeholder="Destinatario"
          value={destinationAddress}
          onChange={(e) => setDestinationAddress(e.target.value)}
        />
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />

        <select value={status} onChange={(e) => setStatus(e.target.value as GuideStatus)}>
          <option value="pendiente">Pendiente</option>
          <option value="en transito">En tránsito</option>
          <option value="entregada">Entregada</option>
        </select>

        <button
          type="submit"
          style={{
            justifySelf: "end",
            padding: "10px 20px",
            borderRadius: "999px",
            border: "none",
            background: "#0a2e57",
            color: "white",
            cursor: "pointer",
            fontWeight: 800,
          }}
        >
          Enviar
        </button>
      </form>
    </section>
  );
}

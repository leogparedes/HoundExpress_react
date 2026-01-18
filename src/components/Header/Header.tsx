import React from "react";
import "./Header.css";

type Props = {
  currentView: "register" | "status" | "list";
  onChangeView: (view: "register" | "status" | "list") => void;
};

export default function Header({ currentView, onChangeView }: Props) {
  return (
    <header className="header">
      <h1 className="header__title">Hound Express</h1>
      <p className="header__subtitle">Velocidad y confianza en cada envío</p>

      <div className="header__buttons">
        <button
          className={`header__btn ${
            currentView === "register" ? "active" : ""
          }`}
          onClick={() => onChangeView("register")}
        >
          Registro
        </button>

        <button
          className={`header__btn ${currentView === "status" ? "active" : ""}`}
          onClick={() => onChangeView("status")}
        >
          Estado general
        </button>

        <button
          className={`header__btn ${currentView === "list" ? "active" : ""}`}
          onClick={() => onChangeView("list")}
        >
          Lista de guías
        </button>
      </div>
    </header>
  );
}









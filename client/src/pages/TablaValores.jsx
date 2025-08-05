/* eslint-disable react/prop-types */
import React from "react";
import { FixedSizeList as List } from "react-window";

const COLUMN_DEFS = [
  { key: "semana", label: "Semana", width: 80 },
  { key: "randomCantidad", label: "RND Cantidad", width: 100 },
  { key: "cantidadVendida", label: "Autos vendidos", width: 100 },
  { key: "randomTipos", label: "RND tipos", width: 250 },
  { key: "tiposVendidos", label: "Tipos vendidos", width: 180 },
  { key: "comisionesPorAuto", label: "Comisiones por auto", width: 180 },
  { key: "comisionTotal", label: "Comisión semana", width: 140 },
  { key: "acumulador", label: "Acumulador", width: 140 },
  { key: "promedio", label: "Promedio", width: 120 },
];

const totalWidth = COLUMN_DEFS.reduce((sum, c) => sum + c.width, 0);
const cellPadding = "0 8px";

const TablaValores = ({ tabla, comisionPromedio }) => {
  const Encabezado = () => (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: COLUMN_DEFS.map((c) => `${c.width}px`).join(" "),
        fontWeight: "600",
        borderBottom: "2px solid #ccc",
        padding: "8px 0",
        background: "#f5f5f5",
        position: "sticky",
        top: 0,
        zIndex: 1,
      }}
    >
      {COLUMN_DEFS.map((col) => (
        <div key={col.key} style={{ padding: cellPadding, overflow: "hidden" }}>
          {col.label}
        </div>
      ))}
    </div>
  );

  const Row = ({ index, style }) => {
    const e = tabla[index];
    return (
      <div
        style={{
          ...style,
          display: "grid",
          gridTemplateColumns: COLUMN_DEFS.map((c) => `${c.width}px`).join(" "),
          alignItems: "center",
          borderBottom: "1px solid #ffffffff",
          fontSize: "0.9rem",
          background: index % 2 === 0 ? "#ffffff" : "#fafafa",
        }}
      >
        <div style={{ padding: cellPadding }}>{e.semana}</div>
        <div style={{ padding: cellPadding }}>{e.randomCantidad.toFixed(4)}</div>
        <div style={{ padding: cellPadding }}>{e.cantidadVendida}</div>
        <div style={{ padding: cellPadding }}>
          {e.randomTipos.map((r, i) => (
            <span key={i}>
              {r.toFixed(3)}
              {i < e.randomTipos.length - 1 ? ", " : ""}
            </span>
          ))}
        </div>
        <div style={{ padding: cellPadding }}>{e.tiposVendidos.join(", ")}</div>
        <div style={{ padding: cellPadding }}>
          {e.comisionesPorAuto.map((c, i) => (
            <span key={i}>
              {c}
              {i < e.comisionesPorAuto.length - 1 ? ", " : ""}
            </span>
          ))}
        </div>
        <div style={{ padding: cellPadding }}>{e.comisionTotal}</div>
        <div style={{ padding: cellPadding }}>{e.acumulador}</div>
        <div style={{ padding: cellPadding }}>{e.promedio.toFixed(2)}</div>
      </div>
    );
  };

  return (
    <div style={{ padding: "1rem", width: "100%" }}>
      
      <h3>Experimentos Ejercicio 143</h3>
      <div style={{ margin: "1rem 0", overflowX: "auto" }}>
        <div
          style={{
            border: "1px solid #ccc",
            borderRadius: 6,
            minWidth: totalWidth,
            overflow: "hidden",
          }}
        >
          <Encabezado />
          <div style={{ height: 400 }}>
            <List
              height={400}
              itemCount={tabla.length}
              itemSize={60}
              width={totalWidth}
              style={{ overflowX: "hidden" }}
            >
              {Row}
            </List>
          </div>
        </div>
      </div>
      <div>
        <p style={{ fontWeight: "600" }}>
          Comisión promedio estimada por semana: {comisionPromedio.toFixed(2)}
        </p>
      </div>
    </div>
  );
};

export { TablaValores };

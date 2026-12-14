import { describe, expect, it } from "vitest";
import { vehicleFinancing } from "@/data/vehicleFinancing";
import { findVehicle } from "@/data/vehicles";

const cd = (id: string) =>
  vehicleFinancing.find((r) => r.planId === "compra-directa" && r.vehicleId === id)?.schedule.map((s) => s.amount);

describe("Compra Directa — 12 de diciembre", () => {
  it("75 configuraciones, todas con ficha", () => {
    const rows = vehicleFinancing.filter((r) => r.planId === "compra-directa");
    expect(rows.length).toBe(75);
    expect(rows.filter((r) => !findVehicle(r.vehicleId)).map((r) => r.vehicleId)).toEqual([]);
  });
  it("Arena Sport Manual: firma 999,99, cuota 2.943,13, previo 2.943,13", () =>
    expect(cd("arena-sport-manual")).toEqual([999.99, 2943.13, 2943.13]));
  it("Arena Sport Automático conserva la diferencia de un céntimo", () =>
    expect(cd("arena-sport-automatico")).toEqual([999.99, 3200.68, 3200.67]));
  it("Pionero Transporte de Combustible es nuevo: cuota 7.689,68", () =>
    expect(cd("pionero-transporte-combustible")).toEqual([999.99, 7689.68, 7689.68]));
  it("Búfalo Transporte de Combustible es nuevo: cuota 12.198,74", () =>
    expect(cd("bufalo-transporte-combustible")).toEqual([999.99, 12198.74, 12198.73]));
  it("vuelve la 6T Brazo Hidráulico: cuota 9.797,50", () =>
    expect(cd("6t-brazo-hidraulico")).toEqual([999.99, 9797.5, 9797.49]));
});

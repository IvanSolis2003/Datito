"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { registrar } from "../analitica/registrar.ts";

export function Medicion() {
  const ruta = usePathname();
  useEffect(() => registrar("visita"), [ruta]);
  return null;
}

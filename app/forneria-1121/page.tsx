import type { Metadata } from "next"
import Forneria from "./forneria"
import "./forneria.css"

export const metadata: Metadata = {
  title: "Forneria 1121 · Recife e Goiânia",
  description: "Da primeira casa no Recife ao Setor Marista, em Goiânia. Conheça a cozinha ítalo-americana da Forneria 1121.",
  robots: { index: false, follow: false },
}

export default function ForneriaPage() {
  return <Forneria />
}

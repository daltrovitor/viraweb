import type { ReactNode } from "react"
import "./lou.css"

export default function LouLayout({ children }: { children: ReactNode }) {
  return <div className="lou-experience">{children}</div>
}

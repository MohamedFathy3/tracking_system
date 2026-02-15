// app/(admin)/admin/agentProfile/agentActiveShipments/page.tsx
import { Suspense } from "react"
import AgentHistoryPage from "./agentHistory"

export const dynamic = "force-dynamic"

export default function Page() {
  return (
    <Suspense fallback={<div>Loading active shipments...</div>}>
      <AgentHistoryPage />
    </Suspense>
  )
}
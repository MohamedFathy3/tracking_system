import { Suspense } from "react"
import AgentProfileClient from "./AgentProfileClient"

export const dynamic = "force-dynamic"

export default function Page() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <AgentProfileClient />
    </Suspense>
  )
}

'use client'

import { usePathname } from 'next/navigation'
import ChatbotWidgetClient from '@/components/ChatbotWidgetClient'
import KuumaCompanionClient from '@/components/KuumaCompanionClient'
import AmbientSoundtrackClient from '@/components/AmbientSoundtrackClient'
import ExplorationBadgeClient from '@/components/ExplorationBadgeClient'
import NightOwlClubClient from '@/components/NightOwlClubClient'
import LiveCursorsClient from '@/components/LiveCursorsClient'

/**
 * kuuuma's floating widgets (chatbot, companion, sound, badges, cursors).
 * Demo sites under /work/<name> stand alone as someone else's homepage, so
 * none of these appear there.
 */
export default function SiteWidgets() {
  const pathname = usePathname()
  if (pathname?.startsWith('/work/')) return null
  return (
    <>
      <ChatbotWidgetClient />
      <KuumaCompanionClient />
      <AmbientSoundtrackClient />
      <ExplorationBadgeClient />
      <NightOwlClubClient />
      <LiveCursorsClient />
    </>
  )
}

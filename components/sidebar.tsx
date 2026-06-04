"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { supabase } from "@/lib/supabase"
import { Button } from "@/components/ui/button"
import { LogOut } from "lucide-react"

export function Sidebar() {
  const router = useRouter()

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push("/login")
  }

  return (
    <aside className="w-64 bg-white border-r border-slate-200 flex flex-col fixed h-full z-10">
      <div className="p-6 border-b border-slate-100 flex items-center gap-3">
        <div className="flex flex-col gap-0.5 w-6 h-6 justify-center">
          <span className="w-2 h-4 bg-blue-500 rounded-xs block"></span>
          <span className="w-4 h-2 bg-blue-600 rounded-xs block -mt-1 ml-2"></span>
        </div>
        <span className="font-bold text-xl text-slate-800 tracking-tight">LeadValue</span>
      </div>
      
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto text-sm">
        <Link href="/">
          <Button variant="ghost" className="w-full justify-start font-semibold bg-blue-50 text-blue-700 hover:bg-blue-50 hover:text-blue-700">
            Dashboard
          </Button>
        </Link>
        <Link href="/conversations">
          <Button variant="ghost" className="w-full justify-start text-slate-600 hover:bg-slate-50 hover:text-slate-900">
            Conversations
          </Button>
        </Link>
        <Link href="/calendars">
          <Button variant="ghost" className="w-full justify-start text-slate-600 hover:bg-slate-50 hover:text-slate-900">
            Calendars
          </Button>
        </Link>
        
        <div className="pt-4 pb-2">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider px-4">Contacts</span>
        </div>
        <Link href="/contacts/private">
          <Button variant="ghost" className="w-full justify-start text-slate-600 hover:bg-slate-50 hover:text-slate-900">
            Private Clients
          </Button>
        </Link>
        <Link href="/contacts/import">
          <Button variant="ghost" className="w-full justify-start text-slate-600 hover:bg-slate-50 hover:text-slate-900">
            Import Tool
          </Button>
        </Link>
        
        <div className="pt-4 pb-2">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider px-4">CRM</span>
        </div>
        <Link href="/leads">
          <Button variant="ghost" className="w-full justify-start text-slate-600 hover:bg-slate-50 hover:text-slate-900">
            Leads Pipeline
          </Button>
        </Link>
        <Link href="/deals/new">
          <Button variant="ghost" className="w-full justify-start text-slate-600 hover:bg-slate-50 hover:text-slate-900">
            Deals Management
          </Button>
        </Link>
      </nav>

      {/* Logout Area at the bottom */}
      <div className="p-4 border-t border-slate-100">
        <Button 
          onClick={handleLogout}
          variant="ghost" 
          className="w-full justify-start text-red-600 hover:bg-red-50 hover:text-red-700"
        >
          <LogOut className="w-4 h-4 mr-2" /> Sign Out
        </Button>
      </div>
    </aside>
  )
}
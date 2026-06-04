"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Circle, Clock, Calendar, ChevronRight, RefreshCw } from "lucide-react"

export default function Dashboard() {
  // State to hold the dynamic database counts
  const [pipelineCounts, setPipelineCounts] = useState({
    new: 0,
    appointment: 0,
    noAnswer1: 0,
    noAnswer2: 0,
    total: 0
  })
  const [isRefreshing, setIsRefreshing] = useState(true)

  // Fetch from Supabase on load
  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    setIsRefreshing(true)
    const { data, error } = await supabase.from('leads').select('stage_id')
    
    if (error) {
      console.error("Error fetching dashboard data:", error)
      setIsRefreshing(false)
      return
    }

    if (data) {
      const counts = { new: 0, appointment: 0, noAnswer1: 0, noAnswer2: 0, total: data.length }
      data.forEach((lead) => {
        if (lead.stage_id === 'new') counts.new++
        if (lead.stage_id === 'appointment') counts.appointment++
        if (lead.stage_id === 'no-answer-1') counts.noAnswer1++
        if (lead.stage_id === 'no-answer-2') counts.noAnswer2++
      })
      setPipelineCounts(counts)
    }
    setIsRefreshing(false)
  }

  return (
    <main className="p-8">
      {/* Top Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-slate-800 tracking-tight">Deal Financial Value</h1>
        <div className="flex gap-3 text-sm">
          <Button variant="outline" onClick={fetchDashboardData} className="border-slate-200 text-slate-600 bg-white shadow-xs">
            <RefreshCw className={`w-4 h-4 mr-2 ${isRefreshing ? 'animate-spin' : ''}`} /> Sync Data
          </Button>
          <Button variant="outline" className="border-slate-200 text-slate-600 bg-white shadow-xs">
            <Calendar className="w-4 h-4 mr-2 text-emerald-500" /> SETTLED: June 2026
          </Button>
          <Button className="bg-blue-600 hover:bg-blue-700 text-white shadow-sm font-medium">
            Gross Amount
          </Button>
        </div>
      </div>

      {/* KPI Cards Grid (Still Mocked Financials, but Dynamic Lead Count) */}
      <div className="grid grid-cols-4 gap-5 mb-8">
        <Card className="border-t-4 border-t-purple-500 shadow-xs border-slate-100 bg-white">
          <CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0">
            <CardTitle className="text-xs font-bold text-slate-400 tracking-wider uppercase">Active Leads</CardTitle>
            <span className="bg-purple-100 text-purple-700 text-[11px] px-2.5 py-0.5 rounded-full font-bold">
              {pipelineCounts.total} leads
            </span>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-extrabold text-purple-600 mb-4 tracking-tight">€ 913,635.24</div>
            <div className="text-xs text-slate-400 flex justify-between border-t border-slate-100 pt-3">
              <span>Est. Commissions:</span>
              <span className="font-semibold text-slate-700">€ 36,297.34</span>
            </div>
          </CardContent>
        </Card>

        {/* Card 2 */}
        <Card className="border-t-4 border-t-blue-500 shadow-xs border-slate-100 bg-white">
          <CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0">
            <CardTitle className="text-xs font-bold text-slate-400 tracking-wider uppercase">In Negotiation</CardTitle>
            <span className="bg-blue-100 text-blue-700 text-[11px] px-2.5 py-0.5 rounded-full font-bold">19 deals</span>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-extrabold text-blue-600 mb-4 tracking-tight">€ 384,636.00</div>
            <div className="text-xs text-slate-400 flex justify-between border-t border-slate-100 pt-3">
              <span>Commissions:</span>
              <span className="font-semibold text-slate-700">€ 14,298.90</span>
            </div>
          </CardContent>
        </Card>

        {/* Card 3 */}
        <Card className="border-t-4 border-t-amber-500 shadow-xs border-slate-100 bg-white">
          <CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0">
            <CardTitle className="text-xs font-bold text-slate-400 tracking-wider uppercase">In Progress</CardTitle>
            <span className="bg-amber-100 text-amber-700 text-[11px] px-2.5 py-0.5 rounded-full font-bold">16 deals</span>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-extrabold text-amber-600 mb-4 tracking-tight">€ 364,000.00</div>
            <div className="text-xs text-slate-400 flex justify-between border-t border-slate-100 pt-3">
              <span>Commissions:</span>
              <span className="font-semibold text-slate-700">€ 6,500.00</span>
            </div>
          </CardContent>
        </Card>

        {/* Card 4 */}
        <Card className="border-t-4 border-t-emerald-500 shadow-xs border-slate-100 bg-white">
          <CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0">
            <CardTitle className="text-xs font-bold text-slate-400 tracking-wider uppercase">Settled / Paid</CardTitle>
            <span className="bg-emerald-100 text-emerald-700 text-[11px] px-2.5 py-0.5 rounded-full font-bold">0 deals</span>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-extrabold text-emerald-600 mb-4 tracking-tight">€ 0.00</div>
            <div className="text-xs text-slate-400 flex justify-between border-t border-slate-100 pt-3">
              <span>Commissions:</span>
              <span className="font-semibold text-slate-700">€ 0.00</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* TWO-COLUMN LOWER DASHBOARD CONTAINER */}
      <div className="grid grid-cols-3 gap-6">
        
        {/* LEFT 2 COLUMNS: REMINDERS & PIPELINE SUMMARY */}
        <div className="col-span-2 space-y-6">
          
          <Card className="shadow-xs border-slate-200 bg-white overflow-hidden">
            <div className="bg-orange-500 text-white px-5 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2 font-semibold text-sm tracking-wide">
                <Clock className="w-4 h-4" /> Reminders
              </div>
              <span className="text-xs bg-orange-600 px-2 py-0.5 rounded-full font-bold">2 pending</span>
            </div>
            <CardContent className="p-4 space-y-4">
              <Input 
                placeholder="ADD NEW REMINDER..." 
                className="border-dashed border-slate-300 text-xs text-slate-400 focus-visible:ring-orange-400"
              />
              <div className="space-y-3 pt-1">
                <div className="flex items-start gap-3 text-slate-700 text-xs">
                  <Circle className="w-4 h-4 text-slate-300 mt-0.5 cursor-pointer flex-shrink-0" />
                  <div>
                    <p className="font-bold tracking-wide uppercase text-slate-800">UPLOAD MARTINO DOCS URGENTLY</p>
                    <span className="text-[10px] text-slate-400">May 26 08:04</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* DYNAMIC Pipeline Lead Container */}
          <Card className="shadow-xs border-slate-200 bg-white p-5">
            <h2 className="text-base font-bold text-slate-800 mb-4 tracking-tight">Live Pipeline Status</h2>
            <div className="space-y-2.5 text-xs font-bold text-white">
              <div className="bg-blue-500 rounded-md p-3 flex justify-between items-center shadow-xs transition-all hover:pl-4">
                <span className="uppercase tracking-wide">New to Call</span>
                <span className="bg-white/20 px-2 py-0.5 rounded-sm">{pipelineCounts.new}</span>
              </div>
              <div className="bg-cyan-500 rounded-md p-3 flex justify-between items-center shadow-xs transition-all hover:pl-4">
                <span className="uppercase tracking-wide">Phone Appointment Set</span>
                <span className="bg-white/20 px-2 py-0.5 rounded-sm">{pipelineCounts.appointment}</span>
              </div>
              <div className="bg-yellow-500 rounded-md p-3 flex justify-between items-center shadow-xs transition-all hover:pl-4">
                <span className="uppercase tracking-wide">1st Attempt - No Answer</span>
                <span className="bg-white/20 px-2 py-0.5 rounded-sm">{pipelineCounts.noAnswer1}</span>
              </div>
              <div className="bg-orange-400 rounded-md p-3 flex justify-between items-center shadow-xs transition-all hover:pl-4">
                <span className="uppercase tracking-wide">2nd Attempt / Unreachable</span>
                <span className="bg-white/20 px-2 py-0.5 rounded-sm">{pipelineCounts.noAnswer2}</span>
              </div>
            </div>
          </Card>

        </div>

        {/* RIGHT 1 COLUMN: RECENT ACTIVITIES LIST */}
        <div className="col-span-1">
          <Card className="shadow-xs border-slate-200 bg-white h-full p-5">
            <div className="mb-4">
              <h2 className="text-base font-bold text-slate-800 tracking-tight">Recent Activity</h2>
              <p className="text-[11px] text-slate-400">Appointments and leads to contact</p>
            </div>

            <div className="space-y-3 overflow-y-auto max-h-[460px] pr-1">
              <div className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-sm uppercase tracking-wider inline-flex items-center gap-1.5 mb-1">
                <Calendar className="w-3 h-3" /> Appointments — 5
              </div>

              {[
                { name: "Meeting: Fabio Negri", sub: "Fabio Negri", date: "Jun 02, 09:22" },
                { name: "Meeting: Emanuele Fabbri", sub: "Emanuele Fabbri", date: "Jun 02, 11:22" },
                { name: "Meeting: Chiara Fabbri", sub: "Chiara Fabbri", date: "Jun 09, 10:07" },
                { name: "Meeting: Massimo Mancini", sub: "Massimo Mancini", date: "Jun 09, 09:52" },
                { name: "Meeting: Tommaso Rossi", sub: "Tommaso Rossi", date: "Jun 12, 14:52" },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center justify-between border border-slate-100 hover:bg-slate-50 p-2.5 rounded-md cursor-pointer transition-colors">
                  <div className="flex items-start gap-2.5 text-xs">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 mt-1.5 flex-shrink-0"></span>
                    <div>
                      <p className="font-bold text-slate-800">{item.name}</p>
                      <p className="text-[10px] text-slate-400">{item.sub}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-right flex-shrink-0">
                    <span className="text-[10px] font-medium text-slate-400 bg-slate-100 px-2 py-0.5 rounded-xs">{item.date}</span>
                    <ChevronRight className="w-3 h-3 text-slate-300" />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

      </div>
    </main>
  )
}

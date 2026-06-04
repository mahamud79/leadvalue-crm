"use client"

import { useState, useEffect } from "react"
import { DragDropContext, Droppable, Draggable, DropResult } from "@hello-pangea/dnd"
import { supabase } from "@/lib/supabase"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Plus, Phone, Mail, MoreHorizontal, Filter } from "lucide-react"

type Lead = {
  id: string;
  name: string;
  company: string;
  phone: string;
  source: string;
  days_active: string;
  stage_id: string;
}

const emptyStages = {
  "new": { id: "new", title: "New to Call", color: "border-t-blue-500", opportunities: "€ 0.00", leads: [] as Lead[] },
  "appointment": { id: "appointment", title: "Phone Appointment", color: "border-t-cyan-500", opportunities: "€ 0.00", leads: [] as Lead[] },
  "no-answer-1": { id: "no-answer-1", title: "1st Attempt - No Answer", color: "border-t-yellow-500", opportunities: "€ 0.00", leads: [] as Lead[] },
  "no-answer-2": { id: "no-answer-2", title: "2nd Attempt - No Answer", color: "border-t-orange-400", opportunities: "€ 0.00", leads: [] as Lead[] }
}

export default function LeadsPipeline() {
  const [stages, setStages] = useState(emptyStages)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchLeads()
  }, [])

  const fetchLeads = async () => {
    const { data, error } = await supabase.from('leads').select('*')
    
    if (error) {
      console.error("Error fetching leads:", error)
      return
    }

    // Map database rows into their respective columns
    const updatedStages = JSON.parse(JSON.stringify(emptyStages))
    data?.forEach((lead: Lead) => {
      if (updatedStages[lead.stage_id]) {
        updatedStages[lead.stage_id].leads.push(lead)
      }
    })
    
    setStages(updatedStages)
    setLoading(false)
  }

  const onDragEnd = async (result: DropResult) => {
    const { source, destination } = result

    if (!destination) return
    if (source.droppableId === destination.droppableId && source.index === destination.index) return

    const sourceStageId = source.droppableId as keyof typeof stages
    const destStageId = destination.droppableId as keyof typeof stages

    const sourceStage = stages[sourceStageId]
    const destStage = stages[destStageId]

    const sourceLeads = Array.from(sourceStage.leads)
    const destLeads = Array.from(destStage.leads)

    const [movedLead] = sourceLeads.splice(source.index, 1)

    if (sourceStageId === destStageId) {
      sourceLeads.splice(destination.index, 0, movedLead)
      setStages({
        ...stages,
        [sourceStageId]: { ...sourceStage, leads: sourceLeads }
      })
      return
    }

    destLeads.splice(destination.index, 0, movedLead)
    
    // 1. Update UI instantly
    setStages({
      ...stages,
      [sourceStageId]: { ...sourceStage, leads: sourceLeads },
      [destStageId]: { ...destStage, leads: destLeads }
    })

    // 2. Update Database in background
    const { error } = await supabase
      .from('leads')
      .update({ stage_id: destStageId })
      .eq('id', movedLead.id)

    if (error) {
      console.error("Database update failed:", error)
      // In a production app, you would revert the UI state here if the DB update fails
    }
  }

  if (loading) {
    return <div className="flex h-screen items-center justify-center bg-slate-50">Loading Pipeline...</div>
  }

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-slate-50 font-sans antialiased">
      <header className="flex-none p-6 bg-white border-b border-slate-200">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-800 tracking-tight">Lead Management</h1>
            <p className="text-sm text-slate-500">Active leads in pipeline</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" className="text-slate-600 border-slate-200">
              <Filter className="w-4 h-4 mr-2" /> Advanced Filters
            </Button>
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <Input placeholder="Search Lead..." className="pl-9 w-64 border-slate-200 focus-visible:ring-blue-500" />
            </div>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white shadow-sm font-medium">
              <Plus className="w-4 h-4 mr-2" /> Add Opportunity
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1 overflow-x-auto overflow-y-hidden p-6">
        <DragDropContext onDragEnd={onDragEnd}>
          <div className="flex h-full gap-4 items-start w-max">
            {Object.values(stages).map((stage) => (
              <div key={stage.id} className="w-[320px] flex flex-col max-h-full">
                
                <div className={`bg-white border-t-4 ${stage.color} rounded-t-md p-3 shadow-xs border-x border-b border-slate-200 mb-3`}>
                  <div className="flex justify-between items-center mb-1">
                    <h3 className="font-bold text-sm text-slate-800">{stage.title}</h3>
                    <MoreHorizontal className="w-4 h-4 text-slate-400 cursor-pointer" />
                  </div>
                  <div className="flex justify-between text-[11px] text-slate-500 font-medium">
                    <span>{stage.leads.length} Opportunities</span>
                    <span>{stage.opportunities}</span>
                  </div>
                </div>

                <Droppable droppableId={stage.id}>
                  {(provided, snapshot) => (
                    <div 
                      ref={provided.innerRef}
                      {...provided.droppableProps}
                      className={`flex-1 overflow-y-auto space-y-3 pb-4 pr-1 min-h-[150px] transition-colors ${snapshot.isDraggingOver ? "bg-slate-100 rounded-lg p-1" : ""}`}
                    >
                      {stage.leads.map((lead, index) => (
                        <Draggable key={lead.id} draggableId={lead.id} index={index}>
                          {(provided, snapshot) => (
                            <div
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              style={{ ...provided.draggableProps.style }}
                            >
                              <Card className={`shadow-xs border-slate-200 hover:border-blue-300 transition-colors bg-white ${snapshot.isDragging ? "shadow-lg ring-2 ring-blue-400 rotate-1" : ""}`}>
                                <CardHeader className="p-4 pb-2">
                                  <div className="flex justify-between items-start">
                                    <h4 className="font-bold text-slate-800 text-sm">{lead.name}</h4>
                                    <span className="text-[10px] font-bold bg-slate-100 text-slate-500 px-2 py-0.5 rounded-sm">{lead.days_active}</span>
                                  </div>
                                </CardHeader>
                                <CardContent className="p-4 pt-0">
                                  <div className="grid grid-cols-2 gap-y-2 text-xs mb-4">
                                    <div className="text-slate-500">Company</div>
                                    <div className="text-slate-800 font-medium">{lead.company}</div>
                                    <div className="text-slate-500">Phone</div>
                                    <div className="text-slate-800 font-medium">{lead.phone}</div>
                                    <div className="text-slate-500">Source</div>
                                    <div className="text-slate-800 font-medium truncate">{lead.source}</div>
                                  </div>
                                  <div className="flex justify-between items-center pt-3 border-t border-slate-100">
                                    <div className="flex gap-1">
                                      <button className="p-1.5 text-slate-400 hover:text-blue-500 hover:bg-blue-50 rounded-md transition-colors"><Phone className="w-4 h-4" /></button>
                                      <button className="p-1.5 text-slate-400 hover:text-blue-500 hover:bg-blue-50 rounded-md transition-colors"><Mail className="w-4 h-4" /></button>
                                    </div>
                                  </div>
                                </CardContent>
                              </Card>
                            </div>
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}
                      {stage.leads.length === 0 && !snapshot.isDraggingOver && (
                        <div className="h-24 border-2 border-dashed border-slate-200 rounded-md flex items-center justify-center text-xs font-medium text-slate-400">
                          Drop lead here
                        </div>
                      )}
                    </div>
                  )}
                </Droppable>
              </div>
            ))}
          </div>
        </DragDropContext>
      </main>
    </div>
  )
}
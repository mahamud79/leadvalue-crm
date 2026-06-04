"use client"

import { useState } from "react"
import { supabase } from "@/lib/supabase"
import Papa from "papaparse"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { UploadCloud, CheckCircle2, AlertCircle, FileSpreadsheet } from "lucide-react"

export default function ImportContacts() {
  const [file, setFile] = useState<File | null>(null)
  const [status, setStatus] = useState<"idle" | "uploading" | "success" | "error">("idle")
  const [importedCount, setImportedCount] = useState(0)

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0])
      setStatus("idle")
    }
  }

  const processImport = async () => {
    if (!file) return
    setStatus("uploading")

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: async (results) => {
        try {
          // Map the CSV columns to match our Supabase schema
          // Assuming the CSV has headers: Name, Company, Phone, Source
          const formattedData = results.data.map((row: any) => ({
            name: row.Name || "Unknown Contact",
            company: row.Company || "Private",
            phone: row.Phone || "",
            source: row.Source || "Imported CSV",
            days_active: "0 giorni",
            stage_id: "new" // Drop them right into the first column of the pipeline
          }))

          const { error } = await supabase.from('leads').insert(formattedData)

          if (error) throw error

          setImportedCount(formattedData.length)
          setStatus("success")
          setFile(null)
        } catch (error) {
          console.error("Import failed:", error)
          setStatus("error")
        }
      },
    })
  }

  return (
    <div className="flex-1 p-8 font-sans antialiased max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-800 tracking-tight">Import Contacts</h1>
        <p className="text-sm text-slate-500 mt-1">Upload a CSV file to bulk-add leads to your pipeline.</p>
      </div>

      <Card className="shadow-xs border-slate-200">
        <CardHeader className="bg-slate-50 border-b border-slate-100">
          <CardTitle className="text-lg flex items-center gap-2">
            <FileSpreadsheet className="w-5 h-5 text-blue-600" /> Upload CSV
          </CardTitle>
          <CardDescription>
            Your file must include headers: <strong>Name, Company, Phone, Source</strong>.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-8 flex flex-col items-center justify-center space-y-6">
          
          <div className="w-full max-w-md border-2 border-dashed border-slate-300 rounded-xl p-8 text-center hover:bg-slate-50 transition-colors">
            <UploadCloud className="w-10 h-10 text-slate-400 mx-auto mb-4" />
            <Input 
              type="file" 
              accept=".csv" 
              onChange={handleFileUpload} 
              className="mb-4 text-slate-600 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
            />
            {file && <p className="text-sm font-medium text-slate-700">Selected: {file.name}</p>}
          </div>

          <Button 
            onClick={processImport} 
            disabled={!file || status === "uploading"}
            className="w-full max-w-md bg-blue-600 hover:bg-blue-700 text-white"
          >
            {status === "uploading" ? "Importing..." : "Start Import"}
          </Button>

          {status === "success" && (
            <div className="w-full max-w-md bg-emerald-50 text-emerald-700 p-4 rounded-md flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5" />
              <p className="text-sm font-semibold">Successfully imported {importedCount} leads!</p>
            </div>
          )}

          {status === "error" && (
            <div className="w-full max-w-md bg-red-50 text-red-700 p-4 rounded-md flex items-center gap-3">
              <AlertCircle className="w-5 h-5" />
              <p className="text-sm font-semibold">There was an error processing your file. Check your CSV format.</p>
            </div>
          )}

        </CardContent>
      </Card>
    </div>
  )
}
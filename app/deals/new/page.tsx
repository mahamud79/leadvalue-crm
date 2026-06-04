"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calculator, User, Briefcase, Euro, ArrowRight, Save } from "lucide-react"

export default function NewDealWizard() {
  // State for live calculations
  const [grossSalary, setGrossSalary] = useState<number>(2000)
  const [loanDuration, setLoanDuration] = useState<number>(120)
  const [commissionRate, setCommissionRate] = useState<number>(7.0)
  const [installment, setInstallment] = useState<number>(323)

  // Mock Math Logic (Replicating the financial engine)
  const estimatedTaxes = grossSalary * 0.27
  const netSalary = grossSalary - estimatedTaxes
  const maxInstallment = netSalary / 5 // "Cessione del Quinto" (1/5th of salary)
  
  const totalLoanAmount = installment * loanDuration
  const commissionAmount = (totalLoanAmount * commissionRate) / 100

  return (
    <div className="flex-1 p-8 font-sans antialiased max-w-5xl mx-auto">
      
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-800 tracking-tight flex items-center gap-2">
          <Calculator className="w-6 h-6 text-blue-600" /> New Loan Estimate
        </h1>
        <p className="text-sm text-slate-500 mt-1">Configure client details, calculate limits, and generate commissions.</p>
      </div>

      <Tabs defaultValue="client" className="w-full">
        {/* Wizard Navigation */}
        <TabsList className="grid w-full grid-cols-3 mb-8 bg-slate-100 p-1 rounded-lg">
          <TabsTrigger value="client" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">1. Client Data</TabsTrigger>
          <TabsTrigger value="income" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">2. Income & Limits</TabsTrigger>
          <TabsTrigger value="calculation" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">3. Calculation</TabsTrigger>
        </TabsList>

        {/* STEP 1: CLIENT DATA */}
        <TabsContent value="client">
          <Card className="shadow-xs border-slate-200">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2"><User className="w-5 h-5 text-slate-400" /> Personal Details</CardTitle>
              <CardDescription>Search for an existing client or enter new details.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label>Client Name</Label>
                  <Input placeholder="e.g. Mario Rossi" defaultValue="Renato Fasano" />
                </div>
                <div className="space-y-2">
                  <Label>Bank / Partner</Label>
                  <Select defaultValue="capitalfin">
                    <SelectTrigger><SelectValue placeholder="Select Bank" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="capitalfin">CapitalFin</SelectItem>
                      <SelectItem value="findomestic">Findomestic</SelectItem>
                      <SelectItem value="compass">Compass</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-6">
                <div className="space-y-2">
                  <Label>Date of Birth</Label>
                  <Input type="date" defaultValue="1966-07-19" />
                </div>
                <div className="space-y-2">
                  <Label>Employment Type</Label>
                  <Select defaultValue="public">
                    <SelectTrigger><SelectValue placeholder="Select Type" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="public">Public Employee</SelectItem>
                      <SelectItem value="private">Private Sector</SelectItem>
                      <SelectItem value="pension">Pensioner</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Months Paid per Year</Label>
                  <Select defaultValue="13">
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="12">12 Months</SelectItem>
                      <SelectItem value="13">13 Months</SelectItem>
                      <SelectItem value="14">14 Months</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex justify-end pt-4">
                <Button className="bg-blue-600 hover:bg-blue-700">Next Step <ArrowRight className="w-4 h-4 ml-2" /></Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* STEP 2: INCOME */}
        <TabsContent value="income">
          <Card className="shadow-xs border-slate-200">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2"><Briefcase className="w-5 h-5 text-slate-400" /> Income & Capacity</CardTitle>
              <CardDescription>Determine the maximum assignable limit (1/5th of salary).</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="w-1/2 space-y-2">
                <Label className="text-blue-600 font-bold">Gross Monthly Salary (€)</Label>
                <Input 
                  type="number" 
                  value={grossSalary} 
                  onChange={(e) => setGrossSalary(Number(e.target.value))}
                  className="text-lg font-semibold"
                />
              </div>

              {/* Automated Breakdown Table */}
              <div className="border border-slate-100 rounded-lg overflow-hidden text-sm">
                <div className="bg-slate-50 p-3 font-semibold text-slate-700 border-b border-slate-100">Calculation Breakdown</div>
                <div className="p-3 flex justify-between border-b border-slate-100">
                  <span className="text-slate-500">Gross Monthly</span>
                  <span className="font-medium">€ {grossSalary.toFixed(2)}</span>
                </div>
                <div className="p-3 flex justify-between border-b border-slate-100 text-red-500 bg-red-50/50">
                  <span>Estimated Deductions (Taxes)</span>
                  <span>- € {estimatedTaxes.toFixed(2)}</span>
                </div>
                <div className="p-3 flex justify-between border-b border-slate-100 bg-emerald-50">
                  <span className="font-bold text-emerald-700">Net Monthly Salary</span>
                  <span className="font-bold text-emerald-700">€ {netSalary.toFixed(2)}</span>
                </div>
                <div className="p-4 flex justify-between bg-blue-50/50 items-center">
                  <span className="font-bold text-slate-800">Max Assignable Installment (1/5)</span>
                  <span className="text-xl font-black text-blue-600">€ {maxInstallment.toFixed(2)}</span>
                </div>
              </div>

              <div className="flex justify-between pt-4">
                <Button variant="outline">Back</Button>
                <Button className="bg-blue-600 hover:bg-blue-700">Next Step <ArrowRight className="w-4 h-4 ml-2" /></Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* STEP 3: CALCULATION & COMMISSIONS */}
        <TabsContent value="calculation">
          <Card className="shadow-xs border-slate-200">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2"><Euro className="w-5 h-5 text-slate-400" /> Final Estimate & Commissions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-8">
              
              <div className="grid grid-cols-2 gap-8">
                {/* Inputs */}
                <div className="space-y-6 bg-slate-50 p-6 rounded-xl border border-slate-100">
                  <div className="space-y-2">
                    <Label>Desired Installment (€)</Label>
                    <Input 
                      type="number" 
                      value={installment} 
                      onChange={(e) => setInstallment(Number(e.target.value))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Duration (Months)</Label>
                    <Select defaultValue="120" onValueChange={(val) => setLoanDuration(Number(val))}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="84">84 Months (7 Years)</SelectItem>
                        <SelectItem value="96">96 Months (8 Years)</SelectItem>
                        <SelectItem value="120">120 Months (10 Years)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Commission Rate (%)</Label>
                    <Input 
                      type="number" 
                      step="0.1"
                      value={commissionRate} 
                      onChange={(e) => setCommissionRate(Number(e.target.value))}
                    />
                  </div>
                </div>

                {/* Live Results Panel */}
                <div className="flex flex-col justify-center space-y-6">
                  <div className="bg-white border-2 border-blue-100 p-6 rounded-xl shadow-sm">
                    <p className="text-sm text-slate-500 font-bold uppercase tracking-wider mb-1">Total Gross Loan</p>
                    <p className="text-4xl font-black text-slate-800 tracking-tight">€ {totalLoanAmount.toLocaleString()}</p>
                  </div>
                  
                  <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 p-6 rounded-xl shadow-md text-white">
                    <p className="text-sm font-bold uppercase tracking-wider text-emerald-100 mb-1">Your Estimated Commission</p>
                    <p className="text-4xl font-black tracking-tight">€ {commissionAmount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
                    <p className="text-xs text-emerald-200 mt-2 font-medium">Based on {commissionRate}% of gross</p>
                  </div>
                </div>
              </div>

              {/* Action Bar */}
              <div className="flex justify-between items-center pt-4 border-t border-slate-100">
                <Button variant="ghost" className="text-slate-500">Cancel</Button>
                <Button className="bg-slate-900 hover:bg-black text-white px-8">
                  <Save className="w-4 h-4 mr-2" /> Save Estimate
                </Button>
              </div>

            </CardContent>
          </Card>
        </TabsContent>

      </Tabs>
    </div>
  )
}
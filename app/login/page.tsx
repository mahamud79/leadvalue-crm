"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { supabase } from "@/lib/supabase"
import { Input } from "@/components/ui/input"
import { Lock, Mail, AlertCircle, Eye, EyeOff, LayoutGrid } from "lucide-react"

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(), 
      password,
    })

    if (error) {
      setError("Invalid credentials. Please try again.")
      setLoading(false)
      return
    }

    if (data.session) {
      setLoading(false)
      router.push("/")
      router.refresh()
    }
  }

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-[#FAFAFA] p-4 font-sans antialiased text-slate-900">
      
      {/* Container locked to 380px to prevent stretching */}
      <div style={{ maxWidth: '380px', width: '100%' }} className="mx-auto">
        
        {/* Premium Minimalist Logo */}
        <div className="flex justify-center mb-8">
          <div className="flex items-center gap-2.5">
            <div style={{ backgroundColor: '#0f172a' }} className="p-2.5 rounded-xl shadow-sm">
              <LayoutGrid className="w-5 h-5 text-white" />
            </div>
            <span className="font-extrabold text-2xl tracking-tight">LeadValue</span>
          </div>
        </div>

        {/* Floating White Card */}
        <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 p-8">
          
          <div className="mb-8 text-center">
            <h1 className="text-xl font-bold tracking-tight mb-1">Welcome back</h1>
            <p className="text-sm text-slate-500 font-medium">Sign in to your CRM workspace</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            
            {error && (
              <div className="bg-red-50 text-red-600 px-4 py-3 rounded-xl text-xs flex items-center gap-2 font-medium">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <p>{error}</p>
              </div>
            )}

            {/* Email Input Group */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 ml-1 uppercase tracking-wider">Email</label>
              {/* CRITICAL FIX: gap-3 adds explicit space between the icon and the text */}
              <div className="flex items-center gap-3 bg-slate-50 border border-slate-200 rounded-xl px-1 h-12 focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500 transition-all">
                <Mail className="w-5 h-5 text-slate-400 shrink-0" />
                <Input 
                  type="email" 
                  placeholder="admin@leadvalue.com" 
                  // padding: 0 strips out Shadcn's internal padding so the gap works perfectly
                  style={{ padding: 0 }}
                  className="flex-1 bg-transparent border-0 shadow-none focus-visible:ring-0 h-full text-[15px] font-medium placeholder:font-normal"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* Password Input Group */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center ml-1">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Password</label>
                <a href="#" className="text-xs text-blue-600 font-bold hover:text-blue-700 transition-colors">Forgot?</a>
              </div>
              
              <div className="flex items-center gap-3 bg-slate-50 border border-slate-200 rounded-xl pl-4 pr-2 h-12 focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500 transition-all">
                <Lock className="w-5 h-5 text-slate-400 shrink-0" />
                <Input 
                  type={showPassword ? "text" : "password"} 
                  placeholder="••••••••"
                  style={{ padding: 0 }}
                  className="flex-1 bg-transparent border-0 shadow-none focus-visible:ring-0 h-full text-[15px] tracking-widest placeholder:tracking-normal font-medium"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="p-2 text-slate-400 hover:text-slate-700 transition-colors shrink-0 outline-none cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* CRITICAL FIX: Hardcoded inline styling guarantees it will NEVER render white */}
            <button 
              type="submit" 
              disabled={loading}
              style={{ backgroundColor: '#0f172a', color: '#ffffff' }}
              className="w-full flex justify-center items-center h-12 rounded-xl text-[15px] font-bold transition-all mt-8 shadow-md hover:shadow-lg hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Signing in..." : "Sign in to Dashboard"}
            </button>
            
          </form>
        </div>

        <p className="text-center mt-8 text-xs text-slate-400 font-medium">
          &copy; 2026 LeadValue Inc. All rights reserved.
        </p>

      </div>
    </div>
  )
}
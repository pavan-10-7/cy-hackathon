'use client'

import { motion } from 'framer-motion'
import { FileText, Download } from 'lucide-react'

export default function AdminReports() {
  return (
    <div className="space-y-6 min-h-[800px]">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-black text-white tracking-tight">Compliance Reports</h1>
          <p className="text-[#A1A1AA] text-sm">Audit logs and regulatory compliance exports.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {[
          'SOC2 Type II Behavioral Audit',
          'ISO 27001 Access Logs',
          'GDPR Telemetry Processing Record',
          'Q3 Trust Metrics Summary'
        ].map((report, i) => (
          <motion.div key={i} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.1 }} className="p-8 rounded-[32px] bg-white/[0.02] border border-white/[0.05] flex justify-between items-center group hover:bg-white/[0.04] transition-all cursor-pointer">
            <div className="flex items-center gap-6">
              <div className="w-14 h-14 rounded-2xl bg-white/[0.05] flex items-center justify-center group-hover:bg-[#D7FF3F]/10 transition-colors">
                <FileText className="w-6 h-6 text-neutral-400 group-hover:text-[#D7FF3F]" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-1">{report}</h3>
                <p className="text-sm text-neutral-500">Generated on {new Date().toLocaleDateString()}</p>
              </div>
            </div>
            <button className="text-neutral-500 group-hover:text-white transition-colors">
              <Download className="w-6 h-6" />
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

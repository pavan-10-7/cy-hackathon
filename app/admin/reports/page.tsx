'use client'

import { motion } from 'framer-motion'
import { FileText, Download } from 'lucide-react'

const REPORTS = [
  { title: 'Q3 Behavioral Security Audit', date: 'Oct 01, 2026', size: '2.4 MB' },
  { title: 'September Threat Summary', date: 'Sep 30, 2026', size: '1.1 MB' },
  { title: 'Anomaly Resolution Matrix', date: 'Sep 15, 2026', size: '4.7 MB' },
]

export default function Reports() {
  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-4xl font-black tracking-tight text-white">Compliance Reports</h1>
        <p className="text-[#A1A1AA] text-lg font-light">Download exported audit logs and behavioral matrices.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 max-w-4xl">
        {REPORTS.map((report, idx) => (
          <motion.div 
            key={report.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="group p-6 rounded-[24px] bg-white/[0.02] hover:bg-white/[0.04] backdrop-blur-xl border border-white/[0.05] transition-all flex items-center justify-between cursor-pointer"
          >
            <div className="flex items-center gap-5">
              <div className="w-12 h-12 rounded-xl bg-white/[0.05] flex items-center justify-center border border-white/[0.1] group-hover:border-[#D7FF3F]/30 transition-colors">
                <FileText className="w-6 h-6 text-[#A1A1AA] group-hover:text-[#D7FF3F] transition-colors" />
              </div>
              <div>
                <h3 className="text-white font-medium text-lg">{report.title}</h3>
                <p className="text-[#A1A1AA] text-sm">{report.date} • {report.size}</p>
              </div>
            </div>
            
            <button className="w-10 h-10 rounded-full flex items-center justify-center bg-white/[0.05] hover:bg-[#D7FF3F] text-white hover:text-black transition-all">
              <Download className="w-4 h-4" />
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

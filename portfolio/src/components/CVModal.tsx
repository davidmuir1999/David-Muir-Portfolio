"use client";

import { useEffect } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { X, Download, FileText, CheckCircle2 } from "lucide-react";

interface CVModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 }
  }
};

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } }
};

export function CVModal({ isOpen, onClose }: CVModalProps) {
  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", duration: 0.5, bounce: 0.3 }}
            className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-800 z-10"
          >
            <div className="flex items-center justify-between p-6 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg text-blue-600 dark:text-blue-400">
                  <FileText size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">David Muir - CV</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Updated: November 2026</p>
                </div>
              </div>
              <button 
                onClick={onClose}
                aria-label="Close CV preview"
                className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <motion.div 
              variants={staggerContainer}
              initial="hidden"
              animate="show"
              className="p-6 md:p-8 space-y-6"
            >
              <motion.div variants={fadeInUp} className="space-y-4">
                <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">Summary</h4>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                  Software engineer with five years’ experience building web applications for regulated industries, mainly fintech and pensions, with earlier work on medical devices. I work across the stack in C#/.NET, TypeScript and React, and do my best work on products where security, auditability and accessibility matter. MEng Biomedical Engineering, First Class Honours.
                </p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <motion.div variants={fadeInUp} className="space-y-3">
                  <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">Core Competencies</h4>
                  <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
                    <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-emerald-500" /> GDPR & MHRA compliance</li>
                    <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-emerald-500" /> CI/CD with Azure DevOps</li>
                    <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-emerald-500" /> RBAC, encryption & audit trails</li>
                    <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-emerald-500" /> WCAG accessibility</li>
                  </ul>
                </motion.div>
                
                <motion.div variants={fadeInUp} className="space-y-3">
                  <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">Technical Skills</h4>
                  <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
                    <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-blue-500" /> TypeScript, React, Next.js, Storybook</li>
                    <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> C#, ASP.NET Core, REST APIs</li>
                    <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-purple-500" /> Azure, Jest, Playwright, Vercel</li>
                    <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-orange-500" /> SQL Server, PostgreSQL, Cosmos DB, Prisma</li>
                  </ul>
                </motion.div>
              </div>
            </motion.div>

            <div className="p-6 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-800 flex justify-end">
              <a 
                href="/David-Muir-CV.pdf" 
                download
                className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-all active:scale-95 shadow-md shadow-blue-600/20"
              >
                <Download size={18} />
                Download Full PDF
              </a>
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
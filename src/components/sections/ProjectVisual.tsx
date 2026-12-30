import type { ProjectVisualKind } from "@/data/projects";

export default function ProjectVisual({ kind }: { kind: ProjectVisualKind }) {
  if (kind === "kodigrow") {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border border-line bg-gradient-to-br from-[#EFF4FF] via-white to-[#F5F3FF] p-5 dark:from-[#0F1B33] dark:via-[#11192B] dark:to-[#181633]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-600" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-600" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-600" />
          </div>
          <span className="rounded-full bg-blue-600/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-blue-700 dark:bg-blue-500/20 dark:text-blue-300">
            LMS · MODULE VIEW
          </span>
        </div>

        <div className="my-4 grid grid-cols-12 gap-3">
          <div className="col-span-5 space-y-2 rounded-lg border border-slate-200/80 bg-white/90 p-3 dark:border-slate-700/70 dark:bg-slate-900/70">
            <div className="font-mono text-[10px] text-slate-400 uppercase">Courses</div>
            {["Web Systems", "Data Structures", "Database Lab"].map((item, i) => (
              <div
                key={item}
                className={
                  i === 0
                    ? "rounded-md bg-blue-600 px-2.5 py-1.5 text-[11px] font-medium text-white"
                    : "rounded-md bg-slate-100 px-2.5 py-1.5 text-[11px] text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                }
              >
                {item}
              </div>
            ))}
          </div>

          <div className="col-span-7 flex flex-col justify-between rounded-lg border border-slate-200/80 bg-white/90 p-3 dark:border-slate-700/70 dark:bg-slate-900/70">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                  Module 04 Quiz
                </span>
                <span className="font-mono text-[10px] text-blue-600 dark:text-blue-400">
                  Active
                </span>
              </div>
              <div className="mt-2.5 space-y-1.5">
                <div className="h-2 w-full rounded-full bg-slate-100 dark:bg-slate-800">
                  <div className="h-2 w-4/5 rounded-full bg-gradient-brand" />
                </div>
                <div className="flex justify-between font-mono text-[10px] text-slate-400">
                  <span>Assignments</span>
                  <span>80%</span>
                </div>
              </div>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <div className="rounded-md border border-slate-200/80 p-2 dark:border-slate-700/60">
                <div className="font-mono text-[9px] text-slate-400">MATERIALS</div>
                <div className="mt-0.5 text-xs font-semibold text-slate-800 dark:text-slate-200">
                  Synced
                </div>
              </div>
              <div className="rounded-md border border-slate-200/80 p-2 dark:border-slate-700/60">
                <div className="font-mono text-[9px] text-slate-400">GRADING</div>
                <div className="mt-0.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                  Live
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between font-mono text-[10px] text-slate-500 dark:text-slate-400">
          <span>DWCL Thesis · Full Stack</span>
          <span>Next.js + Supabase</span>
        </div>
      </div>
    );
  }

  if (kind === "quantify") {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border border-line bg-gradient-to-br from-[#F0FDFA] via-white to-[#F1F5F9] p-5 dark:from-[#0B2226] dark:via-[#0F172A] dark:to-[#111827]">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-300">
            Quantify · IMS
          </span>
          <span className="rounded-full bg-teal-600/10 px-2.5 py-0.5 font-mono text-[10px] text-teal-700 dark:bg-teal-500/20 dark:text-teal-300">
            STOCK &amp; PROPOSALS
          </span>
        </div>

        <div className="my-4 space-y-2.5">
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: "Equipment", val: "Tracked" },
              { label: "Suppliers", val: "Indexed" },
              { label: "Bundles", val: "Ready" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-lg border border-slate-200/80 bg-white/90 p-2.5 dark:border-slate-700/70 dark:bg-slate-900/70"
              >
                <div className="font-mono text-[9px] text-slate-400 uppercase">{stat.label}</div>
                <div className="mt-0.5 text-xs font-semibold text-slate-900 dark:text-slate-100">
                  {stat.val}
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-lg border border-slate-200/80 bg-white/90 p-3 dark:border-slate-700/70 dark:bg-slate-900/70">
            <div className="mb-2 flex items-center justify-between font-mono text-[10px] text-slate-400">
              <span>INVENTORY FLOW</span>
              <span className="text-teal-600 dark:text-teal-400">Zod Validated</span>
            </div>
            <div className="flex items-end gap-1.5 h-14">
              {[42, 68, 54, 82, 64, 92, 76, 88].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t-sm bg-teal-500/25 dark:bg-teal-400/25"
                  style={{ height: `${h}%` }}
                >
                  <div
                    className="w-full rounded-t-sm bg-teal-600 dark:bg-teal-400"
                    style={{ height: i === 5 ? "100%" : "45%" }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between font-mono text-[10px] text-slate-500 dark:text-slate-400">
          <span>Equipment &amp; Retail</span>
          <span>Recharts · Supabase</span>
        </div>
      </div>
    );
  }

  if (kind === "uno") {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border border-line bg-gradient-to-br from-[#FFF1F2] via-white to-[#F8FAFC] p-5 dark:from-[#260D16] dark:via-[#12131F] dark:to-[#0F172A]">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] font-semibold tracking-wider text-rose-600 uppercase dark:text-rose-400">
            ROOM · SHAREABLE LINK
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-600/10 px-2.5 py-0.5 font-mono text-[10px] text-rose-700 dark:bg-rose-500/20 dark:text-rose-300">
            <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
            LIVE TABLE
          </span>
        </div>

        {/* Stylized card fan */}
        <div className="my-5 flex items-center justify-center py-2">
          <div className="relative flex items-center justify-center">
            <div className="-mr-5 -rotate-12 rounded-xl border-2 border-white bg-amber-500 px-4 py-6 text-center shadow-md dark:border-slate-800">
              <span className="font-display text-lg font-bold text-white">+4</span>
            </div>
            <div className="z-10 -translate-y-1.5 rounded-xl border-2 border-white bg-rose-600 px-5 py-7 text-center shadow-lg dark:border-slate-800">
              <span className="font-display text-2xl font-bold text-white">+10</span>
            </div>
            <div className="-ml-5 rotate-12 rounded-xl border-2 border-white bg-blue-600 px-4 py-6 text-center shadow-md dark:border-slate-800">
              <span className="font-display text-lg font-bold text-white">7</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between font-mono text-[10px] text-slate-500 dark:text-slate-400">
          <span>Bots or Multiplayer</span>
          <span>Firebase · Upstash Redis</span>
        </div>
      </div>
    );
  }

  // Digital Notarization — authoritative dark architectural schematic
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border border-slate-800 bg-gradient-to-br from-[#0A0F1C] via-[#111827] to-[#171B36] p-5 text-slate-100">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] font-medium tracking-wider text-indigo-300 uppercase">
          SC-ACCREDITED · REN
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          KYC VERIFIED
        </span>
      </div>

      <div className="my-4 grid grid-cols-12 gap-2.5">
        <div className="col-span-7 flex flex-col justify-between rounded-lg border border-slate-700/80 bg-slate-900/80 p-3">
          <div className="flex items-center justify-between font-mono text-[9px] text-slate-400">
            <span>WEBRTC SESSION</span>
            <span className="text-indigo-300">ENCRYPTED</span>
          </div>
          <div className="my-2.5 grid grid-cols-2 gap-2">
            <div className="flex h-12 flex-col items-center justify-center rounded-md border border-slate-700/70 bg-slate-800/70">
              <span className="h-3.5 w-3.5 rounded-full bg-indigo-400/80" />
              <span className="mt-1 font-mono text-[8px] text-slate-300">ENP</span>
            </div>
            <div className="flex h-12 flex-col items-center justify-center rounded-md border border-slate-700/70 bg-slate-800/70">
              <span className="h-3.5 w-3.5 rounded-full bg-blue-400/80" />
              <span className="mt-1 font-mono text-[8px] text-slate-300">SIGNATORY</span>
            </div>
          </div>
          <div className="font-mono text-[9px] text-slate-400">Live audio · video · chat</div>
        </div>

        <div className="col-span-5 flex flex-col justify-between rounded-lg border border-indigo-500/30 bg-indigo-950/40 p-3">
          <div className="font-mono text-[9px] text-indigo-300">SEAL &amp; HASH</div>
          <div className="my-2 space-y-1.5">
            <div className="h-1.5 w-full rounded bg-indigo-400/30" />
            <div className="h-1.5 w-4/5 rounded bg-indigo-400/20" />
            <div className="h-1.5 w-3/5 rounded bg-indigo-400/20" />
          </div>
          <div className="rounded bg-indigo-500/20 px-2 py-1 text-center font-mono text-[9px] text-indigo-200">
            SIGNED · ON-CHAIN
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
        <span>Quanby Solutions Inc.</span>
        <span>WebRTC · Blockchain</span>
      </div>
    </div>
  );
}

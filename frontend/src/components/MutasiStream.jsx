import { Coffee, Briefcase, Plane, ShoppingBag, Sprout, Utensils, TrendingUp } from "lucide-react";

const stream = [
  { icon: Coffee, name: "Kedai Kopi", amt: "-Rp 25.000", tag: "Makanan", neg: true },
  { icon: Briefcase, name: "Gaji Masuk", amt: "+Rp 3.000.000", tag: "Pendapatan", neg: false },
  { icon: ShoppingBag, name: "Belanja Bulanan", amt: "-Rp 450.000", tag: "Kebutuhan", neg: true },
  { icon: Plane, name: "Tiket Pesawat", amt: "-Rp 780.000", tag: "Perjalanan", neg: true },
  { icon: Sprout, name: "Bunga Deposito", amt: "+Rp 250.000", tag: "Investasi", neg: false },
  { icon: Utensils, name: "Makan Siang", amt: "-Rp 55.000", tag: "Makanan", neg: true },
  { icon: TrendingUp, name: "Top Up Deposito", amt: "-Rp 5.000.000", tag: "Investasi", neg: true },
  { icon: Coffee, name: "Kopi Sore", amt: "-Rp 18.000", tag: "Makanan", neg: true },
];

export const MutasiStream = () => (
  <div className="muta-col absolute left-1/2 top-1/2 -translate-x-1/2 z-40 w-[280px] md:w-[340px] flex flex-col gap-3 opacity-0 pointer-events-none">
    {stream.map((t, i) => (
      <div key={i} className="glass rounded-2xl px-4 py-3 flex items-center gap-3" style={{ transform: `rotate(${i % 2 ? 1.5 : -1.5}deg)` }}>
        <div className="w-9 h-9 rounded-xl bg-[#2b3f87]/10 flex items-center justify-center shrink-0">
          <t.icon size={15} className="text-[#2b3f87]" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-slate-800 truncate">{t.name}</p>
          <p className="text-[10px] text-slate-500">{t.tag}</p>
        </div>
        <p className={`font-mono-num text-sm font-bold ${t.neg ? "text-slate-700" : "text-emerald-600"}`}>{t.amt}</p>
      </div>
    ))}
  </div>
);

const folders = [
  { label: "Makanan", color: "#f97316", bg: "bg-orange-100" },
  { label: "Investasi", color: "#00a854", bg: "bg-emerald-100" },
  { label: "Perjalanan", color: "#0ea5e9", bg: "bg-sky-100" },
];

export const MutasiFolders = () => (
  <div className="relative mt-6">
    <div className="flex gap-3">
      {folders.map((f) => (
        <div key={f.label} className={`muta-folder flex-1 rounded-2xl ${f.bg} p-3 text-center border-2`} style={{ borderColor: f.color }}>
          <svg viewBox="0 0 40 30" className="w-8 h-6 mx-auto mb-1">
            <path d="M2 8 a3 3 0 0 1 3-3 h9 l4 4 h17 a3 3 0 0 1 3 3 v13 a3 3 0 0 1-3 3 H5 a3 3 0 0 1-3-3 Z" fill={f.color} />
          </svg>
          <p className="text-[10px] font-bold" style={{ color: f.color }}>{f.label}</p>
        </div>
      ))}
    </div>
    {folders.map((f, i) => (
      <span
        key={f.label}
        className="muta-tag absolute text-[10px] font-bold px-2.5 py-1 rounded-full text-white shadow-md"
        style={{ background: f.color, left: `${8 + i * 30}%`, top: -46 }}
        data-tx="0"
        data-ty="52"
      >
        {f.label}
      </span>
    ))}
  </div>
);

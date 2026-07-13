import { DoveLogo } from "@/components/DoveLogo";
import { ReceiptText, Bell, Landmark, Sprout, Vault, Coffee, Briefcase, Plane, ShoppingBag } from "lucide-react";

const services = ["Simabrur", "Simapan", "Simantap", "Siloka", "Deposito"];

const DashboardScreen = () => (
  <div className="ps-dash absolute inset-0 bg-slate-50 p-4 flex flex-col gap-3">
    <div className="flex items-center justify-between pt-2">
      <div>
        <p className="text-[10px] text-slate-500">Selamat Pagi 👋</p>
        <p className="text-[13px] font-bold text-[#2b3f87] font-display">PT BPR BANGUNARTA</p>
      </div>
      <div className="flex items-center gap-2">
        <div className="relative w-7 h-7 rounded-full bg-white shadow flex items-center justify-center">
          <Bell size={13} className="text-[#2b3f87]" />
          <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full" />
        </div>
        <DoveLogo size={28} />
      </div>
    </div>
    <div className="rounded-2xl bg-gradient-to-br from-[#2b3f87] to-[#1d2b5c] p-4 text-white shadow-lg">
      <div className="flex justify-between items-center">
        <p className="text-[10px] opacity-80">Saldo Rekening</p>
        <span className="text-[8px] bg-white/20 px-2 py-0.5 rounded-full">Tabungan Simapan</span>
      </div>
      <p className="phone-balance font-mono-num text-xl font-bold mt-2">Rp 100.000.000</p>
      <div className="flex justify-between items-end mt-3 pt-2 border-t border-white/15">
        <div>
          <p className="text-[9px] font-semibold">BPR BANGUNARTA</p>
          <p className="text-[8px] opacity-70 tracking-widest">01.101.000001</p>
        </div>
        <span className="text-[8px] bg-white/15 px-2 py-1 rounded tracking-[0.2em]">SIMBO</span>
      </div>
    </div>
    <div className="rounded-2xl bg-white p-3 shadow-sm flex flex-col items-center">
      <div className="w-9 h-9 rounded-xl bg-indigo-50 flex items-center justify-center">
        <ReceiptText size={16} className="text-[#2b3f87]" />
      </div>
      <p className="text-[10px] mt-1 font-medium">Mutasi</p>
    </div>
    <div>
      <p className="text-[11px] font-bold mb-2">Layanan Kami</p>
      <div className="grid grid-cols-4 gap-2">
        {services.map((s) => (
          <div key={s} className="flex flex-col items-center gap-1">
            <div className="w-9 h-9 rounded-xl bg-white shadow-sm flex items-center justify-center">
              <Landmark size={13} className="text-[#2b3f87]" />
            </div>
            <p className="text-[8px] text-slate-600">{s}</p>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const tenors = ["1", "3", "6", "12"];

const DepositoScreen = () => (
  <div className="ps-depo absolute inset-0 bg-slate-50 p-4 flex flex-col gap-3 opacity-0">
    <div className="flex items-center gap-2 pt-2">
      <div className="w-7 h-7 rounded-lg bg-indigo-50 flex items-center justify-center">
        <Vault size={14} className="text-[#2b3f87]" />
      </div>
      <p className="text-[13px] font-bold text-[#2b3f87] font-display">Deposito</p>
    </div>
    <div className="rounded-2xl bg-gradient-to-br from-[#2b3f87] to-[#1d2b5c] p-4 text-white shadow-lg">
      <div className="flex justify-between items-center">
        <p className="text-[10px] opacity-80">Pokok Deposito</p>
        <span className="text-[8px] bg-[#00e676]/20 text-[#69f0ae] px-2 py-0.5 rounded-full font-bold">6% p.a.</span>
      </div>
      <p className="font-mono-num text-xl font-bold mt-2">Rp 50.000.000</p>
      <div className="flex items-center gap-1.5 mt-3 pt-2 border-t border-white/15">
        <Sprout size={11} className="text-[#00e676]" />
        <p className="text-[8px] opacity-80">Dijamin Lembaga Penjamin Simpanan (LPS)</p>
      </div>
    </div>
    <div>
      <p className="text-[10px] font-bold text-slate-700 mb-1.5">Pilih Tenor</p>
      <div className="flex gap-1.5">
        {tenors.map((t) => (
          <div
            key={t}
            className={`flex-1 rounded-xl py-1.5 text-center text-[9px] font-bold ${
              t === "12" ? "bg-[#2b3f87] text-white shadow" : "bg-white text-slate-500 shadow-sm"
            }`}
          >
            {t} bln
          </div>
        ))}
      </div>
    </div>
    <div className="rounded-2xl bg-white p-3 shadow-sm flex-1">
      <div className="flex justify-between items-center mb-2">
        <p className="text-[9px] font-bold text-slate-700">Proyeksi Bunga</p>
        <p className="font-mono-num text-[9px] font-bold text-emerald-600">+Rp 3.000.000</p>
      </div>
      <div className="flex items-end gap-1 h-16">
        {[20, 28, 36, 44, 52, 58, 64, 70, 76, 82, 90, 100].map((h, i) => (
          <div key={i} className="flex-1 rounded-t bg-gradient-to-t from-[#2b3f87] to-[#00e676]" style={{ height: `${h}%` }} />
        ))}
      </div>
      <div className="flex justify-between mt-1 text-[7px] text-slate-400">
        <span>1 bln</span>
        <span>12 bln</span>
      </div>
    </div>
    <div className="rounded-xl bg-indigo-50 px-3 py-2 flex items-center justify-between">
      <p className="text-[9px] text-slate-600">Total saat jatuh tempo</p>
      <p className="font-mono-num text-[10px] font-bold text-[#2b3f87]">Rp 53.000.000</p>
    </div>
  </div>
);

const txns = [
  { icon: Coffee, name: "Kopi Kenangan", amt: "-Rp 25.000", neg: true },
  { icon: Briefcase, name: "Gaji Masuk", amt: "+Rp 3.000.000", neg: false },
  { icon: ShoppingBag, name: "Belanja Bulanan", amt: "-Rp 450.000", neg: true },
  { icon: Plane, name: "Tiket Perjalanan", amt: "-Rp 780.000", neg: true },
  { icon: Sprout, name: "Bunga Deposito", amt: "+Rp 250.000", neg: false },
];

const MutasiScreen = () => (
  <div className="ps-muta absolute inset-0 bg-slate-50 p-4 flex flex-col gap-2 opacity-0">
    <div className="flex items-center gap-2 pt-2 mb-1">
      <ReceiptText size={15} className="text-[#2b3f87]" />
      <p className="text-[13px] font-bold text-[#2b3f87] font-display">Mutasi Rekening</p>
    </div>
    {txns.map((t) => (
      <div key={t.name} className="rounded-xl bg-white p-2.5 shadow-sm flex items-center gap-2">
        <div className="w-7 h-7 rounded-lg bg-indigo-50 flex items-center justify-center shrink-0">
          <t.icon size={12} className="text-[#2b3f87]" />
        </div>
        <p className="text-[9px] font-medium flex-1">{t.name}</p>
        <p className={`font-mono-num text-[9px] font-bold ${t.neg ? "text-slate-700" : "text-emerald-600"}`}>{t.amt}</p>
      </div>
    ))}
  </div>
);

export const PhoneMockup = ({ dim = true }) => (
  <div
    className="relative w-[260px] h-[540px] md:w-[300px] md:h-[620px] rounded-[3rem] border-[10px] border-slate-900 bg-slate-900 shadow-[0_40px_80px_-20px_rgba(29,43,92,0.5)] overflow-hidden"
    data-testid="phone-mockup"
  >
    <div className="absolute top-2 left-1/2 -translate-x-1/2 w-20 h-5 bg-slate-900 rounded-full z-30" />
    <div className="relative w-full h-full rounded-[2.4rem] overflow-hidden bg-white">
      <DashboardScreen />
      <DepositoScreen />
      <MutasiScreen />
      {dim && <div className="screen-off absolute inset-0 bg-slate-950/85 z-20 pointer-events-none" />}
    </div>
  </div>
);

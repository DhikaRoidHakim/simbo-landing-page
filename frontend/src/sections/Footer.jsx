import { ShieldCheck, Landmark } from "lucide-react";
import { DoveLogo } from "@/components/DoveLogo";

export default function Footer() {
  return (
    <footer className="bg-[#1d2b5c] text-white" data-testid="footer">
      <div className="max-w-6xl mx-auto px-6 md:px-12 py-14">
        <div className="flex flex-col md:flex-row justify-between gap-10">
          <div className="max-w-sm">
            <div className="flex items-center gap-3 mb-4">
              <DoveLogo size={40} />
              <div>
                <p className="font-display font-bold tracking-wide">SIMBO</p>
                <p className="text-[10px] text-blue-200/70">Simpanan Bangunarta Online · v1.5.0</p>
              </div>
            </div>
            <p className="text-sm text-blue-100/70 leading-relaxed">
              PT BPR Bangunarta — melayani simpanan, deposito, dan layanan perbankan rakyat yang aman dan terpercaya.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3 border border-white/25 rounded-xl px-4 py-3" data-testid="badge-ojk">
              <Landmark size={18} className="text-[#00e676] shrink-0" />
              <p className="text-xs text-blue-100/90 leading-snug">Berizin dan diawasi oleh<br /><span className="font-bold text-white">Otoritas Jasa Keuangan (OJK)</span></p>
            </div>
            <div className="flex items-center gap-3 border border-white/25 rounded-xl px-4 py-3" data-testid="badge-lps">
              <ShieldCheck size={18} className="text-[#00e676] shrink-0" />
              <p className="text-xs text-blue-100/90 leading-snug">Peserta penjaminan<br /><span className="font-bold text-white">Lembaga Penjamin Simpanan (LPS)</span></p>
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 mt-10 pt-6 flex flex-col md:flex-row justify-between gap-2 text-xs text-blue-200/60">
          <p>© 2026 PT BPR Bangunarta. Seluruh hak cipta dilindungi.</p>
          <p>Simbo: Kekayaan Anda, Lebih Sederhana.</p>
        </div>
      </div>
    </footer>
  );
}

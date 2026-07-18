import { motion } from 'framer-motion';
import { DoveLogo } from '@/components/DoveLogo';

export const Navbar = () => (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 md:px-12 py-4">
        <div className="glass rounded-full px-5 py-2.5 flex items-center justify-between max-w-6xl mx-auto">
            <div className="flex items-center gap-3" data-testid="navbar-logo">
                <DoveLogo size={34} />
                <div className="leading-tight">
                    <p className="font-display font-bold text-[#2b3f87] tracking-wide">SIMBO</p>
                    <p className="text-[9px] text-slate-500 -mt-0.5">Simpanan Bangunarta Online</p>
                </div>
            </div>
            <motion.a
                href="#unduh"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-[#2b3f87] text-white text-sm font-semibold px-5 py-2 rounded-full hover:bg-[#3b52a3] transition-colors"
                data-testid="navbar-download-btn"
            >
                Unduh Aplikasi
            </motion.a>
        </div>
    </nav>
);

import { BsArrowUpRight, BsStars } from 'react-icons/bs';

function Footer() {
    return (
        <footer className="relative isolate overflow-hidden border-t border-white/[0.08] bg-[#090a12] px-5 py-8 text-white sm:px-8">
            <div className="pointer-events-none absolute -bottom-32 left-1/3 h-56 w-56 rounded-full bg-violet-600/15 blur-[90px]" />
            <div className="relative mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 sm:flex-row">
                <div className="flex items-center gap-3 text-center sm:text-left">
                    <span className="grid h-10 w-10 place-items-center rounded-xl border border-fuchsia-300/20 bg-fuchsia-400/10 text-fuchsia-200">
                        <BsStars className="text-lg" />
                    </span>
                    <span>
                        <span className="block text-sm font-semibold tracking-wide">Make room for what matters.</span>
                        <span className="mt-1 block text-xs text-slate-500">GABENA · Your time, your orbit.</span>
                    </span>
                </div>
                <a href="#top" className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-slate-300 transition duration-300 hover:border-fuchsia-300/40 hover:bg-fuchsia-400/10 hover:text-white">
                    Back to top
                    <BsArrowUpRight className="transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
            </div>
            <div className="relative mx-auto mt-7 max-w-7xl border-t border-white/[0.07] pt-4 text-center text-[11px] tracking-wide text-slate-600 sm:text-left">
                © {new Date().getFullYear()} GABENA. Built for brighter days.
            </div>
        </footer>
    );
}

export default Footer;
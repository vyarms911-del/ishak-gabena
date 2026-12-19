import { BsArrowUpRight, BsStars } from 'react-icons/bs';

function Footer() {
    return (
        <footer className="border-t border-[#e7ebe3] bg-white/70 px-5 py-7 text-[#526258] sm:px-8">
            <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 sm:flex-row">
                <div className="flex items-center gap-3 text-center sm:text-left">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#edf4eb] text-[#5b8966]">
                        <BsStars className="text-lg" />
                    </span>
                    <span>
                        <span className="block text-sm font-semibold tracking-wide text-[#3d5144]">Make room for what matters.</span>
                        <span className="mt-1 block text-xs text-[#99a49b]">GABENA · Plan with ease.</span>
                    </span>
                </div>
                <a href="#top" className="group inline-flex items-center gap-2 rounded-full border border-[#e4e9e1] bg-white px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#758279] transition hover:border-[#cbdacb] hover:bg-[#f4f7f2] hover:text-[#42674c]">
                    Back to top
                    <BsArrowUpRight className="transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
            </div>
            <div className="mx-auto mt-6 max-w-7xl border-t border-[#edf0eb] pt-4 text-center text-[11px] tracking-wide text-[#a0aaa2] sm:text-left">
                © {new Date().getFullYear()} GABENA. Built for brighter days.
            </div>
        </footer>
    );
}

export default Footer;
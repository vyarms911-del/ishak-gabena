import { BsCalendar3, BsCalendar4Week } from 'react-icons/bs';
import { IoTodayOutline } from 'react-icons/io5';

function Headers() {
    return (
        <header id="top" className="relative isolate overflow-hidden border-b border-white/[0.08] bg-[#090a12]/90 px-5 py-5 text-white backdrop-blur-2xl sm:px-8">
            <div className="pointer-events-none absolute -left-24 -top-40 h-80 w-80 rounded-full bg-fuchsia-600/20 blur-[100px]" />
            <div className="pointer-events-none absolute -right-20 -top-40 h-80 w-80 rounded-full bg-cyan-400/15 blur-[100px]" />
            <div className="relative mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 sm:flex-row">
                <a href="#top" className="group flex items-center gap-3">
                    <span className="relative grid h-11 w-11 place-items-center rounded-2xl border border-white/15 bg-gradient-to-br from-fuchsia-500/30 to-cyan-400/20 shadow-lg shadow-fuchsia-500/10">
                        <BsCalendar3 className="text-xl text-white transition duration-300 group-hover:rotate-[-8deg] group-hover:scale-110" />
                        <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full border-2 border-[#090a12] bg-cyan-300 shadow-[0_0_14px_2px_rgba(103,232,249,0.8)]" />
                    </span>
                    <span>
                        <span className="block text-sm font-black tracking-[0.24em]">GABENA</span>
                        <span className="mt-0.5 block text-[10px] font-medium uppercase tracking-[0.2em] text-slate-400">Time, in your orbit</span>
                    </span>
                </a>

                <nav aria-label="Calendar views" className="flex max-w-full items-center gap-1 overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.045] p-1.5 shadow-2xl shadow-black/30 backdrop-blur-xl">
                    <a className="shrink-0 rounded-xl bg-gradient-to-r from-fuchsia-500 via-violet-500 to-indigo-500 px-5 py-3 text-sm font-semibold tracking-wide text-white shadow-lg shadow-fuchsia-500/25 transition duration-300 hover:-translate-y-0.5 hover:brightness-110" href="#">
                        Main
                    </a>
                    <a className="group flex shrink-0 items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium text-slate-300 transition duration-300 hover:bg-white/10 hover:text-white" href="#">
                        <BsCalendar3 className="text-lg text-fuchsia-300 transition duration-300 group-hover:rotate-[-8deg] group-hover:scale-110" />
                        <span>Month</span>
                    </a>
                    <a className="group flex shrink-0 items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium text-slate-300 transition duration-300 hover:bg-white/10 hover:text-white" href="#">
                        <BsCalendar4Week className="text-lg text-cyan-300 transition duration-300 group-hover:scale-110" />
                        <span>Week</span>
                    </a>
                    <a className="group flex shrink-0 items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium text-slate-300 transition duration-300 hover:bg-white/10 hover:text-white" href="#">
                        <IoTodayOutline className="text-lg text-amber-300 transition duration-300 group-hover:scale-110" />
                        <span>Day</span>
                    </a>
                </nav>
            </div>
        </header>
    );
}

export default Headers;

import { BsCalendar3, BsCalendar4Week } from 'react-icons/bs'
import { IoTodayOutline } from 'react-icons/io5'

function Headers() {
  return (
    <header id="top" className="sticky top-0 z-30 border-b border-[#e9ede6] bg-[#f7f8f4]/90 px-5 backdrop-blur-xl sm:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 py-4 sm:flex-row">
        <a href="#top" className="group flex items-center gap-3" aria-label="Gabena home">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[#477b58] text-white shadow-lg shadow-[#477b58]/20 transition group-hover:-rotate-3 group-hover:scale-105">
            <BsCalendar3 className="text-xl" aria-hidden="true" />
          </span>
          <span>
            <span className="block text-sm font-bold tracking-[0.18em] text-[#2c4334]">GABENA</span>
            <span className="mt-0.5 block text-[10px] font-medium uppercase tracking-[0.15em] text-[#95a197]">Plan with ease</span>
          </span>
        </a>

        <nav aria-label="Calendar views" className="flex max-w-full items-center gap-1 overflow-x-auto rounded-2xl border border-[#e7ebe3] bg-white/80 p-1.5 shadow-sm">
          <a className="shrink-0 rounded-xl bg-[#477b58] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#3c6b4c]" href="#top">
            Overview
          </a>
          <a className="group flex shrink-0 items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium text-[#748178] transition hover:bg-[#f1f5ef] hover:text-[#355743] sm:px-4" href="#calendar">
            <BsCalendar3 className="text-base text-[#70977a] transition group-hover:scale-110" aria-hidden="true" />
            <span>Month</span>
          </a>
          <a className="group flex shrink-0 items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium text-[#748178] transition hover:bg-[#f1f5ef] hover:text-[#355743] sm:px-4" href="#calendar">
            <BsCalendar4Week className="text-base text-[#70977a] transition group-hover:scale-110" aria-hidden="true" />
            <span>Week</span>
          </a>
          <a className="group flex shrink-0 items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium text-[#748178] transition hover:bg-[#f1f5ef] hover:text-[#355743] sm:px-4" href="#calendar">
            <IoTodayOutline className="text-base text-[#70977a] transition group-hover:scale-110" aria-hidden="true" />
            <span>Day</span>
          </a>
        </nav>
      </div>
    </header>
  )
}

export default Headers

import { BsCalendar3, BsCheck2, BsSun } from 'react-icons/bs'
import Footer from './components/Footer.jsx'
import Headers from './components/Headers.jsx'
import Main from './components/Main.jsx'

function getWeekDays() {
  const today = new Date()
  const monday = new Date(today)
  monday.setDate(today.getDate() - ((today.getDay() + 6) % 7))

  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(monday)
    date.setDate(monday.getDate() + index)

    return {
      day: date.toLocaleDateString('en-US', { weekday: 'narrow' }),
      date: date.getDate(),
      active: date.toDateString() === today.toDateString(),
    }
  })
}

function App() {
  const weekDays = getWeekDays()

  return (
    <div className="relative min-h-screen bg-[#f7f8f4] text-[#24352c]">
      <Headers />
      <main className="relative mx-auto grid min-h-[calc(100vh-180px)] w-full max-w-7xl items-center gap-14 px-5 py-16 sm:px-8 lg:grid-cols-[1fr_0.9fr] lg:gap-20 lg:py-24">
        <div className="pointer-events-none absolute -left-48 top-24 h-96 w-96 rounded-full bg-[#dcebdd] blur-3xl" />
        <section className="relative">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#dce6da] bg-white/80 px-4 py-2 text-xs font-semibold tracking-wide text-[#4c755d] shadow-sm">
            <BsSun aria-hidden="true" />
            A calmer way to plan
          </div>
          <h1 className="max-w-2xl text-5xl font-semibold leading-[1.05] tracking-[-0.055em] text-[#23372b] sm:text-6xl lg:text-7xl">
            Make time for what matters.
          </h1>
          <p className="mt-7 max-w-xl text-base leading-8 text-[#718078] sm:text-lg">
            Keep your plans in one place, find a little more breathing room, and make each day feel like your own.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-2 text-sm font-medium text-[#52645a]">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-[#e2eee3] text-[#45835c]">
                <BsCheck2 aria-hidden="true" />
              </span>
              Simple, thoughtful planning
            </span>
          </div>
        </section>

        <section
          id="calendar"
          aria-label="Calendar preview"
          className="relative mx-auto w-full max-w-xl rounded-[2rem] border border-[#e7ebe3] bg-white p-5 shadow-[0_28px_80px_-40px_rgba(47,73,55,0.28)] sm:p-8"
        >
          <div className="mb-8 flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8b9b8e]">Your calendar</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#26392e]">A week in view</h2>
            </div>
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#edf4eb] text-[#4d805c]">
              <BsCalendar3 className="text-xl" aria-hidden="true" />
            </span>
          </div>

          <div className="mb-6 flex items-center justify-between">
            <span className="text-sm font-semibold text-[#405348]">Your upcoming days</span>
            <span className="rounded-full bg-[#f4f6f1] px-3 py-1.5 text-xs font-medium text-[#839087]">This week</span>
          </div>

          <div className="grid grid-cols-7 gap-2">
            {weekDays.map(({ day, date, active }) => (
              <div key={`${day}-${date}`} className="flex flex-col items-center gap-2">
                <span className="text-[11px] font-semibold uppercase text-[#a2ada4]">{day}</span>
                <span
                  className={`grid h-10 w-10 place-items-center rounded-full text-sm font-semibold ${
                    active ? 'bg-[#477b58] text-white shadow-md shadow-[#477b58]/20' : 'text-[#506057]'
                  }`}
                >
                  {date}
                </span>
              </div>
            ))}
          </div>

          <div className="my-7 h-px bg-[#edf0eb]" />
          <div className="rounded-2xl bg-[#f5f8f3] p-4 sm:p-5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8b9b8e]">A little reminder</p>
                <p className="mt-2 font-semibold text-[#3d5444]">Leave space for yourself.</p>
              </div>
              <span className="h-10 w-1.5 rounded-full bg-[#a7c7a6]" />
            </div>
          </div>
          <p className="mt-5 text-center text-xs text-[#9aa69c]">Your plans, with room to breathe.</p>
        </section>
      </main>
      <Main />
      <Footer />
    </div>
  )
}

export default App

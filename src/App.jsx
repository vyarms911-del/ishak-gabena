import Headers from './components/Headers.jsx'
import Footer from './components/Footer.jsx'

function App() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-[#080910] text-white selection:bg-fuchsia-400/30">
      <Headers title="Header" />
      <main className="relative isolate flex flex-1 items-center justify-center overflow-hidden px-5 py-24 sm:px-8 sm:py-32">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_45%,rgba(124,58,237,0.14),transparent_58%)]" />
        <div className="pointer-events-none absolute inset-0 -z-10 opacity-[0.12] [background-image:linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:52px_52px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
        <section className="relative w-full max-w-4xl rounded-[2rem] border border-white/10 bg-white/[0.035] px-6 py-16 text-center shadow-[0_30px_120px_-40px_rgba(139,92,246,0.35)] backdrop-blur-sm sm:px-12 sm:py-24">
          <div className="pointer-events-none absolute -inset-px -z-10 rounded-[2rem] bg-gradient-to-br from-fuchsia-400/10 via-transparent to-cyan-300/10" />
          <span className="mb-7 inline-flex items-center gap-2 rounded-full border border-cyan-200/15 bg-cyan-200/[0.06] px-4 py-2 text-[10px] font-bold uppercase tracking-[0.28em] text-cyan-100/80">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-300 shadow-[0_0_12px_2px_rgba(103,232,249,0.75)]" />
            Your next chapter starts now
          </span>
          <h1 className="bg-gradient-to-b from-white via-white to-slate-400 bg-clip-text text-4xl font-black leading-tight tracking-tight text-transparent sm:text-6xl">
            Підтримати Нетаьяху
          </h1>
          <div className="mx-auto mt-8 h-px w-32 bg-gradient-to-r from-transparent via-fuchsia-300/70 to-transparent" />
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default App;
export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <p className="mb-4 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-2 text-sm text-indigo-300">
          🇮🇳 Built for Every Indian Student
        </p>

        <h1 className="max-w-4xl text-5xl font-extrabold leading-tight md:text-7xl">
          Meet <span className="text-indigo-400">NovaQ</span>
        </h1>

        <p className="mt-6 max-w-2xl text-lg text-slate-300">
          Your AI mentor that helps you recover, switch careers, grow your
          skills, and become placement ready—one day at a time.
        </p>

        <div className="mt-10 flex gap-4">
          <button className="rounded-xl bg-indigo-600 px-6 py-3 font-semibold hover:bg-indigo-500">
            Get Started
          </button>

          <button className="rounded-xl border border-slate-600 px-6 py-3 font-semibold hover:border-indigo-400">
            Explore Journeys
          </button>
        </div>
      </section>
    </main>
  );
}
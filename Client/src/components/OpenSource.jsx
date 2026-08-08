import React, { useState } from 'react'

const OpenSource = () => {
  const [copied, setCopied] = useState(false)
  const codeSnippet = `git clone https://github.com/openride/openride.git\ncd openride\ndocker compose up -d`

  const handleCopy = () => {
    navigator.clipboard.writeText(codeSnippet)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const features = [
    'Fully Open Source (MIT License)',
    'API-First Architecture',
    'Docker & Kubernetes Ready',
    'Modular & Extensible Core',
    'Fully Customizable UI & Workflows',
    'Plugin-Friendly Ecosystem',
  ]

  return (
    <section id="docs" className="py-20 md:py-28 bg-navy-950 text-white relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column: Text & Features */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/20 text-accent text-xs font-semibold uppercase tracking-wider mb-4 border border-accent/30">
              ⚡ Open Source Ecosystem
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
              Built for developers. <br />
              <span className="text-accent">Open for everyone.</span>
            </h2>

            <p className="mt-4 text-slate-300 text-base sm:text-lg leading-relaxed">
              OpenRide is engineered as a modern, API-driven car rental platform that you can self-host, customize, and extend without vendor lock-in.
            </p>

            {/* Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-8">
              {features.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2.5">
                  <svg className="w-5 h-5 text-accent shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-sm font-medium text-slate-200">{item}</span>
                </div>
              ))}
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap items-center gap-4 mt-10">
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="px-6 py-3.5 bg-accent hover:bg-accent-hover text-white font-semibold text-sm rounded-xl transition-all shadow-lg flex items-center gap-2"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
                View on GitHub
              </a>

              <a
                href="#docs"
                className="px-6 py-3.5 bg-slate-800 hover:bg-slate-700 text-white font-semibold text-sm rounded-xl border border-slate-700 transition-all flex items-center gap-2"
              >
                Read Documentation
              </a>
            </div>
          </div>

          {/* Right Column: Terminal UI */}
          <div className="bg-slate-900 rounded-2xl border border-slate-800 shadow-2xl overflow-hidden">
            {/* Terminal Header */}
            <div className="px-4 py-3 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
                <span className="w-3 h-3 rounded-full bg-green-500/80 inline-block" />
                <span className="ml-2 text-xs font-mono text-slate-400">bash — openride quickstart</span>
              </div>
              <button
                onClick={handleCopy}
                className="text-xs font-mono text-slate-400 hover:text-accent transition-colors flex items-center gap-1 cursor-pointer"
              >
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>

            {/* Terminal Body */}
            <div className="p-6 font-mono text-sm leading-relaxed text-slate-200 space-y-3">
              <div>
                <span className="text-accent font-bold">$ </span>
                <span>git clone https://github.com/openride/openride.git</span>
              </div>
              <div>
                <span className="text-accent font-bold">$ </span>
                <span>cd openride</span>
              </div>
              <div>
                <span className="text-accent font-bold">$ </span>
                <span>docker compose up -d</span>
              </div>

              {/* Fake Log Outputs */}
              <div className="pt-3 text-xs text-slate-500 space-y-1">
                <p>✔ Container openride-db       Started</p>
                <p>✔ Container openride-backend  Started</p>
                <p>✔ Container openride-frontend Started</p>
                <p className="text-emerald-400 font-semibold pt-1">
                  🚀 OpenRide live at http://localhost:3000
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default OpenSource

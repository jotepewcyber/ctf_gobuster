'use client';

import { useState } from 'react';
// /admin/secret/dashboard
const story = `The old archivist, Mr. Hendricks, had worked at Meridian Corp for thirty years.
He remembered the days before the internet, when filing cabinets held every secret.
Now, secrets lived in servers — and servers, he mused, were far less careful.

It was a Tuesday when the intern, Ava, stumbled upon something odd.
She had been poking around the company's new employee portal, the one launched
hastily last quarter. The dashboard looked polished enough. Login page, profile
section, the usual. But Ava was curious by nature.

"What happens," she typed into her browser, "if I just... ask nicely?"

She modified the URL. Instead of /api/employee/me, she typed /api/employee/list.

The server thought for a moment.

Then it answered.

No authentication check. No permission gate. Just... data. Hundreds of employee
records, laid bare — names, roles, salaries, dates of birth. Everything the company
had promised to protect, handed over without so much as a password prompt.

Ava sat back in her chair. The building hummed around her. Somewhere above her,
Mr. Hendricks was locking his filing cabinet with a small brass key.

She opened a new tab and typed a note to the security team:

   "You left a door open. I walked in. Others might not be so polite."

The endpoint had no lock. It never asked who was knocking.
And it gave everything to anyone who knocked at the right address.`;

export default function PuzzlePage() {
  const [showTask, setShowTask] = useState(false);

  const obj: {k:string;v:string}[] = [
  { k: 'CATEGORY', v: 'WEB' },
  { k: 'DIFFICULTY', v: 'EASY' },
  { k: 'POINTS', v: '100 pts' },
  { k: 'AUTHOR', v: 'NITM CTF' }
];

  return (
    <main className="min-h-screen bg-[#030508] text-[#c8d6e8]  relative overflow-x-hidden">

      {/* ── HEADER ── */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#030508]/90 px-6 py-3 flex items-center justify-between">
        <div className="text-md font-bold tracking-widest italic text-white">
          CTF<span className="text-cyan-400">@</span>NITM_2026
        </div>
        <div className="hidden lg:flex items-center gap-2 text-[10px] text-white/50 tracking-widest">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse inline-block" />
          CHALLENGE — WEB / 03
        </div>
      </header>

      {/* ── TOP BAR: Task (left) + Download (right) ── */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-8 flex items-start justify-between gap-6 flex-wrap">
<h2 className="text-5xl font-bold text-white">The Open Door</h2>
      
<div className="flex justify-end w-full p-4">

        <a href='/wordlist.txt' download className='bg-blue-600 text-white px-4 py-2 rounded-lg align-center'>
        <button className="flex items-center gap-2 ">
        Download wordlist
        </button>
        </a>

  
</div>
      </div>

      {/* ── MAIN CONTENT ── */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-10 pb-16 flex gap-10 flex-col lg:flex-row">

        {/* Story — left/center */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-6">
            {/* <div className="w-6 h-px bg-green-400" /> */}
            
            <span className="text-md text-green-400 tracking-[0.3em]">CHALLENGE NARRATIVE</span>
          </div>

          {/* <h2 className="text-xl font-bold text-white tracking-wider mb-2">
            The Open Door
          </h2> */}
          <p className="text-[10px] text-white/60 tracking-widest mb-8">
            A STORY ABOUT MERIDIAN CORP — READ CAREFULLY
          </p>

          {/* Story text */}
          <div className="border border-white/10 bg-[#080d14] p-7 relative">
           
            {story.split('\n\n').map((para, i) => (
              <p key={i} className={`text-sm leading-loose mb-5 last:mb-0
                ${para.includes('/api/') || para.includes('endpoint') || para.includes('URL')
                  ? 'text-cyan-300/90'
                  : 'text-white/55'
                }`}
              >
                {para}
              </p>
            ))}
          </div>

          {/* Hint strip */}
          <div className="mt-5 border-l-2 border-yellow-400/60 bg-yellow-400/5 px-5 py-3 flex items-start gap-3">
            <span className="text-yellow-400 text-sm mt-0.5">⚠</span>
            <p className="text-[11px] text-yellow-400/80 leading-relaxed tracking-wide">
              Something in this story is more than fiction. The endpoint Ava found — does it exist here too?
              Probe carefully. The flag is behind the door she opened.
            </p>
          </div>
        </div>

        {/* Image placeholder — right */}
        <div className="lg:w-72 xl:w-80 shrink-0 flex flex-col gap-4">
         

          {/* Image slot */}
          <div className="border border-white/10 bg-[#080d14] aspect-4/3 relative flex flex-col items-center justify-center group hover:border-cyan-400/30 transition-colors">
           

            <img src="/ship.jpg" alt="Challenge dashboard screenshot" className="max-w-full max-h-full object-contain" />
          </div>

          {/* Caption */}
          <p className="text-[10px] text-white/20 tracking-wider text-center">
            FIG 1.0 — CTF_NITM PORTAL
          </p>

          {/* Side info card */}
         

          <div className="border border-white/10 bg-[#080d14] p-4 mt-2">
            <p className="text-[10px] text-cyan-400 tracking-widest mb-3">// CHALLENGE INFO</p>
            <div className="space-y-2 text-[11px]">

 

              {obj.map((r) => (
                <div key={r.k} className="flex justify-between">
                  <span className="text-white/30 tracking-wider">{r.k}</span>
                  <span className="text-white">{r.v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
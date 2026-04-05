'use client';

import { useState,useEffect } from 'react';

export default function WandererPage() {
  const [showFlag, setShowFlag] = useState(false);
  const [flag, setFlag] = useState('');
  // const flag=await fetch('/api/flag').then(res => res.json()).then(data => data.flag);
useEffect(()=>{
  async function fetchFlag(){
    const response = await fetch('/api/flag');
    const data = await response.json();
    setFlag(data.flag);
  }
   
  fetchFlag();
},[])
  return (
    <main className="min-h-screen bg-amber-50 font-sans relative overflow-x-hidden">

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-amber-200 bg-white/90 px-6 py-3 flex items-center justify-between">
        <div className="font-black text-gray-800 tracking-tight">
          CTF<span className="text-amber-500">@</span>NITM_2026
        </div>
        <div className="text-xs text-gray-400 tracking-widest hidden lg:block">
          CHALLENGE — WEB / 03
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-6 py-12">

        {/* Image slot */}
        <div className="w-full aspect-video bg-amber-100 border-2 rounded-2xl mb-10 flex flex-col items-center justify-center relative overflow-hidden">
          {/* Replace with your image */}
          <img src="/steghide_encrypted.jpeg" alt="The Wanderer" className="w-full h-full object-cover rounded-2xl" />
          {/* <svg className="w-14 h-14 text-amber-300 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"> */}
            {/* <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} */}
              {/* d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /> */}
          {/* </svg> */}
          {/* <p className="text-amber-300 text-xs tracking-widest">PLACE IMAGE HERE</p> */}
        </div>

        {/* Title */}
        <div className="mb-2">
          <span className="text-xs font-bold text-amber-500 tracking-widest">THE WANDERER'S TALE</span>
        </div>
        <h1 className="text-3xl font-black text-gray-800 leading-tight mb-8">
          One Path<br />
          <span className="text-amber-500">Many Acheivements</span>
        </h1>

        {/* Story */}
        <div className="prose prose-sm max-w-none space-y-5 text-gray-600 leading-relaxed mb-10">
            <b className='text-bold text-red-600'> Remember a single path may lead to multiple destinations. [CTF@NITM_2026]</b>
<br></br>
          <p>
            He had no map. No compass. Only a restless curiosity and the will to keep moving.
            The wanderer set out at dawn, not knowing which road would lead him to what he sought.
          </p>
          <p>
            The first path wound through a dense forest of confusion — dead ends disguised as
            highways, signs pointing everywhere and nowhere. He tried each one, marked his failures
            in a worn notebook, and pressed on.
          </p>
          <p>
            The second path was a mountain. Every step upward cost him something — comfort, certainty,
            the easy assumption that the answer was obvious. He climbed anyway. At the summit he found
            only fog. He descended and tried again.
          </p>
          <p>
            Days turned to weeks. The wanderer visited sunken valleys, narrow corridors, broken bridges.
            He crossed rivers of noise, waded through marshes of misdirection. Some paths looped back
            to where he started. He recognized those loops now — and smiled at them.
          </p>
          <p>
            Then one evening, tired but unbroken, he noticed a door that all the others had walked past.
            It was small. Unremarkable. Slightly ajar.
          </p>
          <p>
            He had learned by then that the most important doors rarely announce themselves.
          </p>
          <p>
            He pushed it open.
          </p>
          <p className="text-gray-800 font-semibold border-l-4 border-amber-400 pl-4">
            Behind it was everything he had been looking for — not hidden by great locks or fearsome
            guardians, but simply waiting for someone patient enough to find it. The wanderer had
            conquered every wrong path to arrive at the only right one.
          </p>
          <p>
            He sat down in the warm light that spilled through the door and opened his notebook
            one last time. At the bottom of every wrong turn, every failed attempt, every loop
            and dead end — he now saw the truth they had all been teaching him.
          </p>
          <p className="text-amber-600 font-semibold">
            The reward was never just the destination. It was the wanderer he had become along the way.
          </p>
        </div>

        {/* Divider */}
        <div className="flex items-center gap-4 mb-8">
          <div className="flex-1 h-px bg-amber-200" />
          <span className="text-xs text-amber-400 tracking-widest">YOUR REWARD AWAITS</span>
          <div className="flex-1 h-px bg-amber-200" />
        </div>

        {/* Flag button */}
        {!showFlag ? (
          <button
            onClick={() => setShowFlag(true)}
            className="w-full py-4 bg-amber-400 hover:bg-amber-500 text-white font-black
                       text-sm tracking-widest rounded-2xl shadow-lg shadow-amber-200
                       hover:shadow-amber-300 transition-all duration-200 hover:-translate-y-0.5"
          >
            🏴 CLAIM YOUR REWARD
          </button>
        ) : (
          <div className="w-full border-2 border-amber-400 bg-amber-50 rounded-2xl p-8 text-center shadow-lg shadow-amber-100">
            <div className="text-3xl mb-3">🎉</div>
            <p className="text-xs text-amber-500 tracking-widest font-bold mb-3">CHALLENGE COMPLETE</p>
            <p className="text-gray-500 text-sm mb-4">You found the door. Here is your flag:</p>
            <code className="block bg-white border-2 border-amber-300 text-amber-600 font-black
                             text-sm px-6 py-3 rounded-xl tracking-wider ">
              {flag}
            </code>
            <p className="text-xs text-gray-400 mt-4">
              Submit this flag on the CTF portal to claim your points.
            </p>
          </div>
        )}

      </div>
    </main>
  );
}
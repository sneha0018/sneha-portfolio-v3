import React from 'react';

const MarqueeTicker = () => {
  const items = [
    { text: 'LOGIC LAUNCHPOINT' },
    { text: 'BANGALORE' },
    { text: 'OPEN TO WORK' },
    { text: 'CLOUD COMPUTING' },
    { text: 'AI / ML' },
    { text: 'PYTHON' },
    { text: 'REACT' },
    { text: 'DEVOPS' },
    { text: 'MONGODB' }
  ];

  // Repeat items to fill length for seamless infinite loop scroll
  const scrollingItems = [...items, ...items, ...items, ...items, ...items];

  return (
    <div className="w-full bg-[#020804]/90 border-b border-brandGreen/10 py-3 overflow-hidden fixed top-0 left-0 z-50 backdrop-blur-md pointer-events-none select-none">
      <div className="flex whitespace-nowrap animate-marquee items-center">
        {scrollingItems.map((item, idx) => (
          <div key={idx} className="flex items-center shrink-0">
            <div className="px-3 py-1 border border-dashed border-brandGreen/25 rounded-md text-[9px] font-mono font-bold tracking-widest text-brandMint bg-brandGreen/5">
              {item.text}
            </div>
            <span className="text-white/20 font-mono text-[10px] font-light mx-5">&times;</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MarqueeTicker;

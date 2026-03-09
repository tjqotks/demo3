import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { Maximize2 } from "lucide-react";

export default function App() {
  const [isPopupMode, setIsPopupMode] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("view") === "app" || window.innerWidth <= 485) {
      setIsPopupMode(true);
    }
  }, []);

  const handlePopOut = () => {
    if (isPopupMode) return;

    const width = 480;
    const height = 480;
    const left = (window.screen.width - width) / 2;
    const top = (window.screen.height - height) / 2;

    const url = new URL(window.location.href);
    url.searchParams.set("view", "app");

    window.open(
      url.toString(),
      "FixedPopupApp",
      `width=${width},height=${height},left=${left},top=${top},menubar=no,status=no,toolbar=no,resizable=no`
    );
  };

  const dummyData = [
    {
      id: 1,
      title: "Explore the Unknown",
      body: "Discover hidden gems and breathtaking landscapes in our latest travel guide. Adventure awaits those who dare to step outside their comfort zone.",
      image: "https://picsum.photos/seed/adventure/400/200"
    },
    {
      id: 2,
      title: "Modern Minimalist Living",
      body: "Learn how to declutter your space and focus on what truly matters. Simplicity is the ultimate sophistication in the modern world.",
      image: "https://picsum.photos/seed/minimal/400/200"
    }
  ];

  const AppContent = () => (
    <div className="w-full h-full bg-white flex flex-col overflow-hidden">
      {/* Header - Click to Pop Out if not in popup mode */}
      <div 
        className={`bg-zinc-900 px-6 py-4 flex justify-between items-center shrink-0 ${!isPopupMode ? 'cursor-pointer hover:bg-zinc-800 transition-colors' : ''}`}
        onClick={handlePopOut}
        title={!isPopupMode ? "Click to open in fixed popup" : ""}
      >
        <div className="flex flex-col">
          <h1 className="text-white font-semibold tracking-tight text-sm uppercase letter-spacing-widest">
            Fixed Viewport 480x480
          </h1>
          {!isPopupMode && (
            <span className="text-[10px] text-zinc-500 uppercase font-medium">Click to pop out</span>
          )}
        </div>
        <div className="flex items-center gap-3">
          {!isPopupMode && <Maximize2 size={14} className="text-zinc-400" />}
          <div className="flex gap-1.5">
            <div className="w-2 h-2 rounded-full bg-zinc-700" />
            <div className="w-2 h-2 rounded-full bg-zinc-700" />
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-8 scrollbar-hide">
        {dummyData.map((item) => (
          <section key={item.id} className="space-y-3">
            <div className="relative aspect-video rounded-lg overflow-hidden bg-zinc-100 border border-zinc-200">
              <img 
                src={item.image} 
                alt={item.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="space-y-1">
              <h2 className="text-base font-bold text-zinc-900 leading-tight">
                {item.title}
              </h2>
              <p className="text-xs text-zinc-500 leading-relaxed">
                {item.body}
              </p>
            </div>
          </section>
        ))}
      </div>

      {/* Footer */}
      <div className="px-6 py-4 border-t border-zinc-100 bg-zinc-50 flex justify-end gap-3 shrink-0">
        <button className="px-4 py-1.5 text-xs font-medium bg-zinc-900 text-white rounded hover:bg-zinc-800 transition-colors">
          Confirm
        </button>
      </div>
    </div>
  );

  if (isPopupMode) {
    return <AppContent />;
  }

  return (
    <div className="w-full h-full min-h-screen bg-zinc-950 flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-[480px] h-[480px] shadow-[0_0_60px_rgba(0,0,0,0.6)] rounded-xl overflow-hidden"
      >
        <AppContent />
      </motion.div>
      
      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/5 blur-[120px] rounded-full" />
      </div>
    </div>
  );
}





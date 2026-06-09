import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import LoadingScreen from "./components/LoadingScreen";
import CustomCursor from "./components/CustomCursor";
import WavyBackground from "./components/WavyBackground";
import MarqueeTicker from "./components/MarqueeTicker";
import Navbar from "./components/Navbar";

// Slides
import Hero from "./components/Hero";
import TheStudio from "./components/TheStudio";
import TheStack from "./components/TheStack";
import TheWork from "./components/TheWork";
import TheJournal from "./components/TheJournal";
import Contact from "./components/Contact";

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);
  const totalSlides = 6;
  const lastWheelTime = useRef(0);
  const touchStartY = useRef(0);
  const touchStartX = useRef(0);
  const containerRef = useRef(null);

  const slideNames = ["INDEX", "STUDIO", "STACK", "WORK", "JOURNAL", "CONTACT"];

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (isLoading) return;
      
      // If user is typing in form inputs, do not trigger slide changes
      if (
        document.activeElement.tagName === "INPUT" ||
        document.activeElement.tagName === "TEXTAREA"
      ) {
        return;
      }

      if (e.key === "ArrowDown" || e.key === "ArrowRight" || e.key === "PageDown" || e.key === " ") {
        e.preventDefault();
        nextSlide();
      } else if (e.key === "ArrowUp" || e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        prevSlide();
      } else if (e.key === "Home") {
        e.preventDefault();
        setCurrentSlide(0);
      } else if (e.key === "End") {
        e.preventDefault();
        setCurrentSlide(totalSlides - 1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isLoading, currentSlide]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev < totalSlides - 1 ? prev + 1 : prev));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev > 0 ? prev - 1 : prev));
  };

  const getScrollableParent = (target) => {
    let el = target;
    while (el && el !== document.body) {
      if (el.scrollHeight > el.clientHeight) {
        const overflow = window.getComputedStyle(el).overflowY;
        if (overflow === "auto" || overflow === "scroll") {
          return el;
        }
      }
      el = el.parentElement;
    }
    return null;
  };

  // Debounced mouse wheel scrolling
  const handleWheel = (e) => {
    if (isLoading) return;

    // Check if we are scrolling inside a scrollable element
    const scrollParent = getScrollableParent(e.target);
    if (scrollParent) {
      const { scrollTop, clientHeight, scrollHeight } = scrollParent;
      const isAtBottom = scrollTop + clientHeight >= scrollHeight - 5;
      const isAtTop = scrollTop <= 5;
      
      if (e.deltaY > 0 && !isAtBottom) {
        return; // Allow internal scrolling
      }
      if (e.deltaY < 0 && !isAtTop) {
        return; // Allow internal scrolling
      }
    }

    const now = Date.now();
    if (now - lastWheelTime.current < 750) return; // 750ms debounce threshold

    if (e.deltaY > 15) {
      nextSlide();
      lastWheelTime.current = now;
    } else if (e.deltaY < -15) {
      prevSlide();
      lastWheelTime.current = now;
    }
  };

  // Mobile Swipe Gestures
  const handleTouchStart = (e) => {
    touchStartY.current = e.touches[0].clientY;
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (isLoading) return;
    const touchEndY = e.changedTouches[0].clientY;
    const touchEndX = e.changedTouches[0].clientX;
    const diffY = touchStartY.current - touchEndY;
    const diffX = touchStartX.current - touchEndX;

    // Determine if gesture is primarily horizontal or vertical
    if (Math.abs(diffX) > Math.abs(diffY)) {
      // Horizontal gesture
      if (diffX > 50) {
        nextSlide();
      } else if (diffX < -50) {
        prevSlide();
      }
    } else {
      // Vertical gesture
      if (Math.abs(diffY) > 50) {
        // Check if we are swiping inside a scrollable element
        const scrollParent = getScrollableParent(e.target);
        if (scrollParent) {
          const { scrollTop, clientHeight, scrollHeight } = scrollParent;
          const isAtBottom = scrollTop + clientHeight >= scrollHeight - 5;
          const isAtTop = scrollTop <= 5;

          if (diffY > 0 && !isAtBottom) {
            return; // Allow internal touch scroll down
          }
          if (diffY < 0 && !isAtTop) {
            return; // Allow internal touch scroll up
          }
        }

        if (diffY > 50) {
          nextSlide();
        } else if (diffY < -50) {
          prevSlide();
        }
      }
    }
  };

  // Non-passive touchmove listener to prevent pull-to-refresh on boundaries
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleTouchMove = (e) => {
      if (isLoading) return;
      const currentY = e.touches[0].clientY;
      const currentX = e.touches[0].clientX;
      const diffY = touchStartY.current - currentY;
      const diffX = touchStartX.current - currentX;

      // Only handle if gesture is primarily vertical
      if (Math.abs(diffY) > Math.abs(diffX)) {
        const scrollParent = getScrollableParent(e.target);
        if (scrollParent) {
          const { scrollTop, clientHeight, scrollHeight } = scrollParent;
          const isAtBottom = scrollTop + clientHeight >= scrollHeight - 5;
          const isAtTop = scrollTop <= 5;

          // Prevent pull-to-refresh at the top
          if (diffY < 0 && isAtTop) {
            if (e.cancelable) e.preventDefault();
          }
          // Prevent bounce at the bottom
          if (diffY > 0 && isAtBottom) {
            if (e.cancelable) e.preventDefault();
          }
        } else {
          // Prevent default pull-to-refresh on non-scrollable slides
          if (e.cancelable) e.preventDefault();
        }
      }
    };

    container.addEventListener("touchmove", handleTouchMove, { passive: false });
    return () => {
      container.removeEventListener("touchmove", handleTouchMove);
    };
  }, [isLoading]);

  const renderActiveSlide = () => {
    switch (currentSlide) {
      case 0:
        return <Hero onNavigate={setCurrentSlide} />;
      case 1:
        return <TheStudio />;
      case 2:
        return <TheStack />;
      case 3:
        return <TheWork />;
      case 4:
        return <TheJournal />;
      case 5:
        return <Contact />;
      default:
        return <Hero onNavigate={setCurrentSlide} />;
    }
  };

  return (
    <>
      {isLoading ? (
        <LoadingScreen onComplete={() => setIsLoading(false)} />
      ) : (
        <div 
          ref={containerRef}
          onWheel={handleWheel}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="min-h-screen w-screen overflow-hidden relative flex flex-col justify-between select-none bg-[#020804] text-white transition-colors duration-300"
        >
          {/* Custom Cursor Trail with Sprinkles */}
          {typeof window !== "undefined" && window.innerWidth > 768 && (
            <CustomCursor />
          )}

          {/* Interactive animated background waves */}
          <WavyBackground isDarkMode={true} slideIndex={currentSlide} />

          {/* Scrolling ticker bar */}
          <MarqueeTicker />

          {/* Floating Glassmorphism Navbar */}
          <Navbar currentSlide={currentSlide} onNavigate={setCurrentSlide} />

          {/* Core presentation screen container */}
          <main className="w-full h-screen relative z-10 flex items-center justify-center overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.45, ease: "easeInOut" }}
                className="w-full h-full flex items-center justify-center"
              >
                {renderActiveSlide()}
              </motion.div>
            </AnimatePresence>
          </main>

          {/* Right Side Vertical Indicators */}
          <div className="fixed right-6 md:right-8 top-1/2 -translate-y-1/2 flex flex-col gap-3.5 z-40">
            {Array.from({ length: totalSlides }).map((_, idx) => {
              const isActive = currentSlide === idx;
              return (
                <button
                  key={idx}
                  onClick={() => setCurrentSlide(idx)}
                  className="group relative flex items-center justify-center p-1.5 focus:outline-none cursor-pointer"
                  title={`Go to Slide ${idx + 1}`}
                >
                  {isActive ? (
                    <motion.div
                      layoutId="activeSlidePill"
                      className="w-[3px] h-4 md:h-5 bg-brandMint rounded-full shadow-[0_0_8px_#00f5d4]"
                      transition={{ type: "spring", stiffness: 350, damping: 25 }}
                    />
                  ) : (
                    <div className="w-[3px] h-[3px] bg-white/20 rounded-full group-hover:bg-brandGreen/60 group-hover:scale-125 transition-all duration-300" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Bottom Navigation Console HUD */}
          <div className="fixed bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 z-40 flex items-center justify-between max-w-7xl w-full px-6 md:px-12 pointer-events-none select-none">
            {/* Left section: Current Slide Title */}
            <div className="flex flex-col text-left">
              <span className="text-[9px] font-mono font-bold tracking-widest text-brandGreen">CHAPTER NAME</span>
              <span className="text-xs font-mono font-extrabold text-white tracking-widest uppercase mt-0.5">
                {slideNames[currentSlide]}
              </span>
            </div>

            {/* Center Section: Navigation Buttons */}
            <div className="flex items-center gap-3.5 pointer-events-auto">
              {/* Back Button */}
              <button
                onClick={prevSlide}
                disabled={currentSlide === 0}
                className="w-9 h-9 border border-brandGreen/20 rounded-lg flex items-center justify-center bg-[#020804]/80 text-white disabled:opacity-30 disabled:hover:border-brandGreen/20 disabled:hover:text-white hover:border-brandMint/50 hover:text-brandMint transition-all duration-300 cursor-pointer disabled:cursor-not-allowed"
                title="Previous Slide"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current" strokeWidth="2">
                  <line x1="19" y1="12" x2="5" y2="12" />
                  <polyline points="12 19 5 12 12 5" />
                </svg>
              </button>

              {/* Number display */}
              <span className="text-xs font-mono font-extrabold tracking-widest text-brandMint min-w-[50px] text-center">
                {String(currentSlide + 1).padStart(2, "0")} / {String(totalSlides).padStart(2, "0")}
              </span>

              {/* Next Button */}
              <button
                onClick={nextSlide}
                disabled={currentSlide === totalSlides - 1}
                className="w-9 h-9 border border-brandGreen/20 rounded-lg flex items-center justify-center bg-[#020804]/80 text-white disabled:opacity-30 disabled:hover:border-brandGreen/20 disabled:hover:text-white hover:border-brandMint/50 hover:text-brandMint transition-all duration-300 cursor-pointer disabled:cursor-not-allowed group"
                title="Next Slide"
              >
                {/* Target Circle Icon */}
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current group-hover:scale-105 transition-transform duration-300" strokeWidth="2">
                  <circle cx="12" cy="12" r="7" />
                  <circle cx="12" cy="12" r="2" fill="currentColor" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default App;

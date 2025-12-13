import React, { useState, useEffect, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import tutorialsData from "@/data/tutorials.json";
import { useTutorialProgress } from "@/hooks/useTutorialProgress";
import { CompletionButton } from "@/components/CompletionButton";
import { ShortcutsModal } from "@/components/ShortcutsModal";

export function TutorialPage() {
  const { id } = useParams();
  const tutorial = tutorialsData.find((t) => t.id === id);
  const { markAsWatched } = useTutorialProgress(id);
  const [activeStepId, setActiveStepId] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const stepRefs = useRef({});

  useEffect(() => {
    // Mark as watched when page loads
    markAsWatched();
  }, [markAsWatched]);

  useEffect(() => {
    // IntersectionObserver for ScrollSpy
    const observerOptions = {
      root: null,
      rootMargin: "-50% 0px -50% 0px",
      threshold: 0,
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const stepId = parseInt(entry.target.dataset.stepId);
          setActiveStepId(stepId);
        }
      });
    };

    const observer = new IntersectionObserver(
      observerCallback,
      observerOptions
    );

    // Observe all step elements
    Object.values(stepRefs.current).forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, [tutorial]);

  if (!tutorial) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl mb-4">Tutorial not found</h1>
          <Link to="/" className="text-blue-600 hover:underline">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const scrollToStep = (stepId) => {
    const element = stepRefs.current[stepId];
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "center" });
      setIsSidebarOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-fill-primary">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-fill-primary border-b border-separator">
        <div className="max-w-[1600px] mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              to="/"
              className="w-12 h-12 flex items-center justify-center bg-fill-secondary hover:bg-fill-tertiarty rounded-full transition-colors"
            >
              <img
                src="/src/assets/icons/Navigation_Back.svg"
                alt="Back"
                className="w-10 h-10"
              />
            </Link>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="lg:hidden w-10 h-10 flex items-center justify-center hover:bg-fill-secondary rounded-lg transition-colors"
            >
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                <path
                  d="M4 6h16M4 12h16M4 18h16"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
            <button
              onClick={() => setIsModalOpen(true)}
              className="w-12 h-12 flex items-center justify-center bg-fill-secondary hover:bg-fill-tertiarty rounded-full transition-colors"
            >
              <img
                src="/src/assets/icons/Navigation_Tips.svg"
                alt="Tips"
                className="w-10 h-10"
              />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-[1600px] mx-auto">
        <div className="lg:grid lg:grid-cols-12 lg:gap-8 px-6 py-8">
          {/* Left Sidebar - Table of Contents (Desktop Sticky) */}
          <aside
            className={`lg:col-span-2 lg:sticky lg:top-24 lg:h-[calc(100vh-8rem)] lg:overflow-y-auto no-scrollbar ${
              isSidebarOpen ? "block" : "hidden lg:block"
            }`}
          >
            <div className="lg:mb-0">
              <p className="font-semibold mb-4  text-caption-regular uppercase tracking-wide">
                Table of content
              </p>
              <nav className="space-y-0">
                {tutorial.steps.map((step) => (
                  <button
                    key={step.stepId}
                    onClick={() => scrollToStep(step.stepId)}
                    className={`w-full text-left flex  items-center  p-1.5 rounded-lg transition-all ${
                      activeStepId === step.stepId
                        ? "bg-fill-secondary font-semibold"
                        : "hover:bg-fill-primary/50 text-label-tertiary"
                    }`}
                  >
                    <span className="text-caption-regular truncate">
                      Step {step.stepId}
                      {" - "}
                      {step.title}
                    </span>
                  </button>
                ))}
              </nav>
            </div>
          </aside>

          {/* Middle - Content Steps (Scrollable) */}
          <main className="lg:col-span-10 space-y-36">
            {/* Introduction */}
            <div className="">
              <h1 className="text-h1-regular mb-4">{tutorial.title}</h1>
              <p
                className="text-label-secondary mb-6"
                dangerouslySetInnerHTML={{ __html: tutorial.description.long }}
              />
              <div className="flex items-center gap-4 text-caption-regular text-label-tertiary">
                <div className="flex items-center gap-1">
                  <img
                    src="/src/assets/icons/Status_Clock.svg"
                    alt=""
                    className="w-3.5 h-3.5"
                  />
                  <span>{tutorial.meta.time}</span>
                </div>
                <div className="flex items-center gap-1">
                  <img
                    src={`/src/assets/icons/Status_Level_${
                      tutorial.meta.level === "Beginner"
                        ? "Beginner"
                        : tutorial.meta.level === "Intermediate"
                        ? "Inter"
                        : "Advanced"
                    }.svg`}
                    alt=""
                    className="w-3.5 h-3.5"
                  />
                  <span>{tutorial.meta.level}</span>
                </div>
              </div>
            </div>

            {/* Steps */}
            {tutorial.steps.map((step) => (
              <div
                key={step.stepId}
                ref={(el) => (stepRefs.current[step.stepId] = el)}
                data-step-id={step.stepId}
                className="scroll-mt-24"
              >
                <StepContent step={step} />
              </div>
            ))}

            {/* Completion Button */}
            <CompletionButton tutorialId={id} />
          </main>
        </div>
      </div>

      {/* Shortcuts Modal */}
      <ShortcutsModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}

function StepContent({ step }) {
  const [copiedIndex, setCopiedIndex] = React.useState(null);

  const copyToClipboard = (text, index) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => {
      setCopiedIndex(null);
    }, 2000);
  };

  const videoRef = React.useRef(null);
  const [progress, setProgress] = React.useState(0);
  const [isPlaying, setIsPlaying] = React.useState(true);

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      const percent =
        (videoRef.current.currentTime / videoRef.current.duration) * 100;
      setProgress(percent);
    }
  };

  const handleSeek = (e) => {
    if (videoRef.current) {
      const rect = e.currentTarget.getBoundingClientRect();
      const percent = (e.clientX - rect.left) / rect.width;
      videoRef.current.currentTime = percent * videoRef.current.duration;
    }
  };

  const togglePlayPause = () => {
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play();
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    }
  };

  return (
    <div className="flex gap-4">
      {/* Blue dot indicator */}
      <div className="flex-shrink-0 pt-1">
        <div className="w-3 h-3 rounded-full bg-[#0C98FF]"></div>
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        {/* Two-column layout: Text content (left) + Video (right) */}
        <div className="flex flex-row gap-8">
          {/* Left: Text content in column */}
          <div className="flex-1 min-w-0 flex flex-col">
            {/* Step title - inside text column */}
            <div className="flex items-baseline gap-2 mb-3">
              <h2 className="text-h2-regular font-semibold">
                Step {step.stepId}
              </h2>
              <h2 className="text-h2-regular font-regular">{step.title}</h2>
            </div>

            <div
              className="text-body-regular text-label-primary mb-4 prose prose-lg max-w-none"
              dangerouslySetInnerHTML={{ __html: step.description }}
            />

            {step.tip && (
              <div className="bg-fill-tips p-4 rounded-lg mb-4">
                <div className="flex items-start gap-3">
                  <img
                    src="/src/assets/icons/Content_Tips.svg"
                    alt=""
                    className="w-5 h-5 flex-shrink-0 mt-0.5"
                  />
                  <p
                    className="text-label-primary"
                    dangerouslySetInnerHTML={{ __html: step.tip }}
                  />
                </div>
              </div>
            )}

            {step.assets && step.assets.length > 0 && (
              <div className="flex flex-wrap gap-3">
                {step.assets.map((asset, index) => (
                  <button
                    key={index}
                    onClick={() => copyToClipboard(asset.url, index)}
                    className="flex items-center gap-2 bg-fill-inverted text-label-inverted px-4 py-2 rounded-xl hover:bg-opacity-90 transition-all overflow-hidden"
                  >
                    <div className="relative w-7 h-7">
                      <AnimatePresence mode="popLayout">
                        {copiedIndex === index ? (
                          <motion.img
                            key="check"
                            src="/src/assets/icons/Button_Validate.svg"
                            alt=""
                            className="w-7 h-7 brightness-0 invert absolute inset-0"
                            initial={{
                              scale: 0,
                              rotate: -90,
                              opacity: 0,
                              filter: "blur(4px)",
                            }}
                            animate={{
                              scale: 1,
                              rotate: 0,
                              opacity: 1,
                              filter: "blur(0px)",
                            }}
                            exit={{
                              scale: 0,
                              rotate: 90,
                              opacity: 0,
                              filter: "blur(4px)",
                            }}
                            transition={{
                              type: "spring",
                              stiffness: 500,
                              damping: 30,
                              duration: 0.25,
                            }}
                          />
                        ) : (
                          <motion.img
                            key="copy"
                            src="/src/assets/icons/Button_Copy.svg"
                            alt=""
                            className="w-7 h-7 brightness-0 invert absolute inset-0"
                            initial={{
                              scale: 0,
                              rotate: 90,
                              opacity: 0,
                              filter: "blur(4px)",
                            }}
                            animate={{
                              scale: 1,
                              rotate: 0,
                              opacity: 1,
                              filter: "blur(0px)",
                            }}
                            exit={{
                              scale: 0,
                              rotate: -90,
                              opacity: 0,
                              filter: "blur(4px)",
                            }}
                            transition={{
                              type: "spring",
                              stiffness: 500,
                              damping: 30,
                              duration: 0.25,
                            }}
                          />
                        )}
                      </AnimatePresence>
                    </div>
                    <AnimatePresence mode="popLayout">
                      <motion.span
                        key={copiedIndex === index ? "copied" : "name"}
                        initial={{ opacity: 0, y: 5, filter: "blur(4px)" }}
                        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                        exit={{ opacity: 0, y: -5, filter: "blur(4px)" }}
                        transition={{ duration: 0.1 }}
                      >
                        {copiedIndex === index ? "Copied!" : asset.name}
                      </motion.span>
                    </AnimatePresence>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Video with custom minimal progress bar */}
          {step.videoUrl && (
            <div className="w-[580px] flex-shrink-0 sticky top-24 self-start">
              <div className="relative rounded-md overflow-hidden shadow-lg bg-fill-secondary group">
                <video
                  ref={videoRef}
                  src={step.videoUrl}
                  autoPlay
                  loop
                  muted
                  playsInline
                  onTimeUpdate={handleTimeUpdate}
                  onClick={togglePlayPause}
                  className="w-full block cursor-pointer"
                />
                {/* Play/Pause overlay indicator - centered like in Figma */}
                {!isPlaying && (
                  <div
                    className="absolute inset-0 flex items-center justify-center cursor-pointer"
                    onClick={togglePlayPause}
                  >
                    <svg
                      className="w-16 h-16 text-label-tertiary drop-shadow-lg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                )}
                {/* Custom minimal progress bar - white with shadow, visible on hover */}
                <div
                  className="absolute bottom-2 left-2 right-2 h-1 bg-black/20 rounded-full cursor-pointer shadow-sm opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  onClick={handleSeek}
                  onMouseDown={(e) => {
                    handleSeek(e);
                    const handleDrag = (moveEvent) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      const percent = Math.max(
                        0,
                        Math.min(
                          1,
                          (moveEvent.clientX - rect.left) / rect.width
                        )
                      );
                      if (videoRef.current) {
                        videoRef.current.currentTime =
                          percent * videoRef.current.duration;
                      }
                    };
                    const handleUp = () => {
                      document.removeEventListener("mousemove", handleDrag);
                      document.removeEventListener("mouseup", handleUp);
                    };
                    document.addEventListener("mousemove", handleDrag);
                    document.addEventListener("mouseup", handleUp);
                  }}
                >
                  <div
                    className="h-full bg-black rounded-full shadow-md"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

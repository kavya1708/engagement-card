import React, { Component, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { Toaster } from "@/components/ui/sonner";
import "@/App.css";
import SmoothScroll from "@/components/SmoothScroll";
import GrainOverlay from "@/components/GrainOverlay";
import AmbientBackground from "@/components/AmbientBackground";
import EnvelopeCover from "@/components/EnvelopeCover";
import WelcomeSplash from "@/components/WelcomeSplash";
import Hero from "@/components/Hero";
import ScratchCard from "@/components/ScratchCard";
import CountdownTimer from "@/components/CountdownTimer";
import Marquee from "@/components/Marquee";
import EventDetails from "@/components/EventDetails";
import RsvpSection from "@/components/RsvpSection";
import Footer from "@/components/Footer";
import AmbientAudio from "@/components/AmbientAudio";
import WhatsAppShare from "@/components/WhatsAppShare";
import AdminPage from "@/components/AdminPage";

class ErrorBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (this.state.failed) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-ink p-8 text-center">
          <p className="font-serif text-xl text-gold">
            Something went wrong. Please refresh the page.
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}

function InvitationCard() {
  const [welcomed, setWelcomed] = useState(false);
  const [opened, setOpened] = useState(false);
  const [openSignal, setOpenSignal] = useState(0);

  const handleWelcome = () => {
    setOpenSignal((s) => s + 1); // start chime + song inside the tap
    setWelcomed(true);
  };

  return (
    <>
      <SmoothScroll locked={!opened}>
        <div className="relative min-h-screen bg-ink text-ivory">
          <AmbientBackground />
          <GrainOverlay />
          <AnimatePresence>{!welcomed && <WelcomeSplash key="splash" onOpen={handleWelcome} />}</AnimatePresence>
          <AnimatePresence>
            {!opened && (
              <EnvelopeCover
                key="cover"
                onOpen={() => setOpened(true)}
              />
            )}
          </AnimatePresence>
          <main className="relative z-10">
            <Hero started={opened} />
            <ScratchCard />
            <CountdownTimer />
            <Marquee />
            <EventDetails />
            <RsvpSection />
            <Footer />
          </main>
          <AmbientAudio autoStart={opened} openSignal={openSignal} />
          <WhatsAppShare />
        </div>
        <Toaster theme="dark" position="top-center" closeButton />
      </SmoothScroll>
    </>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<InvitationCard />} />
          <Route path="/admin" element={<AdminPage />} />
        </Routes>
      </BrowserRouter>
    </ErrorBoundary>
  );
}

export default App;

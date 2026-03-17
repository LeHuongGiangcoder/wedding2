import HeroSection from "./components/HeroSection";
import StorySection from "./components/StorySection";
import EventDetailsSection from "./components/EventDetailsSection";
import DressCodeSection from "./components/DressCodeSection";
import RSVPSection from "./components/RSVPSection";

export default function Home() {
  return (
    <main className="w-full bg-dark min-h-[100svh] overflow-x-hidden relative">
      <HeroSection />
      <StorySection />
      <EventDetailsSection />
      <DressCodeSection />
      <RSVPSection />
    </main>
  );
}

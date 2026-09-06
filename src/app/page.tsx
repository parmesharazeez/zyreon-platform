import Hero from '@/components/landing/Hero';
import ProblemSection from '@/components/landing/sections/ProblemSection';
import JourneySection from '@/components/landing/sections/JourneySection';
import FeaturedWorkshopsSection from '@/components/landing/sections/FeaturedWorkshopsSection';
import FounderSection from '@/components/landing/sections/FounderSection';
import FinalCTA from '@/components/landing/sections/FinalCTA';

export default function Home() {
  return (
    <main className="relative w-full min-h-screen bg-zyreon-black">
      <Hero />
      <ProblemSection />
      <JourneySection />
      <FeaturedWorkshopsSection />
      <FounderSection />
      <FinalCTA />
    </main>
  );
}

import { HeroSection } from '../components/home/HeroSection';
import { ManifestoSection } from '../components/home/ManifestoSection';
import { EsportsSection } from '../components/home/EsportsSection';
import { PeopleSection } from '../components/home/PeopleSection';
import { AcademySection } from '../components/home/AcademySection';
import { CommunitySection } from '../components/home/CommunitySection';
import { CodeSection } from '../components/home/CodeSection';
import { JoinSection } from '../components/home/JoinSection';

/**
 * ROR cinematic homepage — eight chapters:
 * 01 Hero · 02 Identity · 03 Esports · 04 People · 05 Academy · 06 Community · 07 Code · 08 Join
 */
export function Home() {
  return (
    <div className="relative flex flex-col bg-[#080609]">
      <HeroSection />
      <ManifestoSection />
      <EsportsSection />
      <PeopleSection />
      <AcademySection />
      <CommunitySection />
      <CodeSection />
      <JoinSection />
    </div>
  );
}

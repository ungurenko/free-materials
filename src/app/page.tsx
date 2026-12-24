import Hero from "@/components/Hero";
import { ConsolePicker } from "@/components/catalog/Catalog";
import { LaunchCourse } from "@/components/course/Course";
import ProjectGallery from "@/components/leadmagnet/ProjectGallery";
import { KeyPanel } from "@/components/refinement/Refinement";
import StageConnector from "@/components/StageConnector";
import { CartridgeLinks } from "@/components/more/MoreLinks";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProjectGallery>
        <ConsolePicker />
      </ProjectGallery>
      <StageConnector />
      <KeyPanel />
      <LaunchCourse />
      <CartridgeLinks />
    </>
  );
}

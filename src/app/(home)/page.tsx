import { LenisProvider } from '@/components/layout/LenisProvider';
import { MenuProvider } from '@/components/layout/MenuProvider';
import { PageLoader } from '@/components/layout/PageLoader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { HEADER_ID, SiteHeader } from '@/components/layout/SiteHeader';
import { SiteMenu } from '@/components/layout/SiteMenu';
import { SkipLink } from '@/components/layout/SkipLink';
import { About } from '@/components/sections/home/About';
import { AssessBar } from '@/components/sections/home/AssessBar';
import { BeyondHorizon } from '@/components/sections/home/BeyondHorizon';
import { CareStory } from '@/components/sections/home/CareStory';
import { Faq } from '@/components/sections/home/Faq';
import { FinalCta } from '@/components/sections/home/FinalCta';
import { Hero, HERO_ID } from '@/components/sections/home/Hero';
import { HeroAfter } from '@/components/sections/home/HeroAfter';
import { HomeMotion } from '@/components/sections/home/HomeMotion';
import { HorizonIntro } from '@/components/sections/home/HorizonIntro';
import { LeaveWith } from '@/components/sections/home/LeaveWith';
import { Membership } from '@/components/sections/home/Membership';
import { MyHealthShowcase } from '@/components/sections/home/MyHealthShowcase';
import { ProgrammeDialogProvider } from '@/components/sections/home/ProgrammeDialog';
import { Programmes } from '@/components/sections/home/Programmes';
import { VisitSteps } from '@/components/sections/home/VisitSteps';
import { heroSlides } from '@/data/home';
import { JsonLd } from '@/components/ui/JsonLd';
import { pageMetadata } from '@/lib/metadata';
import { siteGraph } from '@/lib/structured-data';

export const metadata = pageMetadata('home');

const PORTRAIT = '(max-width: 767px) and (orientation: portrait)';

export default function HomePage() {
  const first = heroSlides[0];
  return (
    <>
      <JsonLd graph={siteGraph} />
      {/* The first hero photo, wide or phone-portrait crop, starts loading before the stylesheets are applied. */}
      <link
        rel="preload"
        as="image"
        imageSrcSet={`${first.src1600} 1600w, ${first.src2560} 2560w`}
        imageSizes="100vw"
        media={`not all and ${PORTRAIT}`}
        fetchPriority="high"
      />
      <link rel="preload" as="image" href={first.portrait} media={PORTRAIT} fetchPriority="high" />
      <SkipLink />
      <PageLoader />
      <LenisProvider headerId={HEADER_ID} glideSections>
        <MenuProvider>
          <SiteHeader variant="home" heroId={HERO_ID} />
          <SiteMenu anchorBase="" />
          <ProgrammeDialogProvider>
            <main id="main" tabIndex={-1}>
              <Hero />
              <HeroAfter />
              <HorizonIntro>
                <VisitSteps />
                <LeaveWith />
                <BeyondHorizon />
              </HorizonIntro>
              <CareStory />
              <Programmes />
              <Membership />
              <MyHealthShowcase />
              <About />
              <Faq />
              <FinalCta />
              <HomeMotion />
            </main>
            <SiteFooter variant="full" />
          </ProgrammeDialogProvider>
          <AssessBar heroId={HERO_ID} />
        </MenuProvider>
      </LenisProvider>
    </>
  );
}

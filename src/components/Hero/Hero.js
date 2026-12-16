import React from 'react';

import { Section, SectionText, SectionTitle } from '../../styles/GlobalComponents';
import { HeroLink, LeftSection } from './HeroStyles';

const Hero = (props) => (
  <>
    <Section row nopadding>
      <LeftSection>
        <SectionTitle main center>
          Hello, My Name Is <br />
          Luca Kiebel
        </SectionTitle>
        <SectionText>
        Road-Bike Racer at <HeroLink href="https://www.rsv-muenster.de" target="_blank" rel="noopener noreferrer">RSV Münster</HeroLink> <br /> Senior Software Engineer at <HeroLink href="https://adesso.de" target="_blank" rel="noopener noreferrer">adesso SE</HeroLink>
        </SectionText>
      </LeftSection>
    </Section>
  </>
);

export default Hero;

import React from "react";
import { BaseTemplateLayout } from "@/components/BaseTemplate/layout";
import { HeroSection } from "@/components/BaseTemplate/hero";
import { WorkExperienceSection } from "@/components/BaseTemplate/work";
import { SkillsSection } from "@/components/BaseTemplate/skills";
import { ProjectsSection } from "@/components/BaseTemplate/projects";
import ConnectSection from "@/components/BaseTemplate/connect";
import { BaseFooter } from "@/components/BaseTemplate/footer";
import { TechStackSection } from "@/components/BaseTemplate/stack";
import { ProjectShowcase } from "@/components/BaseTemplate/showcase";
export default function Home() {

  return (<BaseTemplateLayout banner={<ProjectShowcase />}>

    
    <HeroSection />
    <WorkExperienceSection />
    <ProjectsSection />
        {/* <SkillsSection /> */}

    <TechStackSection/>
    <ConnectSection />
    <BaseFooter />
  </BaseTemplateLayout>);



}

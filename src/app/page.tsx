import type { Metadata } from "next";
import ProjectsSec from "@/Components/ProjectsSec";
import SkillsSec from "@/Components/SkillsSec";
import ExperienceSection from "@/Components/ExperienceSection";
import HeroSec from "@/Components/HeroSection";
import LifecycleMarquee from "@/Components/LifecycleMarquee";
import LetsConnect from "@/Components/LetsConnect";
import JsonLd from "@/Components/JsonLd";
import { SITE_LIVE_URL } from "@/constants";
import { personNode, schemaGraph, websiteNode } from "@/seo";
import { getMdxProjects } from "@/lib/projects";

export const metadata: Metadata = {
  alternates: { canonical: SITE_LIVE_URL },
};

export default async function IndexPage() {
  const projects = await getMdxProjects();

  return (
    <>
      <JsonLd data={schemaGraph(websiteNode(), personNode())} />
      <HeroSec />
      <div className="mb-14 lg:mb-20" />
      <SkillsSec />
      <div className="my-8 lg:my-10" />
      <LifecycleMarquee />
      <div className="mb-12 lg:mb-16" />
      <ProjectsSec
        projects={projects.map((project) => ({
          title: project.meta.title,
          discription: project.meta.shortDescription ?? "",
          slug: project.slug,
          liveURL: project.meta.liveURL,
          githubURL: project.meta.githubURL,
          techStack: project.meta.tags,
          images: project.meta.coverImage ? [project.meta.coverImage] : [],
        }))}
      />
      <div className="mb-14 lg:mb-20" />
      <ExperienceSection />
      <div className="mb-10 lg:mb-14" />
      <LetsConnect />
    </>
  );
}

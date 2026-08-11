import projects from "@/data/projects.json";
import { Project, Projects } from "@/types/Projects";
import Image from "next/image";
import React from "react";
import GithubIcon from "../icons/GithubIcon";
import OpenIcon from "../icons/OpenIcon";
import Chip from "../reusable/Chip";
import SectionHeader from "../reusable/SectionHeader";
const projectsData = projects as Projects;

const ProjectCard: React.FC<Project> = ({
  titleSrc,
  titleHeight,
  titleWidth,
  graphicSrc,
  githubHref,
  appHref,
  description,
  content,
  skills,
}) => {
  return (
    <div className="flex flex-col gap-y-[20px] rounded-lg w-full">
      <a
        href={appHref}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex flex-col items-center w-full bg-card rounded transition-all duration-500 p-[20px] gap-y-3"
      >
        <div>
          <Image
            src={titleSrc}
            alt={titleSrc}
            height={titleHeight}
            width={titleWidth}
          />
        </div>
        <div className="rounded-sm overflow-hidden shadow-project-graphic transition-all duration-500">
          <Image
            src={graphicSrc}
            alt={graphicSrc}
            width={1100}
            height={800}
            className="max-w-[350px] w-full"
            quality={100}
          />
        </div>
      </a>
      <div className="w-full">
        <div className="text-foreground/80 mb-3">{description}</div>
        {/* Not sure I like how this looks, so leaving it out for now */}
        {/* <div className="mb-3">
          <Accordian label="How it works">
            <ul className="list-disc list-inside custom-list-indent">
              {content.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Accordian>
        </div> */}
        <div className="flex flex-wrap gap-2 mb-3">
          {skills.map((skill) => (
            <Chip key={githubHref + skill} text={skill} />
          ))}
        </div>
        <div className="flex gap-x-3 items-center">
          <a
            href={githubHref}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground flex items-center gap-1 underline decoration-1 decoration-foreground/20 underline-offset-3 hover:text-foreground/90 hover:decoration-foreground/50 transition-colors duration-300"
          >
            <GithubIcon size={18} /> Source
          </a>
          <a
            href={appHref}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground flex items-center gap-1 underline decoration-1 decoration-foreground/20 underline-offset-3 hover:text-foreground/90 hover:decoration-foreground/50 transition-colors duration-300"
          >
            <OpenIcon /> Live App
          </a>
        </div>
      </div>
    </div>
  );
};

const ProjectSection: React.FC = () => {
  return (
    <div>
      <SectionHeader
        title={projectsData.title}
        description={projectsData.description}
        href={projectsData.href}
      />
      <div className="flex flex-col gap-y-20">
        {projectsData.projects.map((project) => {
          return <ProjectCard key={project.githubHref} {...project} />;
        })}
      </div>
    </div>
  );
};
export default ProjectSection;

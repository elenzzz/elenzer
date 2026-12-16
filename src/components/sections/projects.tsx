"use client";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  provider:
    | "drive"
    | "youtube"
    | "youtube-short"
    | "vimeo"
    | "tiktok"
    | "instagram";
  href?: string;
  videoId: string;
  clipStart: number;
  clipEnd: number;
}

const projects: Project[] = [
  {
    id: 1,
    title: "The Creative Process",
    category: "YouTube",
    description: "Project highlight video.",
    provider: "youtube",
    videoId: "cLLMMCDdgaM",
    clipStart: 0,
    clipEnd: 5,
  },
  {
    id: 3,
    title:
      "Exploring an abandoned mall? Vlog finding random junk and haul 💖🌸💋 - Sarah Chio",
    category: "YouTube",
    description: "Project highlight video.",
    provider: "youtube",
    videoId: "d1pbvxhKcck?si=3gKgUJAfb0Sk3vU8",
    clipStart: 0,
    clipEnd: 5,
  },
  {
    id: 2,
    title: "Deep Clean With Me - Tea Renee",
    category: "YouTube",
    description: "Project highlight video.",
    provider: "youtube",
    videoId: "57LETOQy5UY",
    clipStart: 0,
    clipEnd: 5,
  },
  {
    id: 4,
    title: "dobochobo - pack with me for europe (Re-edit)",
    category: "Vimeo",
    description: "Project highlight video.",
    provider: "vimeo",
    videoId: "1162864470",
    clipStart: 0,
    clipEnd: 5,
  },
];

// Short-form, vertical (9:16) edits for Shorts, Reels and TikTok.
const shorts: Project[] = [
  {
    id: 100,
    title: "Sabores de cordillera",
    category: "Vimeo",
    description: "Vertical cut.",
    provider: "vimeo",
    videoId: "1237656057",
    clipStart: 0,
    clipEnd: 5,
  },
  {
    id: 101,
    title: "@elenzedits",
    category: "TikTok",
    description: "Vertical cut for TikTok.",
    provider: "tiktok",
    videoId: "7679574117170924821",
    href: "https://www.tiktok.com/@elenzedits/video/7679574117170924821",
    clipStart: 0,
    clipEnd: 5,
  },
  {
    id: 102,
    title: "Reel",
    category: "Vimeo",
    description: "Vertical cut for Reels.",
    provider: "vimeo",
    videoId: "1237656958",
    clipStart: 0,
    clipEnd: 5,
  },
  {
    id: 103,
    title: "Reel",
    category: "Vimeo",
    description: "Vertical cut.",
    provider: "vimeo",
    videoId: "1252516823",
    clipStart: 0,
    clipEnd: 5,
  },
  {
    id: 104,
    title: "Techmas",
    category: "Reel",
    description: "Techmas trend",
    provider: "instagram",
    videoId: "Dgk48McMIlJ",
    clipStart: 0,
    clipEnd: 5,
  },
];

const buildVideoUrl = (project: Project) => {
  if (project.provider === "youtube" || project.provider === "youtube-short") {
    const videoId = project.videoId.split("?")[0];
    const params = new URLSearchParams({
      autoplay: "1",
      mute: "1",
      loop: "1",
      playsinline: "1",
      playlist: videoId,
      controls: "0",
    });
    return `https://www.youtube.com/embed/${videoId}?${params}`;
  }
  if (project.provider === "vimeo") {
    const params = new URLSearchParams({
      autoplay: "1",
      muted: "1",
      loop: "1",
    });
    return `https://player.vimeo.com/video/${project.videoId}?${params}`;
  }
  if (project.provider === "tiktok") {
    const params = new URLSearchParams({
      autoplay: "1",
      muted: "1",
      loop: "1",
      controls: "0",
      description: "0",
      music_info: "0",
      rel: "0",
    });
    return `https://www.tiktok.com/player/v1/${project.videoId}?${params}`;
  }
  if (project.provider === "instagram") {
    return `https://www.instagram.com/reel/${project.videoId}/embed/`;
  }
};

const buildVideoLink = (project: Project) => {
  if (project.href) return project.href;
  if (project.provider === "youtube") {
    const videoId = project.videoId.split("?")[0];
    return `https://youtu.be/${videoId}`;
  }
  if (project.provider === "youtube-short") {
    return `https://youtube.com/shorts/${project.videoId.split("?")[0]}`;
  }
  if (project.provider === "vimeo") {
    return `https://vimeo.com/${project.videoId}`;
  }
  if (project.provider === "tiktok") {
    return `https://www.tiktok.com/@elenzervisuals/video/${project.videoId}`;
  }
  if (project.provider === "instagram") {
    return `https://www.instagram.com/reel/${project.videoId}/`;
  }
};

const ProjectCard = ({
  project,
  index,
  className = "",
  mediaClassName = "",
}: {
  project: Project;
  index: number;
  className?: string;
  mediaClassName?: string;
}) => {
  const { ref, isVisible } = useScrollAnimation({
    threshold: 0.15,
  });

  return (
    <a
      ref={ref as any}
      className={`group/project project-card bg-card transition-all duration-700 flex h-full flex-col ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"
      } ${className}`}
      style={{ transitionDelay: `${index * 150}ms` }}
      href={buildVideoLink(project)}
      aria-label={`Open ${project.title}`}
      target="_blank"
      rel="noreferrer"
    >
      <div
        className={`relative w-full overflow-hidden bg-muted ${mediaClassName}`}
      >
        <iframe
          src={buildVideoUrl(project)}
          title={project.title}
          className="absolute inset-0 h-full w-full pointer-events-none"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          loading="lazy"
        />
        <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 transition-opacity duration-300 group-hover/project:opacity-100 group-focus-visible/project:opacity-100">
          <div className="w-full px-4 pb-4">
            <p className="font-heading text-sm sm:text-base text-white">
              {project.title}
            </p>
          </div>
        </div>
      </div>
    </a>
  );
};

const ShortCard = ({ project, index }: { project: Project; index: number }) => {
  const { ref, isVisible } = useScrollAnimation({
    threshold: 0.15,
  });

  return (
    <div
      ref={ref}
      className={`w-full max-w-80 md:w-72 lg:w-80 transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"
      }`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      {/* The player stays interactive: TikTok and Instagram need a tap to
          play or to accept their cookie notice. */}
      <div className="project-card relative aspect-[9/16] w-full bg-muted">
        <iframe
          src={buildVideoUrl(project)}
          title={project.title}
          className="absolute inset-0 h-full w-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          loading="lazy"
        />
      </div>
      <a
        href={buildVideoLink(project)}
        target="_blank"
        rel="noreferrer"
        className="mt-4 flex items-baseline justify-between gap-4 font-body text-sm transition-colors hover:text-blush focus-visible:text-blush"
      >
        <span className="font-heading text-base text-foreground">
          {project.title}
        </span>
        <span className="shrink-0 text-muted-foreground">
          {project.category} ↗
        </span>
      </a>
    </div>
  );
};

const ShortsRow = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <div className="mt-24 md:mt-32">
      <div
        ref={ref}
        className={`text-center mb-12 transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <h3 className="font-heading text-3xl md:text-4xl font-medium mb-4">
          Short-form
        </h3>
        <p className="font-body text-muted-foreground max-w-xl mx-auto">
          Fast, scroll-stopping cuts for Shorts, Reels and TikTok, framed 9:16
          from the first frame
        </p>
      </div>

      {/* Phone-sized frames, centred and wrapping as more are added */}
      <div className="flex flex-wrap justify-center gap-10 md:gap-8">
        {shorts.map((short, index) => (
          <ShortCard key={short.id} project={short} index={index} />
        ))}
      </div>
    </div>
  );
};

const ProjectsSection = () => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation();

  return (
    <section id="projects" className="py-24 md:py-32 bg-background">
      <div className="container max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div
          ref={headerRef}
          className={`text-center mb-16 transition-all duration-700 ${
            headerVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-10"
          }`}
        >
          <p className="font-body text-sm tracking-[0.3em] uppercase text-primary mb-4">
            My Work
          </p>
          <h2 className="font-heading text-4xl md:text-5xl font-medium mb-6">
            Featured <span className="italic text-gradient">Projects</span>
          </h2>
          <p className="font-body text-muted-foreground max-w-xl mx-auto mb-6">
            A glimpse into the content I've helped create for amazing creators
            just like you
          </p>
          <div className="section-divider" />
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              mediaClassName="aspect-video"
            />
          ))}
        </div>

        {/* Short-form / vertical */}
        <ShortsRow />

        {/* CTA */}
        <div className="text-center mt-16">
          <p className="font-body text-muted-foreground mb-6">
            Want to see more? Let's chat about your next project!
          </p>
          <button
            onClick={() =>
              document
                .getElementById("contact")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="btn-primary"
          >
            Work With Me
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;

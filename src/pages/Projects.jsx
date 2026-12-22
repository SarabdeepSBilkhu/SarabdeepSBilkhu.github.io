import { FiExternalLink, FiGithub, FiArrowUpRight } from "react-icons/fi";
import ScrollReveal from "../components/ScrollReveal";

const projectList = [
  {
    title: "AlgoTrace",
    description:
      "An algorithm visualization platform with a time-travel debugging engine for step-by-step execution replay. Supports array and graph visualization with an integrated code editor.",
    link: "https://SarabdeepSBilkhu.github.io/AlgoTrace",
    github: "https://github.com/SarabdeepSBilkhu/algotrace",
  },
  {
    title: "Backend-in-a-Box",
    description:
      "A schema-driven framework that generates FastAPI backends from YAML definitions. Automatically creates database models, APIs, validation layers, and migrations.",
    github: "https://github.com/SarabdeepSBilkhu/Backend-in-a-Box",
  },
  {
    title: "ChatCash",
    description:
      "A web-based banking platform using Flask and MySQL. Responsible for backend logic, database integration, and API development.",
    github: "https://github.com/SarabdeepSBilkhu/ChatCash",
  },
  {
    title: "HemaSense",
    description:
      "A deterministic clinical reasoning system for blood-test interpretation. Processes raw laboratory values through rule-based pattern recognition, severity grading, confidence scoring, contradiction detection, and evidence-anchored diagnostic explanations.",
    github: "https://github.com/SarabdeepSBilkhu/HemaSense",
  },
  {
    title: "IntelliKernel",
    description:
      "A cross-platform AI-assisted system optimizer daemon that monitors CPU, memory, disk I/O, network, and thermals, then dynamically tunes OS and kernel parameters using rule-based and ML-driven policies.",
    github: "https://github.com/SarabdeepSBilkhu/IntelliKernel",
  },
  {
    title: "Paranormix",
    description:
      "A hybrid explainable AI forensic analysis platform for paranormal narratives. Combines NLP signal extraction, machine learning classification, deterministic rule resolution, and evidence-grounded LLM explanations.",
    github: "https://github.com/SarabdeepSBilkhu/Paranormix",
  },
  {
    title: "SMPHorizon Discord Bot",
    description:
      "A production-grade Discord bot managing voice sessions, AI chat, user data, XP tracking, moderation, and live server status. Built for long-term reliability with persistent storage.",
    github: "https://github.com/SarabdeepSBilkhu/SMPHorizon_Bot",
  },
  {
    title: "TrackPoint",
    description:
      "A real-time vehicle tracking system built with Node.js, Socket.IO, PostgreSQL, and Leaflet.js. Provides live GPS tracking, route history visualization, JWT authentication, and multi-client map synchronization.",
    github: "https://github.com/SarabdeepSBilkhu/TrackPoint",
  },
  {
    title: "VitalDiary",
    description:
      "A full-stack personal health tracking platform for securely recording, monitoring, and analyzing health metrics. Includes health logging, analytics dashboards, reporting, and long-term medical record management.",
    link: "https://vitaldiary.app",
    github: "https://github.com/SarabdeepSBilkhu/VitalDiary",
  },
];

const Projects = () => {
  return (
    <div className="max-w-5xl mx-auto px-6 min-h-[calc(100vh-4rem)] flex flex-col justify-center py-16">
      <ScrollReveal>
        <p className="text-xs font-mono uppercase tracking-widest text-zinc-500 mb-3">
          02 / Projects
        </p>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-100 mb-4">
          Selected Projects
        </h2>
        <p className="text-base text-zinc-400 leading-relaxed max-w-2xl mb-12">
          A selection of full-stack applications, backend frameworks, and systems tools.
        </p>
      </ScrollReveal>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {projectList.map((project) => {
          const primaryUrl = project.link || project.github;

          return (
            <ScrollReveal key={project.title} className="h-full">
              <article className="surface-card rounded-xl p-6 flex flex-col h-full">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <h3 className="text-base font-semibold text-zinc-100">
                    {project.title}
                  </h3>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} source code on GitHub`}
                        className="p-1.5 rounded-md text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/80 transition-colors"
                      >
                        <FiGithub className="w-4 h-4" />
                      </a>
                    )}
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} live deployment`}
                        className="p-1.5 rounded-md text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/80 transition-colors"
                      >
                        <FiExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>

                <p className="text-sm text-zinc-400 leading-relaxed mb-5 flex-grow">
                  {project.description}
                </p>

                {primaryUrl && (
                  <a
                    href={primaryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-zinc-300 hover:text-white transition-colors mt-auto w-fit"
                  >
                    {project.link ? "View Live" : "View Repository"}
                    <FiArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </article>
            </ScrollReveal>
          );
        })}
      </div>
    </div>
  );
};

export default Projects;

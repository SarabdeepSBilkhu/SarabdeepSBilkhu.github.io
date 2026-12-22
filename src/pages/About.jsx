import { FiLayers, FiServer, FiLayout, FiCheckCircle } from "react-icons/fi";
import ScrollReveal from "../components/ScrollReveal";

const highlights = [
  {
    icon: FiLayers,
    title: "Full-Stack Development",
    description: "Design and build end-to-end web applications from data model to UI.",
  },
  {
    icon: FiServer,
    title: "Backend Engineering",
    description: "Develop reliable APIs, relational databases, and service architectures.",
  },
  {
    icon: FiLayout,
    title: "Frontend Implementation",
    description: "Create responsive, accessible interfaces with clear visual hierarchy.",
  },
  {
    icon: FiCheckCircle,
    title: "Code Quality",
    description: "Write maintainable, structured, and performance-focused software.",
  },
];

const About = () => {
  return (
    <div className="max-w-5xl mx-auto px-6 min-h-[calc(100vh-4rem)] flex flex-col justify-center py-16">
      <ScrollReveal>
        <p className="text-xs font-mono uppercase tracking-widest text-zinc-500 mb-3">
          01 / About
        </p>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-100 mb-4">
          Engineering Focus
        </h2>
        <p className="text-base text-zinc-400 leading-relaxed max-w-2xl mb-12">
          I am Sarabdeep Singh Bilkhu, a software developer focused on practical engineering
          and effective user experiences.
        </p>
      </ScrollReveal>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {highlights.map((item) => (
          <ScrollReveal key={item.title}>
            <div className="surface-card rounded-xl p-6 h-full flex items-start gap-4">
              <div className="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800 shrink-0 text-zinc-300">
                <item.icon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-semibold text-base text-zinc-100 mb-1">
                  {item.title}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  );
};

export default About;

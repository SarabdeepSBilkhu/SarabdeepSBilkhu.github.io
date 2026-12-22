import { FaReact, FaPython, FaHtml5, FaCss3Alt, FaGitAlt } from "react-icons/fa";
import { SiTailwindcss, SiJavascript, SiNodedotjs, SiTypescript } from "react-icons/si";
import ScrollReveal from "../components/ScrollReveal";

const skills = [
  { name: "Python", icon: FaPython },
  { name: "JavaScript", icon: SiJavascript },
  { name: "TypeScript", icon: SiTypescript },
  { name: "React", icon: FaReact },
  { name: "Node.js", icon: SiNodedotjs },
  { name: "Tailwind CSS", icon: SiTailwindcss },
  { name: "HTML5", icon: FaHtml5 },
  { name: "CSS3", icon: FaCss3Alt },
  { name: "Git", icon: FaGitAlt },
];

const Skills = () => {
  return (
    <div className="max-w-5xl mx-auto px-6 min-h-[calc(100vh-4rem)] flex flex-col justify-center py-16">
      <ScrollReveal>
        <p className="text-xs font-mono uppercase tracking-widest text-zinc-500 mb-3">
          03 / Skills
        </p>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-100 mb-4">
          Technical Toolbox
        </h2>
        <p className="text-base text-zinc-400 leading-relaxed max-w-2xl mb-12">
          Core languages, frameworks, and tools I use to build and ship software.
        </p>
      </ScrollReveal>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
        {skills.map((skill) => (
          <ScrollReveal key={skill.name}>
            <div className="surface-card rounded-xl p-5 flex items-center gap-3.5">
              <skill.icon className="w-5 h-5 text-zinc-300 shrink-0" />
              <span className="text-sm font-medium text-zinc-200">{skill.name}</span>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  );
};

export default Skills;

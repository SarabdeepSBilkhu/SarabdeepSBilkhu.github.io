import { FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import ScrollReveal from "../components/ScrollReveal";

const contactInfo = [
  {
    icon: FiMail,
    title: "Email",
    value: "sanjhbilkhu2006@gmail.com",
    link: "mailto:sanjhbilkhu2006@gmail.com",
  },
  {
    icon: FiPhone,
    title: "Phone",
    value: "+91 70424-32513",
    link: "tel:+917042432513",
  },
  {
    icon: FiMapPin,
    title: "Location",
    value: "Jalandhar, Punjab",
  },
];

const Contact = () => {
  return (
    <div className="max-w-5xl mx-auto px-6 min-h-[calc(100vh-4rem)] flex flex-col justify-center py-16">
      <ScrollReveal>
        <p className="text-xs font-mono uppercase tracking-widest text-zinc-500 mb-3">
          04 / Contact
        </p>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-100 mb-4">
          Get in Touch
        </h2>
        <p className="text-base text-zinc-400 leading-relaxed max-w-2xl mb-12">
          I&apos;m open to discussing new opportunities, engineering projects, or
          collaborations.
        </p>
      </ScrollReveal>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {contactInfo.map((info) => {
          const content = (
            <div className="surface-card rounded-xl p-5 flex items-center gap-4 h-full">
              <div className="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800 shrink-0 text-zinc-300">
                <info.icon className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <h3 className="text-xs font-mono uppercase tracking-wider text-zinc-500 mb-0.5">
                  {info.title}
                </h3>
                <p className="text-sm font-medium text-zinc-200 truncate">
                  {info.value}
                </p>
              </div>
            </div>
          );

          return (
            <ScrollReveal key={info.title}>
              {info.link ? (
                <a href={info.link} className="block h-full">
                  {content}
                </a>
              ) : (
                content
              )}
            </ScrollReveal>
          );
        })}
      </div>
    </div>
  );
};

export default Contact;

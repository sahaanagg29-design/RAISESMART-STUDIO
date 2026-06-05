import { IconFolder, IconPencil, IconMicrophone, IconCalendarEvent } from "@tabler/icons-react"

export default function Resources() {
  return (
    <section id="resources" className="py-24">
      <div className="max-w-[1200px] mx-auto px-8">
        <div className="text-center mb-16 fade-up">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">
            Studio <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-500 to-pink-500">Resources</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { 
              icon: <IconFolder size={24} stroke={1.5} />, 
              title: "Case Studies", 
              desc: "Deep dives into how we've solved real problems for real clients across industries.",
              linkText: "Explore \u2192",
              link: "#case-studies" 
            },
            { 
              icon: <IconPencil size={24} stroke={1.5} />, 
              title: "Blog", 
              desc: "Tactical insights, strategy frameworks, and growth playbooks from our team.",
              linkText: "Read \u2192",
              link: "#blog" 
            },
            { 
              icon: <IconMicrophone size={24} stroke={1.5} />, 
              title: "Podcast", 
              desc: "Conversations with founders, leaders and builders navigating growth.",
              linkText: "Listen \u2192",
              link: "#podcast" 
            },
            { 
              icon: <IconCalendarEvent size={24} stroke={1.5} />, 
              title: "Events", 
              desc: "Workshops, masterclasses, and live sessions for ambitious professionals.",
              linkText: "Join \u2192",
              link: "#events" 
            }
          ].map((item, i) => (
            <div key={i} className={`glass-panel p-8 rounded-2xl flex flex-col items-start gap-2 hover:-translate-y-1 transition-all duration-300 ${i % 2 === 0 ? 'fade-left' : 'fade-right'}`}>
              <div className="text-white mb-4">{item.icon}</div>
              <h3 className="font-serif font-bold text-white text-xl mb-2">{item.title}</h3>
              <p className="text-[#a0aab2] text-sm leading-relaxed flex-grow">{item.desc}</p>
              <a 
                href={item.link}
                className="text-sky-400 hover:text-sky-300 text-sm font-semibold mt-4 transition-colors"
              >
                {item.linkText}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

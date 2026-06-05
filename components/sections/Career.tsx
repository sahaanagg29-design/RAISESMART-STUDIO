import { IconMapPin } from "@tabler/icons-react"

export default function Career() {
  return (
    <section id="career" className="py-24">
      <div className="max-w-[1200px] mx-auto px-8">
        <div className="text-center mb-16 fade-up">
          <h2 className="font-outfit text-4xl md:text-5xl font-bold mb-4">
            Join the <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-500 to-pink-500">Studio</span>
          </h2>
          <p className="text-[#a0aab2] text-lg">We are always looking for driven talent</p>
        </div>
        <div className="flex flex-col gap-4 max-w-[900px] mx-auto">
          {[
            { title: "Strategy Intern", type: "INTERNSHIP", typeColor: "text-emerald-400", location: "Remote" },
            { title: "Brand Designer", type: "INTERNSHIP", typeColor: "text-emerald-400", location: "Hybrid" },
            { title: "AI Solutions Associate", type: "FULL-TIME", typeColor: "text-[#0ea5e9]", location: "Remote" },
            { title: "Content Creator", type: "INTERNSHIP", typeColor: "text-emerald-400", location: "Flexible" },
            { title: "Market Research Analyst", type: "INTERNSHIP", typeColor: "text-emerald-400", location: "Remote" },
            { title: "Business Development", type: "FULL-TIME", typeColor: "text-[#0ea5e9]", location: "Hybrid" }
          ].map((job, i) => (
            <div 
              key={i} 
              className="fade-scale"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="p-6 md:p-8 glass-panel border border-white/10 rounded-2xl hover:scale-[1.02] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div>
                  <h3 className="font-outfit font-bold text-xl md:text-2xl text-white mb-3">{job.title}</h3>
                  <div className="flex items-center gap-4 text-sm text-[#a0aab2]">
                    <span className={`px-4 py-1 rounded-full bg-[#1e1b4b] border border-white/5 text-xs font-bold tracking-widest ${job.typeColor}`}>
                      {job.type}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <IconMapPin size={16} stroke={1.5} />
                      {job.location}
                    </div>
                  </div>
                </div>
                <a href="#apply" className="px-8 py-2.5 rounded-full border border-white/20 text-white font-semibold hover:bg-white hover:text-black transition-colors w-full md:w-auto text-center">
                  Apply
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

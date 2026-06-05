import { 
  IconRobot, IconBrain, IconRocket, IconChartBar, 
  IconTarget, IconWorld, IconTools, IconMovie, 
  IconUserStar, IconSpeakerphone, IconBuildingSkyscraper, IconUserSearch 
} from "@tabler/icons-react"

import { AuroraBackground } from "@/components/ui/aurora-background"

export default function Services() {
  return (
    <section id="services" className="relative z-10 text-gray-900 bg-gradient-to-br from-[#fdfaf6] via-[#eff6ff] to-[#e0f2fe]">
      <AuroraBackground className="py-24 w-full bg-transparent">
      <div className="max-w-[1200px] mx-auto px-8">
        <div className="text-center mb-16 fade-up">
          <h2 className="font-outfit text-4xl md:text-5xl font-bold mb-4 text-gray-900">
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-500 to-pink-500">12 Studio Services</span>
          </h2>
          <p className="text-gray-600 text-lg">Comprehensive solutions designed for scalable growth</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: <IconRobot size={32} stroke={1.5} />, title: "AI Workflow Solutions", desc: "Smart automation, AI tool integration, workflow design" },
            { icon: <IconBrain size={32} stroke={1.5} />, title: "Agentic AI Solutions", desc: "Autonomous AI agents, multi-step reasoning, agentic pipelines" },
            { icon: <IconRocket size={32} stroke={1.5} />, title: "Startup Strategy Lab", desc: "Business model dev, go-to-market, competitive mapping" },
            { icon: <IconChartBar size={32} stroke={1.5} />, title: "Market Analysis Studio", desc: "Demand assessment, trend forecasting, customer segmentation" },
            { icon: <IconTarget size={32} stroke={1.5} />, title: "Brand Growth Studio", desc: "Positioning, value proposition, identity development" },
            { icon: <IconWorld size={32} stroke={1.5} />, title: "Digital Visibility Support", desc: "SEO, performance marketing, content strategy" },
            { icon: <IconTools size={32} stroke={1.5} />, title: "Product Build Support", desc: "Product strategy, roadmap, feature prioritization" },
            { icon: <IconMovie size={32} stroke={1.5} />, title: "Media & Content Lab", desc: "Content systems, storytelling, media production" },
            { icon: <IconUserStar size={32} stroke={1.5} />, title: "Personal Branding Support", desc: "Thought leadership, LinkedIn, online presence" },
            { icon: <IconSpeakerphone size={32} stroke={1.5} />, title: "Influencer Marketing Support", desc: "Campaign strategy, creator partnerships, ROI tracking" },
            { icon: <IconBuildingSkyscraper size={32} stroke={1.5} />, title: "Real Estate Support", desc: "Feasibility, location analysis, go-to-market" },
            { icon: <IconUserSearch size={32} stroke={1.5} />, title: "Recruitment & Headhunting", desc: "Talent acquisition, executive search" },
          ].map((s, i) => (
            <div key={i} className={`glass-panel-light p-6 rounded-2xl flex flex-col items-start gap-4 hover:-translate-y-1 transition-all duration-300 ${i % 2 === 0 ? 'fade-left' : 'fade-right'}`}>
              <div className="text-pink-500 mb-2">{s.icon}</div>
              <div>
                <h3 className="font-outfit text-lg font-bold text-gray-900 mb-1">{s.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
          </div>
        </div>
      </AuroraBackground>
    </section>
  )
}

import SectionHeading from '../SectionHeading/SectionHeading'

const stats = [
  { value: '6+', label: 'Years Experience' },
  { value: '20+', label: 'Production Projects' },
  { value: '960h', label: 'Tracked Remote Hours' },
  { value: '93%', label: 'Task Completion Rate' },
]

const About = () => {
  return (
    <section id="about" className="my-14">
      <SectionHeading title="// About" />

      <div className="mt-8 grid grid-cols-1 gap-8 md:mt-[3.75rem] md:grid-cols-[1.3fr_1fr] md:gap-12">
        <div className="space-y-5">
          <p className="text-neutral text-base leading-8 md:text-lg">
            I'm a backend engineer with 6+ years building production SaaS platforms, ERP
            integrations, and enterprise APIs in Laravel and PHP. For the past two years I've
            worked as the sole remote backend engineer for a French digital agency, shipping 20
            projects for European clients.
          </p>
          <p className="text-tertiary-content text-base leading-8">
            My focus is clean architecture and system reliability — repository and service
            patterns, multi-tenant systems, and query optimization that measurably cuts response
            times. I'm extending that same discipline into AI, integrating the OpenAI and
            Anthropic APIs into production backend services, and expanding into React.js and
            RAG-based architectures.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-secondary border-border flex flex-col items-center justify-center rounded-[14px] border p-5 text-center">
              <p className="text-accent text-3xl font-bold">{stat.value}</p>
              <p className="text-tertiary-content mt-2 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About

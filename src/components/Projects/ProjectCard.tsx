import { Project } from '@/lib/types'
import { GithubIcon, PreviewIcon } from '../../utils/icons'

interface ProjectCardProps {
  data: Project
}

const ProjectCard: React.FC<ProjectCardProps> = ({ data }) => {
  const { title, role, description, techStack, impact, livePreview, githubLink } = data

  return (
    <div className="bg-secondary border-border flex flex-col justify-between gap-4 rounded-[14px] border p-5">
      <div>
        <div className="flex flex-wrap items-start justify-between gap-2">
          <h3 className="text-secondary-content text-lg font-medium md:text-xl md:font-semibold">
            {title}
          </h3>
          {impact && (
            <span className="text-accent shrink-0 rounded-md bg-[#FFFFFF1A] px-2 py-1 text-xs font-medium backdrop-blur-[80px] md:text-sm">
              {impact}
            </span>
          )}
        </div>
        <p className="text-tertiary-content mt-1 text-sm">{role}</p>
        <p className="text-neutral mt-4 text-[14px] leading-7 font-normal md:text-base">
          {description}
        </p>
      </div>

      <div>
        <ul className="mb-4 flex flex-wrap gap-2">
          {techStack.map((tech) => (
            <li
              key={tech}
              className="bg-primary text-primary-content rounded-md px-2.5 py-1 text-xs">
              {tech}
            </li>
          ))}
        </ul>

        {(livePreview || githubLink) && (
          <div className="flex gap-5">
            {livePreview && (
              <a
                href={livePreview}
                className="text-accent flex gap-2 text-sm underline underline-offset-[3px] transition-all duration-75 ease-linear hover:scale-105 md:text-base"
                target="_blank"
                rel="noopener noreferrer">
                <PreviewIcon className="h-auto w-[18px] md:w-5" />
                <span>Live Preview</span>
              </a>
            )}
            {githubLink && (
              <a
                href={githubLink}
                className="text-accent flex gap-2 text-sm underline underline-offset-[3px] transition-all duration-75 ease-linear hover:scale-105 md:text-base"
                target="_blank"
                rel="noopener noreferrer">
                <GithubIcon className="w-[18px] md:w-5" />
                <span>Github Link</span>
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default ProjectCard

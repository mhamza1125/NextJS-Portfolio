import { footerLinks } from '@/appData'
import { socials } from '@/appData/personal'
import Logo from '../Navbar/Logo'

const Footer = () => {
  return (
    <footer className="bg-secondary px-4 py-12 md:px-14 md:py-16">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[1.3fr_1fr] md:gap-12">
          <div>
            <h5 className="mb-4 flex items-center gap-2">
              <Logo width={30} height={24} />
              <span className="text-neutral text-lg font-medium">Muhammad Hamza</span>
            </h5>
            <p className="text-tertiary-content max-w-md text-sm">
              Senior backend engineer building production Laravel and PHP systems, REST APIs, and
              AI-powered features for distributed teams.
            </p>

            <div className="mt-5 flex items-center gap-5">
              {socials.map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  aria-label={item.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neutral hover:text-accent transition-colors duration-300 [&_svg]:size-5">
                  {item.icon}
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap content-start gap-x-8 gap-y-3 md:justify-self-end">
            {footerLinks.map((link) => (
              <a
                href={link.href}
                key={link.href}
                className="text-tertiary-content hover:text-neutral text-sm transition-colors duration-300 hover:underline">
                {link.title}.
              </a>
            ))}
          </div>
        </div>

        <div className="border-border text-tertiary-content border-t pt-6 text-xs">
          © {new Date().getFullYear()} Muhammad Hamza. All rights reserved.
        </div>
      </div>
    </footer>
  )
}

export default Footer

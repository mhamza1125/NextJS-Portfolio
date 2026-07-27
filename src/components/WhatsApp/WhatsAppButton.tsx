import { whatsappNumber } from '@/appData/personal'
import { WhatsAppIcon } from '@/utils/icons'
import { WhatsAppImage } from '@/utils/images'
import Image from 'next/image'

const whatsappMessage = "Hi Hamza! I'd like to get in touch regarding a project."

const WhatsAppButton = () => {
  return (
    <a
      href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Muhammad Hamza on WhatsApp"
      className="group fixed right-6 bottom-4 z-50 flex items-center gap-3 md:right-11 md:bottom-11">
      <span className="bg-secondary border-border text-neutral animate-fade-in flex items-center gap-2 rounded-full border py-2 pr-3 pl-3.5 text-xs shadow-lg md:text-sm">
        <span className="relative flex size-2 shrink-0">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#25D366] opacity-75"></span>
          <span className="relative inline-flex size-2 rounded-full bg-[#25D366]"></span>
        </span>
        <span className="whitespace-nowrap">Online</span>
        <span className="max-w-0 overflow-hidden whitespace-nowrap opacity-0 transition-all duration-300 group-hover:max-w-40 group-hover:pl-1 group-hover:opacity-100">
          — chat on WhatsApp
        </span>
      </span>

      <span className="relative flex size-12 shrink-0 items-center justify-center rounded-full shadow-lg transition-transform duration-300 group-hover:scale-105 md:size-14">
        <span className="relative block size-full overflow-hidden rounded-full ring-2 ring-[#25D366]/70">
          <Image src={WhatsAppImage} fill sizes="56px" alt="Muhammad Hamza" className="object-cover" />
        </span>
        <span className="border-primary absolute -right-0.5 -bottom-0.5 flex size-5 items-center justify-center rounded-full border-2 bg-[#25D366] md:size-6">
          <WhatsAppIcon className="size-3 text-white md:size-3.5" />
        </span>
      </span>
    </a>
  )
}

export default WhatsAppButton

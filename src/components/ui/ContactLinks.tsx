import { site } from '@content/site';
import { ArrowRight } from './icons';
import { FacebookBrandIcon, GmailBrandIcon, InstagramBrandIcon, PhoneIcon, WhatsAppBrandIcon } from './brand-icons';

const links = [
  { id: 'phone', Icon: PhoneIcon, text: site.phone, href: site.phoneHref },
  { id: 'whatsapp', Icon: WhatsAppBrandIcon, text: 'WhatsApp', href: `https://wa.me/${site.whatsapp}` },
  { id: 'email', Icon: GmailBrandIcon, text: site.email, href: `mailto:${site.email}` },
  { id: 'instagram', Icon: InstagramBrandIcon, text: site.instagram.handle, href: site.instagram.url, name: 'Instagram' },
  { id: 'facebook', Icon: FacebookBrandIcon, text: 'Facebook', href: site.facebook.url },
];

/** Contact list: the icon, the text and the whole row are one link. `compact` is the footer version. */
export function ContactLinks({ compact = false }: { compact?: boolean }) {
  return (
    <ul className={compact ? 'mt-3' : 'mt-3 divide-y divide-basalt/15'}>
      {links.map(({ id, Icon, text, href, name }) => (
        <li key={id}>
          <a
            href={href}
            {...(href.startsWith('https:') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className={`group flex items-center ${compact ? 'min-h-11 gap-3 hover:text-bone' : 'min-h-15 gap-5 py-3'}`}
          >
            <Icon size={compact ? 22 : 32} className="shrink-0" />
            <span className="min-w-0 break-words group-hover:underline">
              {name && <span className="sr-only">{name} </span>}
              {text}
            </span>
            {!compact && <ArrowRight size={18} className="ml-auto shrink-0 text-sun-deep" />}
          </a>
        </li>
      ))}
    </ul>
  );
}

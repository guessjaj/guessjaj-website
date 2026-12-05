import { contact, navigation, socialLinks, studio } from '../data/site.ts'

function telHref(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, '')}`
}

export function SiteFooter() {
  const year = new Date().getFullYear()
  const linkedSocials = socialLinks.filter((link): link is (typeof socialLinks)[number] & { href: string } =>
    Boolean(link.href),
  )
  const hasDetails = Boolean(contact.email || contact.phone || contact.streetAddress || linkedSocials.length)

  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <p className="footer-name">{studio.name}</p>
        <p className="footer-place">
          {studio.city}
          <span aria-hidden="true"> · </span>
          <span className="visually-hidden">, </span>
          {studio.region}
        </p>

        <nav className="footer-nav" aria-label="Footer">
          {navigation.map((item) => (
            <a key={item.id} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        {hasDetails ? (
          <ul className="footer-details">
            {contact.email ? (
              <li>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </li>
            ) : null}
            {contact.phone ? (
              <li>
                <a href={telHref(contact.phone)}>{contact.phone}</a>
              </li>
            ) : null}
            {contact.streetAddress ? <li>{contact.streetAddress}</li> : null}
            {linkedSocials.map((link) => (
              <li key={link.label}>
                <a href={link.href} rel="noreferrer">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        ) : null}

        <p className="footer-base">
          © {year} {studio.studioName}
          <span aria-hidden="true"> · </span>
          <span className="visually-hidden">. </span>
          Built by Mahi Mokhtari
          <span aria-hidden="true"> · </span>
          <span className="visually-hidden">. </span>
          Photographs via Unsplash, not a portrait.
        </p>
      </div>
    </footer>
  )
}

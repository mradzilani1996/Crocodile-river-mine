type Props = { active?: string };

const links = [
  { href: "/", label: "Home", key: "home" },
  { href: "/stock-control", label: "Stock & movements", key: "stock" },
  { href: "/approvals", label: "Approval Centre", key: "approvals" },
  { href: "/operations", label: "Magazine tasks", key: "operations" },
  { href: "/compliance", label: "Safety & incidents", key: "safety" },
  { href: "/reports", label: "Reports", key: "reports" },
];

export default function EmsPageHeader({ active = "" }: Props) {
  return (
    <header className="ems-pagebar no-print">
      <a className="ems-pagebrand" href="/" aria-label="BlastControl EMS home">
        <img src="/BlastControl%20Mining%20Management%20Logo.png" alt="BlastControl logo" />
        <span><strong>BlastControl</strong><small>Centralised Explosives Management · MattGroup</small><small><a href="mailto:info@mattgroup.co.za">info@mattgroup.co.za</a></small></span>
      </a>
      <nav className="ems-page-links" aria-label="Main navigation">
        {links.map(link => (
          <a key={link.key} href={link.href} className={active === link.key ? "current" : ""} aria-current={active === link.key ? "page" : undefined}>
            {link.label}
          </a>
        ))}
      </nav>
      <a className="ems-page-home" href="/">Dashboard</a>
    </header>
  );
}

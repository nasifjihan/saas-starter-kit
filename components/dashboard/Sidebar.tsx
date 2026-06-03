import { Home, Settings, CreditCard, LayoutGrid } from "lucide-react";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

export default function Sidebar() {
  return (
    <aside className="w-64 border-r p-4 space-y-4">
      <h2 className="font-bold text-lg">Dashboard</h2>

      <nav className="space-y-2">
        <Item
          icon={<Home />}
          label="Overview"
          href="/dashboard"
          className="bg-muted text-muted-foreground"
        />
        <Item
          icon={<LayoutGrid />}
          label="Projects"
          href="/dashboard/projects"
        />
        <Item icon={<CreditCard />} label="Billing" href="/dashboard/billing" />
        <Item
          icon={<Settings />}
          label="Settings"
          href="/dashboard/settings"
        />
      </nav>
    </aside>
  );
}

type ItemProps = {
  icon: ReactNode;
  label: string;
  href: ComponentProps<typeof Link>["href"];
  className?: string;
};

function Item({ icon, label, href, className }: ItemProps) {
  return (
    <Link
      href={href}
      className={`flex items-center gap-2 p-2 hover:bg-muted rounded-md cursor-pointer ${className ?? ""}`}
    >
      {icon}
      <span>{label}</span>
    </Link>
  );
}

import Link from "next/link";
import { Placeholder } from "@/components/design-system/placeholder";
import { SETTINGS_NAV } from "@/lib/constants";

export default function SettingsHomePage() {
  return (
    <div className="space-y-6">
      <Placeholder title="Settings" />
      <nav className="flex flex-col gap-2" aria-label="Settings sections">
        {SETTINGS_NAV.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="rounded-md border border-border px-4 py-3 text-sm hover:bg-muted"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}

import { cn } from "@/lib/utils";
import { NavItem, type NavItemConfig } from "@/components/design-system/navigation/nav-item";
import { APP_NAME } from "@/lib/constants";

type SidebarProps = {
  items: NavItemConfig[];
  collapsed?: boolean;
  header?: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
};

export function Sidebar({ items, collapsed, header, footer, className }: SidebarProps) {
  return (
    <aside
      className={cn(
        "flex flex-col border-r border-border bg-card",
        collapsed ? "w-16" : "w-60",
        className,
      )}
      aria-label="Primary navigation"
    >
      <div className="flex h-14 items-center border-b border-border px-4">
        {!collapsed ? <span className="text-sm font-semibold">{APP_NAME}</span> : null}
        {header}
      </div>
      <nav className="flex flex-1 flex-col gap-1 p-2">
        {items.map((item) => (
          <NavItem key={item.href} item={item} collapsed={collapsed} />
        ))}
      </nav>
      {footer ? <div className="border-t border-border p-2">{footer}</div> : null}
    </aside>
  );
}

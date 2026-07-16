import { cn } from "@/lib/utils";
import { Bell } from "lucide-react";
import { Button } from "@/components/design-system/ui/button";
import { Avatar, AvatarFallback } from "@/components/design-system/ui/avatar";

type AppHeaderProps = {
  title?: string;
  notificationCount?: number;
  onNotifications?: () => void;
  onProfile?: () => void;
  profileLabel?: string;
  actions?: React.ReactNode;
  className?: string;
};

export function AppHeader({
  title,
  notificationCount,
  onNotifications,
  onProfile,
  profileLabel = "Profile",
  actions,
  className,
}: AppHeaderProps) {
  return (
    <header
      className={cn(
        "sticky top-0 z-raised flex h-14 items-center gap-4 border-b border-border bg-background/95 px-4 backdrop-blur supports-[backdrop-filter]:bg-background/80",
        className,
      )}
    >
      {title ? <h1 className="text-sm font-semibold md:text-base">{title}</h1> : null}
      <div className="ml-auto flex items-center gap-2">
        {actions}
        <Button
          variant="ghost"
          size="icon"
          aria-label={notificationCount ? `${notificationCount} notifications` : "Notifications"}
          onClick={onNotifications}
          className="relative"
        >
          <Bell className="h-5 w-5" />
          {notificationCount ? (
            <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] text-primary-foreground">
              {notificationCount > 9 ? "9+" : notificationCount}
            </span>
          ) : null}
        </Button>
        <Button variant="ghost" size="sm" className="gap-2" onClick={onProfile}>
          <Avatar className="h-7 w-7">
            <AvatarFallback className="text-xs">{profileLabel.slice(0, 2).toUpperCase()}</AvatarFallback>
          </Avatar>
          <span className="hidden sm:inline">{profileLabel}</span>
        </Button>
      </div>
    </header>
  );
}

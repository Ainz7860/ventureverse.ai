import Link from "next/link";
import { Placeholder } from "@/components/design-system/placeholder";

export default function SettingsHelpPage() {
  return (
    <div className="space-y-4">
      <Placeholder title="Help & Trust Center" />
      <div className="flex flex-col gap-2 text-sm">
        <Link href="/settings/help/getting-started" className="text-primary hover:underline">
          Getting Started
        </Link>
        <Link href="/settings/help/faq" className="text-primary hover:underline">
          FAQ
        </Link>
        <Link href="/settings/help/professional" className="text-primary hover:underline">
          When to Consult a Professional
        </Link>
        <Link href="/settings/help/terms" className="text-primary hover:underline">
          Terms of Service
        </Link>
        <Link href="/settings/help/privacy" className="text-primary hover:underline">
          Privacy Policy
        </Link>
      </div>
    </div>
  );
}

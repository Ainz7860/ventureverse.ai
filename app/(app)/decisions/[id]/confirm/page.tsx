import Link from "next/link";
import { Placeholder } from "@/components/design-system/placeholder";
import { Button } from "@/components/design-system/ui/button";

type Props = { params: { id: string } };

export default function DecisionConfirmPage({ params }: Props) {
  return (
    <div className="space-y-4">
      <Placeholder title="Decision Confirmation" description={`Decision ${params.id}`} />
      <Button asChild>
        <Link href={`/decisions/${params.id}`}>View Record</Link>
      </Button>
    </div>
  );
}

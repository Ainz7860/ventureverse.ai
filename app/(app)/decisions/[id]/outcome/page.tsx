import { Placeholder } from "@/components/design-system/placeholder";

type Props = { params: { id: string } };

export default function OutcomeLogPage({ params }: Props) {
  return <Placeholder title="Outcome Log" description={`Decision ${params.id}`} />;
}

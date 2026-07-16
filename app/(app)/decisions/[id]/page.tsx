import { Placeholder } from "@/components/design-system/placeholder";

type Props = { params: { id: string } };

export default function DecisionDetailPage({ params }: Props) {
  return <Placeholder title="Decision Detail" description={`Decision ${params.id} — Phase 2`} />;
}

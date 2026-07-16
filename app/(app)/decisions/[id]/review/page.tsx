import { Placeholder } from "@/components/design-system/placeholder";

type Props = { params: { id: string } };

export default function DecisionReviewPage({ params }: Props) {
  return <Placeholder title="Framing Review" description={`Decision ${params.id}`} />;
}

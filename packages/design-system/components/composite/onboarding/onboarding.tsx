/* Shipped product implementation; see spec.json. ARCHITECTURE §4. */
import type { VisualKey } from "../visual-artwork/visual-artwork";
import "../../ui/products.css";
import { FeedbackState } from "../feedback-state/feedback-state";
import { Screen } from "../screen/screen";
import { Header } from "../header/header";
export function OnboardingScreen({
  title,
  description,
  illustration,
  actionLabel,
  onAction,
}: {
  title: string;
  description: string;
  illustration: VisualKey;
  actionLabel: string;
  onAction?: () => void;
}) {
  return (
    <Screen header={<Header title={title} />}>
      <FeedbackState
        illustration={illustration}
        size="screen"
        title={title}
        description={description}
        actionLabel={actionLabel}
        onAction={onAction}
      />
    </Screen>
  );
}

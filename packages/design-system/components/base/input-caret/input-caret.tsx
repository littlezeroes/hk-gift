/** input-caret review implementation; contract: ./spec.json (ARCHITECTURE §4). */
import '../../ui/input-caret.css';
/** Native carets cannot paint in an inert review canvas. Mirror the value using
 * the same typography so the caret remains visible without focusing the frame,
 * measuring layout or running a timer. Interactive inputs keep their native caret. */
export function InputCaret({ value = '', multiline = false }: { value?: string; multiline?: boolean }) {
  return (
    <span
      data-slot="input-caret"
      aria-hidden="true"
      className="vsp-preview-input-caret"
      data-preview-input-caret
      data-multiline={multiline || undefined}
    >
      <span data-slot="input-caret-value" style={{ visibility: 'hidden' }}>
        {value}
      </span>
      <i data-slot="input-caret-bar" />
    </span>
  );
}

import { CardCustomizeShell } from "./shell";
import "./card-customize.css";

export const metadata = { title: "VinClub · Tuỳ chỉnh thẻ" };

export default function Page() {
  return (
    <main className="cc-page">
      <CardCustomizeShell />
    </main>
  );
}

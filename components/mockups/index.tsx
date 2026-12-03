import type { Service } from "@/lib/services";
import BrowserMockup from "./BrowserMockup";
import DashboardMockup from "./DashboardMockup";
import MenuMockup from "./MenuMockup";
import PosMockup from "./PosMockup";
import ReceiptMockup from "./ReceiptMockup";

export { BrowserMockup, DashboardMockup, MenuMockup, PosMockup, ReceiptMockup };

export function ServiceMockup({ kind }: { kind: Service["mockup"] }) {
  switch (kind) {
    case "pos":
      return <PosMockup />;
    case "dashboard":
      return <DashboardMockup />;
    case "menu":
      return <MenuMockup />;
    default:
      return <BrowserMockup />;
  }
}

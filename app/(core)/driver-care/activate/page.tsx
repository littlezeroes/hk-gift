import { WalletSdkLoading } from "../../../(vinpay)/ui-templates/sumeria/vsp/sdk-loading"
import { sdkLoadingFor } from "../../../(vinpay)/ui-templates/sumeria/vsp/sdk-loading-gate"
import { ActivationFlow } from "./flow"
/* Huy 15/12 "mở bất kì SDK ví phải như thế", "sao click từ home nó ko ra loading trước rồi vào màn kích hoạt": màn chờ VinPay vẽ ngay từ server. */
export default async function ActivationPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const q = await searchParams
  return <><WalletSdkLoading initialOn={sdkLoadingFor(q)} /><ActivationFlow step="intro" /></>
}

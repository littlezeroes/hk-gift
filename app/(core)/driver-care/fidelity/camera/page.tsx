"use client"

import Image from "next/image"
import { useWalletRouter as useRouter } from "@core-app/(vsp)/core-wallet/_router"
import { useSearchParams } from "next/navigation"
import { ChevronLeft, X, LoaderCircle, ScanLine, UserRound, Glasses, Sun, Users } from "lucide-react"
import { WalletDlsHeader as Header } from "@core-app/(vsp)/core-wallet/_page-header"
import { WalletFeedbackState as FeedbackState } from "@vsp/design-system/components/composite/feedback-state/feedback-state"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { WalletTextButton as TextButton } from "@vsp/design-system/components/base/text-button/text-button"
import { Button } from "@vsp/design-system/components/base/button/button"
import { WalletBottomSheet as BottomSheet } from "@vsp/design-system/components/composite/bottom-sheet/wallet-bottom-sheet"
import terms from "./terms.json"
import styles from "./camera.module.css"

const asset = "/driver-care/activation/"
const fidelity = asset + "fidelity/"
const guidance = [
  [UserRound, "Nhìn thẳng vào camera, giữ khuôn mặt trong khung hình."],
  [Glasses, "Không đội mũ, đeo kính hoặc\u2028khẩu trang."],
  [Sun, "Không chụp ở nơi thiếu ánh sáng hoặc ngược sáng."],
  [Users, "Không xuất hiện nhiều người trong khung hình."],
] as const

export default function CameraFidelity() {
  const params = useSearchParams()
  const router = useRouter()
  const state = params.get("state") ?? "front-ready"
  const qr = state.startsWith("qr")
  const showTerms = state === "qr-terms"
  const face = state.startsWith("face")
  const back = state.startsWith("back")
  const review = state.endsWith("review")
  const busy = state.endsWith("busy")
  const framed = state.endsWith("framed") || busy
  const dark = !face && !review
  const go = (next: string) => router.push(`/driver-care/fidelity/camera?state=${next}&brand=gsm&embedded=1`)
  const exit = () => router.push("/driver-care/fidelity/alert?state=exit-ekyc&brand=gsm&embedded=1")
  const faceGuide = state === "face-guide"
  const heading = qr ? "Quét mã QR trên CCCD" : face ? "Chụp ảnh khuôn mặt" : `Chụp mặt ${back ? "sau" : "trước"} CCCD/CC gắn chip`
  const description = qr ? "Đặt mã QR vào giữa khung hình. Di chuyển camera gần hoặc xa để mã QR để dễ dàng quét." : face ? "Giữ khuôn mặt của bạn trong khung hình " : "Đưa CCCD/CC vào trước camera. Canh vừa vào 4 góc hình và giữ yên khi bấm nút chụp"
  return <main className={styles.screen} data-fidelity-screen="camera" data-state={state} data-dark={dark} data-mode={review ? back ? "back-review" : "front-review" : face ? "face" : qr ? "qr" : "document"}>
    {dark && <div className={styles.backdrop} aria-hidden="true"><Image unoptimized src={asset + "54df2.png"} alt="" width={633} height={844} /><div /></div>}
    <Header background={false} textTheme={dark ? "white" : "default"} className={styles.header}
      title={review ? `Xem lại ảnh mặt ${back ? "sau" : "trước"}` : faceGuide ? "Xác minh danh tính" : undefined}
      leading={<TextButton size="24" className={styles.close} aria-label={review ? "Quay lại" : "Đóng"} onClick={review ? () => go(back ? "back-ready" : "front-ready") : exit}>{review ? <ChevronLeft size={24} /> : <X size={24} />}</TextButton>} />
    <section className={styles.body}>
      {review ? <>
        <Image unoptimized className={styles.reviewPhoto} src={fidelity + `capture-review-${back ? "back" : "front"}.png`} width={back ? 346 : 342} height={back ? 244 : 226} alt={`Ảnh minh hoạ mặt ${back ? "sau" : "trước"} CCCD`} />
        <FeedbackState title="" description="Hãy đảm bảo hình ảnh không bị mờ loá, mất góc. Bạn có thể chụp lại để có ảnh tốt hơn!" className={styles.reviewCopy} />
      </> : <>
        <FeedbackState variant="status" title={heading} description={description} className={styles.intro} />
        {face ? <>
          <Button variant="secondary" aria-label="Mô phỏng chụp khuôn mặt" className={styles.faceFrame} onClick={() => router.push("/driver-care/fidelity/processing?brand=gsm&embedded=1")}>
            <Image unoptimized src={asset + "b743a.png"} width={643} height={360} alt="Khuôn mặt minh hoạ" className={styles.facePhoto} />
            {["c9d1f", "3b9d4", "b0345", "5574b"].map((name, i) => <Image unoptimized key={name} src={asset + name + ".svg"} width={138} height={188} alt="" className={styles["arc" + i]} />)}
          </Button>
          <FeedbackState title="" className={styles.faceHint} description={state === "face-framed" || faceGuide ? "Di chuyển khuôn mặt vào khung hình" : "{Hướng dẫn ở đây}"} />
        </> : qr ? <>
          <div className={styles.qrFrame}><Image unoptimized src={fidelity + "capture-document.png"} width={934} height={552} alt="Mã QR minh hoạ trên CCCD" /><div className={styles.scanLine} aria-hidden="true" /></div>
          <TextButton className={styles.noCard} size="24" onClick={() => router.push("/driver-care/fidelity/cccd?state=empty&brand=gsm&embedded=1")}><ScanLine size={24} />Không mang theo CCCD?</TextButton>
        </> : <div className={styles.documentFrame}>
          {framed && <Image unoptimized className={styles.document} src={fidelity + "capture-document.png"} width={335} height={210} alt="CCCD minh hoạ trong khung chụp" />}
          <Image unoptimized className={styles.corners} src={fidelity + "capture-corners.svg"} width={313} height={211} alt="" />
        </div>}
      </>}
    </section>
    <FixedBottom showHomeIndicator className={styles.footer}>
      {review ? <div className={styles.actions}><Button variant="secondary" onClick={() => go(back ? "back-ready" : "front-ready")}>Label</Button><Button onClick={() => back ? router.push("/driver-care/fidelity/info?brand=gsm&embedded=1") : go("back-ready")}>Label</Button></div> : !qr && !face ? <Button className={styles.shutter} aria-label="Chụp ảnh minh hoạ" onClick={() => go(back ? "back-review" : "front-review")}><Image unoptimized src={fidelity + "capture-shutter.svg"} width={81} height={81} alt="" /></Button> : null}
    </FixedBottom>
    {busy && <div className={styles.busy} role="status" aria-label="Đang xử lý"><LoaderCircle size={qr ? 105 : 64} />{qr && <p>Đang xác thực</p>}</div>}
    <BottomSheet open={showTerms} onClose={() => go("qr-ready")} className={styles.terms}>
      <div className={styles.legal}><h1>{terms.title}</h1><p>{terms.body}</p></div>
      <FixedBottom showHomeIndicator className={styles.termsFooter}><Button className="w-full" onClick={() => go("qr-ready")}>Đã hiểu</Button></FixedBottom>
    </BottomSheet>
    <BottomSheet open={faceGuide} title="Chụp ảnh khuôn mặt" onClose={() => go("face-ready")} onBack={() => go("face-ready")} closeIcon="x" className={styles.guide}>
      <div className={styles.guidance}>{guidance.map(([Icon, text]) => <div key={text}><Icon size={48} /><p>{text}</p></div>)}</div>
      <FixedBottom showHomeIndicator className={styles.guideFooter}><Button className="w-full" onClick={() => go("face-ready")}>Bắt đầu chụp</Button></FixedBottom>
    </BottomSheet>
  </main>
}

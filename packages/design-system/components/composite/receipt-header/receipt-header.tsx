/* Shipped product implementation; see spec.json. ARCHITECTURE §4. */
import { Header } from "../header/header";
import { size as productSize } from "../../../../tokens/generated/size";
import "../../ui/products.css";
import "../../ui/receipt-header.css";
const texture = new URL("../../ui/assets/result-shader.webp", import.meta.url)
    .href,
  mark = new URL("../../ui/assets/vinpay-glass.webp", import.meta.url).href;
/** Current history-frame result header: exact cached shader texture, foil and original VinPay brand assets. */
export function ReceiptHeader() {
  return (
    <header data-slot="receipt-header" className="vsp-receipt-header">
      <img
        data-slot="receipt-header-receipt-texture"
        className="vsp-receipt-texture"
        src={texture}
        alt=""
        aria-hidden="true"
      />
      <svg
        data-slot="receipt-header-receipt-foil"
        className="vsp-receipt-foil"
        viewBox="0 0 480 370"
        aria-hidden="true"
      >
        <g fill="none" stroke="currentColor" strokeWidth=".55">
          {Array.from({ length: 45 }, (_, i) => (
            <path
              key={i}
              d={`M${-170 + i * 16} -40 C${-320 + i * 16} 160 ${
                -90 + i * 16
              } 210 ${-260 + i * 16} 410`}
            />
          ))}
        </g>
      </svg>
      <Header showNavigationBar={false} background={false} textTheme="white" />
      <div
        data-slot="receipt-header-receipt-logo"
        className="vsp-receipt-logo"
        aria-label="VinPay"
      >
        <img
          data-slot="receipt-header-receipt-glass-mark"
          className="vsp-receipt-glass-mark"
          src={mark}
          alt=""
          width={productSize["vp-light"]["size-product-bank-logo"]}
          height={productSize["vp-light"]["size-product-mismatch-art-width"]}
        />
        <svg
          data-slot="receipt-header-receipt-mono-mark"
          className="vsp-receipt-mono-mark"
          aria-hidden="true"
          width={productSize["vp-light"]["size-product-bank-logo"]}
          height={productSize["vp-light"]["size-product-bank-mark"]}
          viewBox="0 0 30.8 18.5325"
          fill="currentColor"
        >
          <path d="M11.6449 5.06926L0 5.06003L12.6749 18.5325H19.9738L22.0412 16.298L11.6449 5.06926Z" />
          <path d="M14.8383 8.53937H22.0312L22.0407 16.298L30.8 6.8335L30.7901 2.44141e-05H22.7403L14.8383 8.53937Z" />
        </svg>
        <span
          data-slot="receipt-header-receipt-wordmark"
          className="vsp-receipt-wordmark"
          aria-hidden="true"
        />
      </div>
    </header>
  );
}

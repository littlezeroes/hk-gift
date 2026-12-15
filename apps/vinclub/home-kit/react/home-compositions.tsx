import type {ReactNode} from 'react';

/** Layout anatomy lives in DLS; the consumer supplies search policy and banners. */
export function HomeSearchFrame({children}:{children:ReactNode}){
 return <section className="gold-search gold-source-search" aria-label="Tìm kiếm">{children}</section>;
}
export function DiscoveryRail({children}:{children:ReactNode}){
 return <section className="gold-news gold-discovery-cards gold-discovery-rail" aria-label="Gợi ý dành cho bạn. Vuốt ngang để xem thêm">{children}</section>;
}

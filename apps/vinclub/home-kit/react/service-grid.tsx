import type {ReactNode} from 'react';
export function ServiceGrid({children,count}:{children:ReactNode;count:number}){return <div className="vh-service-grid" data-payment-count={count}>{children}</div>}

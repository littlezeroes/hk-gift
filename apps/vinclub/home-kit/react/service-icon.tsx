import type {ReactNode} from 'react';
export function ServiceIcon({children,treatment}:{children:ReactNode;treatment:'outline'|'duotone'}){return <span className="vh-service-glyph" data-treatment={treatment} aria-hidden="true">{children}</span>}

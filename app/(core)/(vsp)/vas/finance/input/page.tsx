import {redirect} from "next/navigation";
import {legacyVasDestination,type LegacyQuery} from "../../_lib/legacy-routes";
/** Legacy registry entry; reuses the current VAS implementation. */
export default async function LegacyEntry({searchParams}:{searchParams:Promise<LegacyQuery>}){redirect(legacyVasDestination("finance-input",await searchParams));}

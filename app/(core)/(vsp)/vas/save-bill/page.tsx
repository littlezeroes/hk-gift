import {redirect} from "next/navigation";
import {legacyVasDestination,type LegacyQuery} from "../_lib/legacy-routes";
export default async function LegacyEntry({searchParams}:{searchParams:Promise<LegacyQuery>}){redirect(legacyVasDestination("save-bill",await searchParams));}

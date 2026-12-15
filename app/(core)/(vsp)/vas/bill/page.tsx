import {VasScreen} from "../_components/vas-screen";
import {ServiceGrid} from "../_components/service-grid";
/** Restore the bill-category entry referenced by VAB-bill using existing VAS components. */
export default function BillCategories(){return <VasScreen id="bill-categories" largeTitle="Thanh toán hóa đơn"><ServiceGrid services={["electric","water","internet","tv"]} columns={4}/></VasScreen>;}

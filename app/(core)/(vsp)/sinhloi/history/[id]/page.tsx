"use client"
import {useParams,useRouter} from '@registry/lib/preview-navigation';
import {ReceiptDetailScreen} from '../../../core-wallet/flows/_receipt-adapter';
import {HistoryFrame} from '@registry/blocks/phone-frame/history-frame';
import { WalletEmptyState as EmptyState } from '@vsp/design-system/components/composite/feedback-state/feedback-state';
import {MOCK_TRANSACTIONS_FULL} from '../../data';
import {earnReceipt} from '../../_history-data';
import { useBrandWalletText as useBrandText } from "@core-app/(vsp)/core-wallet/_brand-name"
export default function EarnHistoryDetail(){
  const bt = useBrandText()
 const params=useParams(),router=useRouter(),tx=MOCK_TRANSACTIONS_FULL.find(t=>t.id===params.id);
 const back=()=>router.push('/sinhloi/history');
 if(!tx)return <HistoryFrame title="Chi tiết giao dịch" plainHeader scenarioId="earn-history-missing" onBack={back}><EmptyState emptyKind="search" title="Không tìm thấy giao dịch" actionLabel="Quay lại" actionVariant="text" actionProps={{onClick:back}}/></HistoryFrame>;
 return <ReceiptDetailScreen data={earnReceipt(tx,bt)} onClose={back}/>;
}

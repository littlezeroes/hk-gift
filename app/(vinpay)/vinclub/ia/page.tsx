import type { Metadata } from 'next'
import IABoard from './board'

export const metadata: Metadata = { title: 'VinClub · Kiến trúc thông tin', description: 'IA cho Voucher, Bán vé, Gamification và Hạng nhân viên.' }
export default function InformationArchitecturePage() { return <IABoard /> }

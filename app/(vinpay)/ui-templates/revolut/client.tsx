"use client"

import TemplateBrowser from "../../_template-browser/browser"
import { templates } from "./catalog"

export default function RevolutPatterns() {
  return <TemplateBrowser app="revolut" appName="Revolut" templates={templates} snapshot={{
    date: "26/05/2025",
    versionId: "aa23fa4c-2ecb-4027-b126-335f9fcd86b1",
    sourceUrl: "https://mobbin.com/screens/48b789cf-a061-4e74-b3f2-e553d3e885e5",
    verified: false,
    note: "15 template dùng cùng phiên bản nguồn 26/05/2025. Đây là mốc mới nhất tìm thấy qua tìm kiếm Mobbin; chưa xác nhận được danh sách phiên bản mới nhất của app.",
  }} />
}

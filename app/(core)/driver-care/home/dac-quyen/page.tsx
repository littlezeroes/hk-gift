"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useDC } from "../../_ui"

/* Đặc quyền → chuyển hướng sang màn Hạng */
export default function Redirect() {
  const router = useRouter()
  const { href } = useDC()
  useEffect(() => { router.replace(href("/driver-care/hang")) }, [router, href])
  return null
}

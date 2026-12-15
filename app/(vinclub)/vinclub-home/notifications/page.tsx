"use client";
import {useRouter} from "next/navigation";
import {GoldNotifications} from "../visual-10/gold-notifications";
export default function NotificationsPreview(){const router=useRouter();return <GoldNotifications preview onClose={()=>router.push("/vinclub-home/v15")}/>}

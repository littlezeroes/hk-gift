"use client"
import FlowPreviewRuntime from "../runtime"
import { PaymentRoute } from "../payment-route"

export default function PaymentFlowPreview() { return <FlowPreviewRuntime renderRoute={PaymentRoute} /> }

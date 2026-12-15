/** Server biết ?brand=gsm → bật màn chờ SDK ngay từ HTML đầu (không lộ màn bên dưới trong lúc chờ hydrate). */
export function sdkLoadingFor(q: Record<string, string | string[] | undefined>) { return q.brand === "gsm" && !q.arrive && q.sdkLoading !== "0" }

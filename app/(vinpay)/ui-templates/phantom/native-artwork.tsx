/** Editable monochrome network badges observed in the Receive reference. */
export function ReceiveNetworkIcon({network}:{network:string}) {
  const bitcoin=network==='Bitcoin';
  return <svg className="ph-receive-native-icon" width="40" height="40" viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="10" fill="var(--ph-receive-logo-bg)"/><g fill="var(--ph-receive-logo-ink)">
    {network==='Solana'&&<path d="M13 10h17l-4 5H9Zm-4 8h17l4 5H13Zm4 8h17l-4 5H9Z"/>}
    {network==='Ethereum'&&<><path d="m20 7-7 12 7 4 7-4Zm-7 14 7 12 7-12-7 4Z"/><path d="m20 9-5 10 5-2 5 2Z" fill="var(--ph-receive-logo-bg)" opacity=".35"/></>}
    {bitcoin&&<><path d="M14 11h9c7 0 8 8 3 10 6 2 5 10-2 10H14v-3h2V14h-2Zm6 3v6h3c3 0 3-6 0-6Zm0 9v5h4c3 0 3-5 0-5Z"/><path d="M18 7h2v5h-2Zm5 0h2v5h-2ZM18 30h2v4h-2Zm5 0h2v4h-2Z"/></>}
    {network==='Robinhood Chain'&&<path d="M12 33c3-15 6-21 17-24-1 11-5 17-13 17l8-12c-6 4-9 10-12 19Z"/>}
    {network==='Monad'&&<path fillRule="evenodd" d="M17 9c2-2 4-2 6 0l8 8c2 2 2 4 0 6l-8 8c-2 2-4 2-6 0l-8-8c-2-2-2-4 0-6Zm1 5-5 5c-1 1-1 2 0 3l5 5c1 1 2 1 3 0l5-5c1-1 1-2 0-3l-5-5c-1-1-2-1-3 0Z"/>}
    {network==='Base'&&<rect x="10" y="10" width="20" height="20"/>}
    {network==='Sui'&&<><path d="M20 8c-3 5-9 11-9 17a9 9 0 0 0 18 0c0-6-6-12-9-17Zm0 4c3 5 7 9 7 13a7 7 0 0 1-14 0c0-4 4-8 7-13Z"/><path d="M17 17c-4 7 9 6 6 14" fill="none" stroke="var(--ph-receive-logo-ink)" strokeWidth="1.7"/></>}
    {network==='Polygon'&&<path d="m20 15-6-4-6 4v8l6 4 6-4m0-6 6-4 6 4v8l-6 4-6-4m-6-6 12 6" fill="none" stroke="var(--ph-receive-logo-ink)" strokeWidth="2.3" strokeLinejoin="round"/>}
    {network==='HyperEVM'&&<path d="M8 15c5-9 8 4 12 4s7-13 12-4c5 9-1 18-6 12-3-5-4-5-6-5s-3 0-6 5c-5 6-11-3-6-12"/>}
  </g></svg>;
}

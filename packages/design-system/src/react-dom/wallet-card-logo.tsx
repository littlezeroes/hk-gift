/** V-Smart on the two financial cards, VinClub on VPoint. Shared optical frame. */
export function WalletCardLogo({kind}:{kind:"balance"|"earn"|"vpoint"}) {
 return <span className="vh-card-logo" data-kind={kind} data-symbol={kind==="vpoint"?"vinclub":"vsmart"} data-material="foil" aria-hidden="true"><i className="vh-card-logo-foil"/></span>;
}

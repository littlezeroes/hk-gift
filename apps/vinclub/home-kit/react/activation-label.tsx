const LABELS=["Kích hoạt ngay","Sinh lời 5.7%"];
/** A fixed-width text track keeps the adjacent VPoint summary still. */
export function ActivationLabel(){
 return <span className="gold-activation-rotator" aria-hidden="true"><span className="gold-activation-track">{[...LABELS,LABELS[0]].map((label,index)=><span key={index}>{label}</span>)}</span></span>;
}

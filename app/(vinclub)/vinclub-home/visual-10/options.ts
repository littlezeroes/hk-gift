export const visuals = [
 {id:"V01",name:"Champagne Atelier",material:"Champagne · brushed",description:"Mặt vàng champagne, ánh chải mịn; ví tiện ích ngà sáng, chữ mực đậm.",source:"holo-cash-card",palette:"gold"},
 {id:"V02",name:"Platinum Mist",material:"Silver · soft light",description:"Bạc lạnh với vùng sáng rộng, cạnh card dịu; giữ khoảng trắng sạch.",source:"frost-card-controls",palette:"silver"},
 {id:"V03",name:"Carbon & Gold",material:"Carbon · gold reflection",description:"Card carbon trên home sáng, một vệt vàng phản xạ; tiện ích màu kem.",source:"holo-cash-card",palette:"graphite"},
 {id:"V04",name:"Garnet Silk",material:"Wine · satin",description:"Đỏ rượu VinClub trên mặt satin, typography trắng rõ; utility blush nhẹ.",source:"apex-review-relief",palette:"wine"},
 {id:"V05",name:"Porcelain Club",material:"Porcelain · tonal",description:"Card trắng sứ gần màu nền, nhận khối bằng mép sáng và bóng rất nhẹ.",source:"pearl-jewel-drawer",palette:"pearl"},
 {id:"V06",name:"Warm Taupe",material:"Taupe · bronze haze",description:"Kim loại taupe ấm; phản chiếu đồng nhẹ, chữ nâu mực và utility cát sáng.",source:"ingot-coin-switch",palette:"gold"},
 {id:"V07",name:"Holographic Pearl",material:"Pearl · prismatic",description:"Nền ngọc trai với sắc lạnh/ấm đổi theo ánh sáng; giữ chữ và số trung tính.",source:"glass-orb-shelf",palette:"pearl"},
 {id:"V08",name:"Brushed Brass",material:"Brass · fine grain",description:"Vàng đồng chải thẳng từ chất liệu nguồn VinClub; ánh cạnh đậm, mặt thẻ rõ.",source:"foil-stamp-button",palette:"gold"},
 {id:"V09",name:"Graphite Satin",material:"Graphite · silver light",description:"Graphite satin, vùng sáng bạc hẹp; utility xám sương, nền home trắng.",source:"liquid-metal-swap",palette:"graphite"},
 {id:"V10",name:"Ivory Gold Edge",material:"Ivory · gold edge",description:"Mặt ngà với cạnh gold rất mảnh; ít texture, cảm giác nhẹ và kín đáo.",source:"tassel-gift-certificate",palette:"pearl"},
 {id:"V11",name:"Lacquer Gold",material:"Black lacquer · champagne",description:"Card liquid glass, background shader champagne, sheet nội dung sáng.",source:"lacquer",palette:"gold"},
 {id:"V12",name:"Obsidian Platinum",material:"Obsidian · platinum",description:"Card liquid glass, background shader bạc lạnh, sheet nội dung sáng.",source:"lacquer",palette:"silver"},
 {id:"V13",name:"Noir Ivory",material:"Noir · ivory",description:"Card liquid glass, background shader ngà ấm, sheet nội dung sáng.",source:"lacquer",palette:"pearl"},
 {id:"V14",name:"Ruby Flow",material:"Red–black shader · smooth gold",description:"Clone V11 layout 2, QR shader đỏ–đen và thẻ vàng chuyển màu mềm.",source:"lacquer",palette:"gold"},
] as const;
export type VisualId=typeof visuals[number]["id"];

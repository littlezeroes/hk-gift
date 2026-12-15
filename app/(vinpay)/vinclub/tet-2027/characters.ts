import { characterStyle, type GameStyle } from "./game-style"
export const CHARACTERS={
 bamboo:{name:"Lộc An",trait:"Điềm tĩnh · Luôn giúp bạn",motion:"nod",start:"Mình lấy từng món nhé.\nAn sẽ chỉ bạn cách chơi.",resume:"An đã giữ màn chơi rồi.\nMình tiếp tục nhé!",next:"Bạn làm tốt lắm.\nMình chơi màn tiếp nhé.",complete:"Đủ món rồi, giỏi lắm!\nMình cùng mở quà nhé.",win:"Cứ từng bước một, bạn đã làm được rồi!",lost:"Không sao đâu. An sẽ cùng bạn thử lại."},
 vinyl:{name:"Lộc Bắp",trait:"Tinh nghịch · Thích thử thách",motion:"bounce",start:"Sẵn sàng chưa?\nThử ghép một hàng thật dài!",resume:"Bắp chờ bạn nãy giờ!\nChơi tiếp thôi nào!",next:"Đỉnh quá!\nThử sức màn tiếp với Bắp!",complete:"Thắng cả 3 màn rồi!\nMở quà ăn mừng thôi!",win:"Đỉnh quá! Bắp biết bạn làm được mà!",lost:"Suýt được rồi! Thử một lần nữa với Bắp nhé."},
 jelly:{name:"Lộc Mây",trait:"Tò mò · Mê khám phá",motion:"float",start:"Trong giỏ có gì nhỉ?\nCùng Mây khám phá nhé!",resume:"Mình còn một giỏ đang gom.\nKhám phá tiếp với Mây nhé!",next:"Màn sau có món gì nhỉ?\nMình cùng xem nào!",complete:"Bất ngờ đang ở trong hộp!\nCùng Mây mở thử nhé.",win:"Ồ, mình đã tìm đủ món rồi! Cùng xem quà nhé.",lost:"Mình thử nước đổi khác nhé. Mây vẫn ở đây!"},
} as const
export const characterFor=(style:GameStyle)=>CHARACTERS[characterStyle(style) as keyof typeof CHARACTERS]
export function characterDialogue(style:GameStyle,done:number,resumable:boolean,hasChest:boolean):readonly string[]{
 const c=characterFor(style),sourceStyle=characterStyle(style)
 const first=resumable?c.resume:done===3?hasChest?c.complete:"Bạn đã chơi xong rồi!\nMở Túi quà để xem quà nhé.":done>0?c.next:c.start
 const tips=sourceStyle==='bamboo'?["Đổi chỗ hai món cạnh nhau,\nghép thành hàng từ 3 món.","An ở trong phần hướng dẫn.\nMình thử một nước đổi nhé!"]:sourceStyle==='jelly'?["Ghép ngang hay ghép dọc?\nCùng Mây tìm nước đổi nhé!","Lấy đủ món trước khi hết lượt.\nGhép liên tiếp sẽ có combo!"]:["Ghép hàng 4, hàng 5?\nBắp thử thách bạn đấy!","Combo không tốn thêm lượt.\nTính nước đổi thật khéo nhé!"]
 return[first,...tips]
}

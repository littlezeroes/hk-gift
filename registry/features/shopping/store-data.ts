/** PRD-MKP-01 EP_MSTO / Q10 / Q13. Labels, groups and MVP availability follow the source PRD. */
export type ShoppingStore = {id:string;label:string;icon:string;dest:string;soon?:boolean}
export const shoppingStoreGroups: {id:string;title:string;items:ShoppingStore[]}[] = [
  {id:'vingroup',title:'Sản phẩm & Dịch vụ Vingroup',items:[
    {id:'events',label:'Sự kiện',icon:'events',dest:'events'},
    {id:'offers',label:'Ưu đãi',icon:'deals',dest:'offers'},
    {id:'stay',label:'Khách sạn',icon:'stay',dest:'promotion',soon:true},
    {id:'parks',label:'Vui chơi',icon:'experience',dest:'promotion',soon:true},
    {id:'map',label:'Vinhomes',icon:'property-model',dest:'map'},
    {id:'home',label:'Dự án BĐS',icon:'home',dest:'home'},
    {id:'car',label:'Xe điện',icon:'car',dest:'car'},
    {id:'health',label:'Đặt lịch khám',icon:'health',dest:'hub',soon:true},
  ]},
  {id:'essential',title:'Dịch vụ thiết yếu',items:[
    {id:'fashion',label:'Thời trang',icon:'fashion',dest:'hub',soon:true},
    {id:'consumer',label:'Tiêu dùng',icon:'consumer',dest:'hub',soon:true},
    {id:'electronics',label:'Điện tử',icon:'electronics',dest:'hub',soon:true},
    {id:'flight',label:'Vé máy bay',icon:'flight',dest:'hub',soon:true},
  ]},
]

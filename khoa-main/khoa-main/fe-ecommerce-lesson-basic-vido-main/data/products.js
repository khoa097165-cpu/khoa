// data/products.js – mock dataset
export const PRODUCTS = [
  // 💍 Nhẫn vàng
  {
    id: 1,
    name: "Vàng Vàng-Trắng 18K Tròn Kim Cương Nhẫn Mutia",
    price: 39000000,
    stock: 3,
    category: "nhan", // <── Danh mục
    image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcRf6j5GVddXB49gSUHNRmjRa0lF49xyL9879OJGv2XCYueYUK6dt_98lVT24d33gmeuo5xEwV7ASJ1w-pqD0d_X0f6SYVpkc_V-MGkL1N7HlWOqMYx8v_7BcQ",
    description: "Nhẫn GLAMIRA Mutia."
  },
  {
    id: 2,
    name: "Nhẫn Nữ Vàng Vàng 18K - N1.0019.1",
    price: 8100000,
    stock: 5,
    category: "nhan",
    image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcRvGf0AGYiBRFqkcckBxVyWDsNdEcsAEyWlgBTRZauVqgXEeVmtUJht9oi4fwuiQFCpyl8YEH5WA_4jlBglwELqaY6QHi2GAHorf_KRQtnzlB1edZ_CN1rFOQ",
    description: "Nhẫn vàng nữ cao cấp, tinh xảo, sang trọng."
  },
  {
    id: 4,
    name: "Nhẫn Cưới Vàng Vàng 18K - MTNC0516",
    price: 34000000,
    stock: 7,
    category: "nhan",
    image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQkvyHDlzbo3HRWriZoT7Fs1Mfztcu5tnE9XTeblMUM4O-ge2MWRgECH3JYJBZ-mtIll-6rzlVUDOKsgXfEx0jF0f2V3WrfW6YsKDoAxyHQtrcn2ovaKNQm",
    description: "Giá nhẫn cưới là 1 cặp (2 chiếc), có thể thay đổi theo ni tay & trọng lượng vàng."
  },
  {
    id: 5,
    name: "Nhẫn Nữ Vàng Vàng 18K - N3.3311",
    price: 8000000,
    stock: 5,
    category: "nhan",
    image: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcQ5Iwq43HtmE5TJ-6uvmqtKs0QEpjqoNTjSuiV83Dq4S-oEzXh45ksuVlz0kHmZl2PtJzDdVXcSG8_kusYiphGMd3PmuuGpsSiwMOJi2XFvQCEU3p7KnlVC",
    description: "Nhẫn nữ vàng 18K tinh tế, phù hợp mọi phong cách."
  },
  {
    id: 6,
    name: "Nhẫn Nữ Vàng Vàng 18K - N1.0572",
    price: 11000000,
    stock: 5,
    category: "nhan",
    image: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcSn5kvuEdOxxzt8j5Yg7KxAqfqNQVA_24493S-eOFGlZwBKPepu1pLs_kC3AXnLrQbBaF-hF7fCEXu0Ki5hwcyg507BTayJHVJp-We4vLr7AB8YoRYejlgf1Q",
    description: "Giá sản phẩm thay đổi tùy theo trọng lượng vàng."
  },
  {
    id: 7,
    name: "Nhẫn Vàng 18K PNJ 0000Y060873 - 13",
    price: 15300000,
    stock: 5,
    category: "nhan",
    image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcTmDPMFDZo4KpTcHV3SQj2jX62SVS9C2rn2IrRvyAMKQg3G299vb_wJh52JcuEC4Tv--R8uMPMZy_spfyDgK3Ay6CB87vwMLNDF70im3sMuHWuR39-6f8e_bcs",
    description: "Nhẫn vàng PNJ sang trọng, phù hợp làm quà tặng."
  },

  // 🧧 Vàng miếng / Linh vật
  {
    id: 3,
    name: "Kim Hợi Phú Quý Vàng 24K 9999",
    price: 2500000,
    stock: 6,
    category: "linhvat",
    image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcRy0mTIDcNl3fVaLnbso9aOD89prHF1Lch2iCOAGq5qwjrSvvnehlkVF7lVEEIUlHoVYNK2B76__GvWz25ecSZHSLhSCBM2b_vye1Ty89WDLR67iQWvsC35igeJ",
    description: "Tượng vàng Kim Hợi – biểu tượng của tài lộc, may mắn."
  },
  {
    id: 9,
    name: "Tượng Rồng Vàng Kim Long Đại Cát",
    price: 35000000,
    stock: 5,
    category: "linhvat",
    image: "https://product.hstatic.net/200000264535/product/kim_long_dai_ca_900_785ba9ec4b83433ea1d60f00b4c150d9_master.jpeg",
    description: "Tượng Rồng Kim Long Đại Cát mạ vàng là quà tặng mạ vàng cao cấp nằm trong BST Rồng Vàng của Golden Gift Việt Nam, với thiết kế đẹp mắt, sang trọng, tượng Rồng Kim Long Đại Cát là qùa tặng ý nghĩa cho sếp, khách hàng, đối tác VIP, người thân trong năm mới 2024."
  },
    {
    id: 10,
    name: "Tượng Hổ Vàng Tài Lộc",
    price: 13000000,
    stock: 5,
    category: "linhvat",
    image: "https://product.hstatic.net/200000264535/product/tuong-ho-tai-loc-1_925d3aec22124d5ab95434639d84da63_master.jpg",
    description: "Tượng Hổ Vàng Tài Lộc là linh vật ý nghĩa năm 2022, nằm trong bộ sưu tập tượng Hổ năm Nhâm Dần. Đây là vật phẩm phong thuỷ ý nghĩa đem đến tài lộc, thành công và thăng tiến cho người nhận. Do vậy, tượng Hổ Vàng Tài Lộc là quà tặng độc đáo, ấn tượng trong những dịp lễ tết, tân gia, sinh nhật hay mừng lên chức...."
  },
    {
    id: 11,
    name: "Mô hình thuyền buồm mạ vàng 24K cỡ đại – TB-46",
    price: 6150000,
    stock: 5,
    category: "linhvat",
    image: "https://ngoctaman.vn/wp-content/uploads/2024/11/TB46-01.jpg",
    description: "VThuyền buồm mạ vàng 24k cỡ đại (TB-46)."
  },
    {
    id: 12,
    name: "Rắn vàng Tài lộc",
    price: 6000000,
    stock: 5,
    category: "linhvat",
    image: "https://product.hstatic.net/200000264535/product/ran_vang_tai_loc_36793271eadc49e4a2297675a7fe0471_master.jpeg",
    description: "Tượng Rắn Tài Lộc mạ vàng do Golden Gift Việt Nam chế tác với dáng ngồi vững chãi, đầu ngẩng cao hiên ngang, phần thân uốn lượn mềm mại quấn quanh thỏi vàng chữ Lộc mang ý nghĩa cầu chúc năm mới tài lộc dồi dào, may mắn và bình an. Đây là món quà ý nghĩa dành tặng sếp, đối tác, người bạn trân quý trong dịp xuân Ất Tỵ 2025.."
  }
];

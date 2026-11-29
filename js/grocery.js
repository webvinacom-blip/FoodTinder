// ══════════════════════════════════════════════════════════════════════
// FOODFINDER - MỤC TẠP HOÁ & ĐỒ ĂN VẶT THEO CỬA HÀNG (STORE-CENTRIC SNACKS)
// ══════════════════════════════════════════════════════════════════════
// 1. Chỉ tập trung vào ĐỒ ĂN VẶT & MÓN ĂN CHƠI (Khô gà, Khô bò, Hạt điều,
//    Macca, Hạnh nhân, Hướng dương, Bánh tráng, Trái cây sấy, Cơm cháy...).
// 2. Kết quả hiển thị theo TỪNG CỬA HÀNG ĂN VẶT để người dùng gom đơn tiện lợi.
// 3. Cho phép tìm kiếm & lọc nhanh theo món ăn vặt / hương vị / quy cách.
// 4. Modal chi tiết tiệm cho phép tick chọn nhiều món, tính tổng tạm tính & đặt hàng.
// 5. Cấu trúc dữ liệu chuẩn hóa, tương thích link tiếp thị liên kết (Affiliate & SubID).
// ══════════════════════════════════════════════════════════════════════

// ── 1. DANH MỤC CẢM XÚC ĂN VẶT (SIDEBAR TRÁI) ──
const SNACK_COLLECTIONS = [
  { id: 'all', label: 'Tất cả tiệm ăn vặt', emoji: '✨', desc: 'Toàn bộ cửa hàng Mall & Yêu thích+' },
  { id: 'dried_meat', label: 'Khô gà & Khô bò', emoji: '🍗', desc: 'Khô gà lá chanh, khô bò que, khô heo cháy tỏi' },
  { id: 'nuts', label: 'Hạt điều & Macca', emoji: '🥜', desc: 'Hạt điều Bình Phước, macca Đắk Lắk, hạnh nhân, hạt dẻ' },
  { id: 'dried_fruits', label: 'Trái cây sấy giòn', emoji: '🥭', desc: 'Mít sấy, xoài sấy dẻo, khoai lang mật, chuối mè' },
  { id: 'rice_paper', label: 'Bánh tráng & Da heo', emoji: '🫓', desc: 'Bánh tráng phơi sương, da heo lắc phô mai, bánh tráng bơ' },
  { id: 'movie_snack', label: 'Cơm cháy & Que cay', emoji: '🍿', desc: 'Cơm cháy chà bông, rong biển cháy tỏi, snack ăn vặt' },
  { id: 'specialty', label: 'Đặc sản ăn vặt Xứ Nẫu', emoji: '🎁', desc: 'Mực cán rim me, cá mai chanh ớt, bánh ít lá gai' }
];

// ── 2. CHIP GỢI Ý NHANH THEO MÓN ĂN VẶT YÊU THÍCH ──
const SNACK_DISH_CHIPS = [
  { id: 'all', label: 'Tất cả', emoji: '✨' },
  { id: 'khoga', label: 'Khô gà', emoji: '🍗', keywords: ['khô gà', 'kho ga', 'lá chanh', 'bơ tỏi'] },
  { id: 'khobo', label: 'Khô bò', emoji: '🥩', keywords: ['khô bò', 'kho bo', 'bò que', 'bò miếng'] },
  { id: 'hatdieu', label: 'Hạt điều', emoji: '🥜', keywords: ['hạt điều', 'hat dieu', 'điều rang'] },
  { id: 'hatmacca', label: 'Hạt / Macca', emoji: '🌰', keywords: ['macca', 'hạnh nhân', 'hạt dẻ', 'hướng dương', 'óc chó'] },
  { id: 'traicaysay', label: 'Trái cây sấy', emoji: '🥭', keywords: ['mít sấy', 'xoài sấy', 'khoai lang', 'trái cây sấy', 'chuối sấy'] },
  { id: 'banhtrang', label: 'Bánh tráng', emoji: '🫓', keywords: ['bánh tráng', 'banh trang', 'phơi sương', 'muối nhuyễn'] },
  { id: 'snack', label: 'Snack & Ăn vặt', emoji: '🍿', keywords: ['snack', 'cơm cháy', 'da heo', 'rong biển', 'bim bim', 'que cay'] }
];

// ── 3. CHIP LỌC THEO HƯƠNG VỊ / ĐẶC ĐIỂM ──
const SNACK_FLAVOR_CHIPS = [
  { id: 'all', label: 'Tất cả vị', emoji: '🌈' },
  { id: 'cay', label: 'Vị Cay', emoji: '🌶️', keywords: ['cay', 'cháy tỏi', 'sa tế', 'ớt'] },
  { id: 'khongcay', label: 'Ít cay / Không cay', emoji: '🍃', keywords: ['không cay', 'ít cay', 'nguyên vị', 'sấy giòn', 'thanh mát'] },
  { id: 'manngot', label: 'Mặn ngọt', emoji: '🍯', keywords: ['mặn ngọt', 'chua ngọt', 'caramel', 'bơ tỏi', 'muối nhuyễn'] },
  { id: 'pack_nho', label: 'Hũ / Gói nhỏ', emoji: '📦', keywords: ['hũ pet', 'hũ 200g', 'hũ 250g', 'hũ 300g', 'gói zip'] }
];

// ── 4. CƠ SỞ DỮ LIỆU CỬA HÀNG ĐỒ ĂN VẶT & MÓN ĂN CHƠI (STORE-CENTRIC) ──
const SNACK_STORES = [
  {
    id: 'store_bebu',
    name: 'Tiệm Ăn Vặt Bé Bự',
    badge: 'Shopee Mall',
    badgeType: 'mall',
    avatar: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=160&q=80',
    coverImage: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
    location: 'TP. Quy Nhơn & Toàn quốc',
    deliverySpeed: 'Giao nhanh 1 - 2 ngày • Có Hỏa tốc',
    rating: 4.9,
    ratingCount: '148k+ đánh giá',
    followers: '320k+ người theo dõi',
    highlightTag: 'Freeship Xtra • Khô gà bơ tỏi & Bánh tráng phơi sương hot trend',
    category: 'dried_meat',
    tags: ['Khô gà', 'Khô bò', 'Bánh tráng', 'Da heo', 'Cơm cháy', 'Cay', 'Mặn ngọt', 'Hũ/Gói nhỏ'],
    affiliateUrl: '',
    externalUrl: 'https://shopee.vn/search?keyword=tiem+an+vat+be+bu',
    subId: 'store_bebu',
    items: [
      {
        id: 'bebu_khoga_300g',
        name: 'Khô gà lá chanh bơ tỏi giòn cay đậm vị',
        spec: 'Hũ pet nắp nhôm 300g',
        price: 68000,
        originalPrice: '89.000đ',
        discount: '-24%',
        image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=400&q=80',
        flavor: 'Cay giòn vừa, thơm lừng bơ tỏi & lá chanh tươi',
        tags: ['Khô gà', 'Cay', 'Mặn ngọt', 'Hũ/Gói nhỏ'],
        soldCount: '89.4k đã bán',
        rating: 4.9,
        affiliateUrl: '',
        subId: 'bebu_khoga_300g'
      },
      {
        id: 'bebu_khobo_que_250g',
        name: 'Khô bò que xé sợi vị cay nồng chuẩn vị',
        spec: 'Hũ pet 250g',
        price: 89000,
        originalPrice: '115.000đ',
        discount: '-22%',
        image: 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?auto=format&fit=crop&w=400&q=80',
        flavor: 'Cay thơm xé cay, thớ thịt bò mềm dai đậm đà',
        tags: ['Khô bò', 'Cay', 'Hũ/Gói nhỏ'],
        soldCount: '42.1k đã bán',
        rating: 4.9,
        affiliateUrl: '',
        subId: 'bebu_khobo_que_250g'
      },
      {
        id: 'bebu_banhtrang_ps',
        name: 'Bánh tráng phơi sương muối nhuyễn hành phi tép giòn',
        spec: 'Set 5 cuốn dẻo',
        price: 45000,
        originalPrice: '60.000đ',
        discount: '-25%',
        image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80',
        flavor: 'Mặn ngọt cay tê, bánh tráng dẻo thơm ngập topping',
        tags: ['Bánh tráng', 'Cay', 'Mặn ngọt', 'Hũ/Gói nhỏ'],
        soldCount: '120k+ đã bán',
        rating: 5.0,
        affiliateUrl: '',
        subId: 'bebu_banhtrang_ps'
      },
      {
        id: 'bebu_daheo_phomai',
        name: 'Da heo chiên giòn lắc phô mai béo ngậy',
        spec: 'Hũ pet 200g',
        price: 55000,
        originalPrice: '70.000đ',
        discount: '-21%',
        image: 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?auto=format&fit=crop&w=400&q=80',
        flavor: 'Giòn rụm tan trong miệng, thơm lừng vị phô mai',
        tags: ['Snack & Ăn vặt', 'Mặn ngọt', 'Hũ/Gói nhỏ'],
        soldCount: '34.8k đã bán',
        rating: 4.8,
        affiliateUrl: '',
        subId: 'bebu_daheo_phomai'
      },
      {
        id: 'bebu_comchay_chabong',
        name: 'Cơm cháy chà bông siêu ruốc giòn cay sốt mắm ớt',
        spec: 'Gói zip 250g',
        price: 49000,
        originalPrice: '65.000đ',
        discount: '-25%',
        image: 'https://images.unsplash.com/photo-1585647347483-22b66260dfff?auto=format&fit=crop&w=400&q=80',
        flavor: 'Cơm cháy giòn rụm, chà bông dày dặn ngập sốt',
        tags: ['Snack & Ăn vặt', 'Cay', 'Mặn ngọt'],
        soldCount: '58.2k đã bán',
        rating: 4.9,
        affiliateUrl: '',
        subId: 'bebu_comchay_chabong'
      },
      {
        id: 'bebu_bimbim_quecay',
        name: 'Bim bim que cay giòn tan tuổi thơ siêu cuốn',
        spec: 'Gói lớn 200g',
        price: 25000,
        originalPrice: '35.000đ',
        discount: '-28%',
        image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=400&q=80',
        flavor: 'Cay thơm giòn tan cày phim mê ly',
        tags: ['Snack & Ăn vặt', 'Cay'],
        soldCount: '75.6k đã bán',
        rating: 4.8,
        affiliateUrl: '',
        subId: 'bebu_bimbim_quecay'
      }
    ]
  },
  {
    id: 'store_taynguyen_nuts',
    name: 'Nông Sản Hạt Dinh Dưỡng Tây Nguyên',
    badge: 'Shopee Mall',
    badgeType: 'mall',
    avatar: 'https://images.unsplash.com/photo-1543157148-f819d16ae75b?auto=format&fit=crop&w=160&q=80',
    coverImage: 'https://images.unsplash.com/photo-1536591375315-1b83681e3be1?auto=format&fit=crop&w=800&q=80',
    location: 'Giao toàn quốc • 1-2 ngày',
    deliverySpeed: 'Đóng gói hút chân không / Hũ pet chắc chắn',
    rating: 5.0,
    ratingCount: '98k+ đánh giá',
    followers: '210k+ người theo dõi',
    highlightTag: 'Freeship Xtra • Hạt điều Bình Phước & Macca Đắk Lắk loại 1',
    category: 'nuts',
    tags: ['Hạt điều', 'Hạt / Macca', 'Hạnh nhân', 'Hạt dinh dưỡng', 'Ít cay/Không cay', 'Hũ/Gói nhỏ'],
    affiliateUrl: '',
    externalUrl: 'https://shopee.vn/search?keyword=hat+dieu+tay+nguyen+official',
    subId: 'store_taynguyen_nuts',
    items: [
      {
        id: 'tn_hatdieu_500g',
        name: 'Hạt điều rang củi Bình Phước vỏ lụa loại A cùi giòn béo',
        spec: 'Hũ tròn pet 500g',
        price: 115000,
        originalPrice: '145.000đ',
        discount: '-21%',
        image: 'https://images.unsplash.com/photo-1536591375315-1b83681e3be1?auto=format&fit=crop&w=400&q=80',
        flavor: 'Bùi béo giòn rụm, vị mặn nhẹ tự nhiên',
        tags: ['Hạt điều', 'Ít cay/Không cay', 'Hũ/Gói nhỏ'],
        soldCount: '94.6k đã bán',
        rating: 5.0,
        affiliateUrl: '',
        subId: 'tn_hatdieu_500g'
      },
      {
        id: 'tn_macca_500g',
        name: 'Hạt macca Đắk Lắk sấy nứt vỏ tự nhiên tặng kèm đồ khui',
        spec: 'Hũ pet 500g',
        price: 129000,
        originalPrice: '165.000đ',
        discount: '-22%',
        image: 'https://images.unsplash.com/photo-1543157148-f819d16ae75b?auto=format&fit=crop&w=400&q=80',
        flavor: 'Thơm béo bơ sữa tự nhiên, hạt to tròn đều',
        tags: ['Hạt / Macca', 'Ít cay/Không cay', 'Hũ/Gói nhỏ'],
        soldCount: '78.2k đã bán',
        rating: 4.9,
        affiliateUrl: '',
        subId: 'tn_macca_500g'
      },
      {
        id: 'tn_hanhnhan_bo_500g',
        name: 'Hạt hạnh nhân Mỹ rang bơ nguyên vỏ giòn bùi thơm lừng',
        spec: 'Hũ pet 500g',
        price: 120000,
        originalPrice: '150.000đ',
        discount: '-20%',
        image: 'https://images.unsplash.com/photo-1508746829417-e6f548d8d6ed?auto=format&fit=crop&w=400&q=80',
        flavor: 'Béo bùi ngậy bơ thơm phức',
        tags: ['Hạt / Macca', 'Ít cay/Không cay', 'Hũ/Gói nhỏ'],
        soldCount: '52.3k đã bán',
        rating: 4.9,
        affiliateUrl: '',
        subId: 'tn_hanhnhan_bo_500g'
      },
      {
        id: 'tn_huongduong_caramel',
        name: 'Hạt hướng dương vị caramel óc chó thơm giòn ăn vui miệng',
        spec: 'Gói zip 300g',
        price: 38000,
        originalPrice: '50.000đ',
        discount: '-24%',
        image: 'https://images.unsplash.com/photo-1514733670139-4d87a1941d55?auto=format&fit=crop&w=400&q=80',
        flavor: 'Ngọt thơm caramel, hạt mẩy giòn không khét',
        tags: ['Hạt / Macca', 'Mặn ngọt', 'Hũ/Gói nhỏ'],
        soldCount: '63.9k đã bán',
        rating: 4.9,
        affiliateUrl: '',
        subId: 'tn_huongduong_caramel'
      },
      {
        id: 'tn_hatde_cuoi_400g',
        name: 'Hạt dẻ cười Mỹ sấy muối giòn bùi không tẩy trắng',
        spec: 'Hũ pet 400g',
        price: 135000,
        originalPrice: '175.000đ',
        discount: '-23%',
        image: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=400&q=80',
        flavor: 'Bùi béo đậm vị muối nhẹ tự nhiên',
        tags: ['Hạt / Macca', 'Ít cay/Không cay', 'Hũ/Gói nhỏ'],
        soldCount: '41.5k đã bán',
        rating: 5.0,
        affiliateUrl: '',
        subId: 'tn_hatde_cuoi_400g'
      }
    ]
  },
  {
    id: 'store_dalat_fruits',
    name: 'Vườn Trái Cây Sấy Đà Lạt Farm',
    badge: 'Shopee Mall',
    badgeType: 'mall',
    avatar: 'https://images.unsplash.com/photo-1587132137056-bfbf0166836e?auto=format&fit=crop&w=160&q=80',
    coverImage: 'https://images.unsplash.com/photo-1550258987-190a2d41a8ba?auto=format&fit=crop&w=800&q=80',
    location: 'Đà Lạt & Giao toàn quốc',
    deliverySpeed: 'Đóng gói túi zip nhôm dày dặn bảo quản giòn lâu',
    rating: 4.9,
    ratingCount: '162k+ đánh giá',
    followers: '280k+ người theo dõi',
    highlightTag: 'Freeship Xtra • Mít sấy & Xoài sấy dẻo tự nhiên 100%',
    category: 'dried_fruits',
    tags: ['Trái cây sấy', 'Mít sấy', 'Xoài sấy', 'Ăn vặt healthy', 'Ít cay/Không cay', 'Hũ/Gói nhỏ'],
    affiliateUrl: '',
    externalUrl: 'https://shopee.vn/search?keyword=trai+cay+say+da+lat+farm',
    subId: 'store_dalat_fruits',
    items: [
      {
        id: 'dl_mit_say_500g',
        name: 'Mít sấy giòn xuất khẩu múi to dày không đường',
        spec: 'Túi zip bạc 500g',
        price: 79000,
        originalPrice: '105.000đ',
        discount: '-25%',
        image: 'https://images.unsplash.com/photo-1587132137056-bfbf0166836e?auto=format&fit=crop&w=400&q=80',
        flavor: 'Ngọt thơm tự nhiên của mít chín, giòn rụm không gắt dầu',
        tags: ['Trái cây sấy', 'Ít cay/Không cay'],
        soldCount: '110k+ đã bán',
        rating: 5.0,
        affiliateUrl: '',
        subId: 'dl_mit_say_500g'
      },
      {
        id: 'dl_xoai_deo_250g',
        name: 'Xoài sấy dẻo chua ngọt tự nhiên dẻo thơm chuẩn vị',
        spec: 'Túi zip 250g',
        price: 65000,
        originalPrice: '85.000đ',
        discount: '-24%',
        image: 'https://images.unsplash.com/photo-1550258987-190a2d41a8ba?auto=format&fit=crop&w=400&q=80',
        flavor: 'Chua ngọt thanh tao, dẻo mềm không xơ',
        tags: ['Trái cây sấy', 'Mặn ngọt', 'Hũ/Gói nhỏ'],
        soldCount: '86.4k đã bán',
        rating: 4.9,
        affiliateUrl: '',
        subId: 'dl_xoai_deo_250g'
      },
      {
        id: 'dl_khoai_mat_500g',
        name: 'Khoai lang sấy mật dẻo vàng óng thơm ngọt',
        spec: 'Túi zip 500g',
        price: 69000,
        originalPrice: '90.000đ',
        discount: '-23%',
        image: 'https://images.unsplash.com/photo-1596560548464-f010549b84d7?auto=format&fit=crop&w=400&q=80',
        flavor: 'Dẻo quánh tươm mật, bùi béo tự nhiên',
        tags: ['Trái cây sấy', 'Ít cay/Không cay'],
        soldCount: '48.9k đã bán',
        rating: 4.9,
        affiliateUrl: '',
        subId: 'dl_khoai_mat_500g'
      },
      {
        id: 'dl_chuoi_say_500g',
        name: 'Chuối sấy giòn mè gừng thơm lừng giòn tan',
        spec: 'Túi 500g',
        price: 45000,
        originalPrice: '60.000đ',
        discount: '-25%',
        image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=400&q=80',
        flavor: 'Thơm lừng gừng mè, ngọt dịu giòn rụm',
        tags: ['Trái cây sấy', 'Ít cay/Không cay'],
        soldCount: '35.2k đã bán',
        rating: 4.8,
        affiliateUrl: '',
        subId: 'dl_chuoi_say_500g'
      },
      {
        id: 'dl_thap_cam_500g',
        name: 'Thập cẩm rau củ quả sấy giòn Đà Lạt đủ vị',
        spec: 'Túi zip 500g',
        price: 65000,
        originalPrice: '85.000đ',
        discount: '-24%',
        image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=400&q=80',
        flavor: 'Đủ loại mít, chuối, khoai môn, khoai lang sấy giòn',
        tags: ['Trái cây sấy', 'Ít cay/Không cay'],
        soldCount: '62.7k đã bán',
        rating: 4.9,
        affiliateUrl: '',
        subId: 'dl_thap_cam_500g'
      }
    ]
  },
  {
    id: 'store_dacsan_coba',
    name: 'Đặc Sản & Ăn Vặt Xứ Nẫu Cô Ba',
    badge: 'Yêu thích+',
    badgeType: 'favorite',
    avatar: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=160&q=80',
    coverImage: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80',
    location: 'TP. Quy Nhơn (Giao ngay 2h & Toàn quốc)',
    deliverySpeed: 'Hàng đặc sản chính gốc Quy Nhơn thơm ngon mới mỗi ngày',
    rating: 4.9,
    ratingCount: '76k+ đánh giá',
    followers: '95k+ người theo dõi',
    highlightTag: 'Freeship Xtra • Mực rim me Quy Nhơn & Bánh ít lá gai chính gốc',
    category: 'specialty',
    tags: ['Mực rim', 'Khô mực', 'Cá sấy', 'Bánh tráng', 'Cay', 'Mặn ngọt', 'Hũ/Gói nhỏ'],
    affiliateUrl: '',
    externalUrl: 'https://shopee.vn/search?keyword=dac+san+quy+nhon+co+ba',
    subId: 'store_dacsan_coba',
    items: [
      {
        id: 'coba_muc_rim_me_250g',
        name: 'Mực cán rim me Quy Nhơn chua cay dẻo mềm óng ánh',
        spec: 'Hũ pet 250g',
        price: 85000,
        originalPrice: '110.000đ',
        discount: '-23%',
        image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=400&q=80',
        flavor: 'Chua cay mặn ngọt đậm đà, mực tươi dai mềm thấm sốt me',
        tags: ['Khô mực', 'Cay', 'Mặn ngọt', 'Hũ/Gói nhỏ'],
        soldCount: '58.9k đã bán',
        rating: 5.0,
        affiliateUrl: '',
        subId: 'coba_muc_rim_me_250g'
      },
      {
        id: 'coba_camai_chanhot_200g',
        name: 'Cá mai sốt chanh ớt giòn thơm không tanh lai rai cạ cứng',
        spec: 'Hũ pet 200g',
        price: 69000,
        originalPrice: '90.000đ',
        discount: '-23%',
        image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=400&q=80',
        flavor: 'Chua thanh mùi chanh, thơm nồng ớt đỏ, cá giòn rụm',
        tags: ['Snack & Ăn vặt', 'Cay', 'Mặn ngọt', 'Hũ/Gói nhỏ'],
        soldCount: '36.4k đã bán',
        rating: 4.9,
        affiliateUrl: '',
        subId: 'coba_camai_chanhot_200g'
      },
      {
        id: 'coba_charam_tomdat_200g',
        name: 'Chả ram tôm đất Bình Định sấy giòn ăn liền',
        spec: 'Hộp 200g',
        price: 59000,
        originalPrice: '75.000đ',
        discount: '-21%',
        image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80',
        flavor: 'Tôm đất ngọt tự nhiên, bánh tráng giòn rụm thơm ngon',
        tags: ['Snack & Ăn vặt', 'Ít cay/Không cay'],
        soldCount: '29.8k đã bán',
        rating: 4.8,
        affiliateUrl: '',
        subId: 'coba_charam_tomdat_200g'
      },
      {
        id: 'coba_banhit_lagai_10c',
        name: 'Bánh ít lá gai nhân dừa đậu xanh Quy Nhơn truyền thống',
        spec: 'Hộp 10 chiếc',
        price: 60000,
        originalPrice: '75.000đ',
        discount: '-20%',
        image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80',
        flavor: 'Dẻo thơm mùi lá gai, ngọt bùi nhân dừa đậu xanh',
        tags: ['Bánh ngọt', 'Ít cay/Không cay', 'Hũ/Gói nhỏ'],
        soldCount: '45.1k đã bán',
        rating: 4.9,
        affiliateUrl: '',
        subId: 'coba_banhit_lagai_10c'
      }
    ]
  },
  {
    id: 'store_snack_curua',
    name: 'Tiệm Bánh Tráng & Snack Cụ Rùa',
    badge: 'Yêu thích+',
    badgeType: 'favorite',
    avatar: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=160&q=80',
    coverImage: 'https://images.unsplash.com/photo-1585647347483-22b66260dfff?auto=format&fit=crop&w=800&q=80',
    location: 'TP. Quy Nhơn & Toàn quốc',
    deliverySpeed: 'Kho hàng cập nhật món mới theo trend TikTok hàng tuần',
    rating: 4.8,
    ratingCount: '135k+ đánh giá',
    followers: '190k+ người theo dõi',
    highlightTag: 'Freeship Xtra • Bánh tráng xì ke & Cơm cháy tép mỡ hành',
    category: 'rice_paper',
    tags: ['Bánh tráng', 'Snack & Ăn vặt', 'Cơm cháy', 'Khô heo', 'Cay', 'Mặn ngọt', 'Hũ/Gói nhỏ'],
    affiliateUrl: '',
    externalUrl: 'https://shopee.vn/search?keyword=an+vat+cu+rua',
    subId: 'store_snack_curua',
    items: [
      {
        id: 'curua_bt_xike_10b',
        name: 'Bánh tráng xì ke muối tỏi tôm cay nồng siêu hot',
        spec: 'Xâu 10 bịch nhỏ tiện lợi',
        price: 45000,
        originalPrice: '60.000đ',
        discount: '-25%',
        image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80',
        flavor: 'Cay xé lưỡi, mặn ngọt tỏi tôm đậm đà',
        tags: ['Bánh tráng', 'Cay', 'Mặn ngọt', 'Hũ/Gói nhỏ'],
        soldCount: '150k+ đã bán',
        rating: 4.9,
        affiliateUrl: '',
        subId: 'curua_bt_xike_10b'
      },
      {
        id: 'curua_comchay_mohanh',
        name: 'Cơm cháy mỡ hành tép sấy giòn tan thơm béo',
        spec: 'Gói 200g',
        price: 39000,
        originalPrice: '52.000đ',
        discount: '-25%',
        image: 'https://images.unsplash.com/photo-1585647347483-22b66260dfff?auto=format&fit=crop&w=400&q=80',
        flavor: 'Mỡ hành thơm ngậy, tép khô giòn ngọt',
        tags: ['Snack & Ăn vặt', 'Mặn ngọt'],
        soldCount: '47.8k đã bán',
        rating: 4.8,
        affiliateUrl: '',
        subId: 'curua_comchay_mohanh'
      },
      {
        id: 'curua_rongbien_chaytoi',
        name: 'Rong biển cháy tỏi ớt mè trắng giòn cay ăn vặt cày phim',
        spec: 'Hũ pet 200g',
        price: 49000,
        originalPrice: '65.000đ',
        discount: '-25%',
        image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=400&q=80',
        flavor: 'Giòn tan đậm vị tỏi ớt, thơm mè rang',
        tags: ['Snack & Ăn vặt', 'Cay', 'Mặn ngọt', 'Hũ/Gói nhỏ'],
        soldCount: '53.1k đã bán',
        rating: 4.9,
        affiliateUrl: '',
        subId: 'curua_rongbien_chaytoi'
      },
      {
        id: 'curua_khoheo_chaytoi',
        name: 'Khô heo cháy tỏi ớt vị truyền thống xé cay sợi dài',
        spec: 'Hũ pet 300g',
        price: 75000,
        originalPrice: '95.000đ',
        discount: '-21%',
        image: 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?auto=format&fit=crop&w=400&q=80',
        flavor: 'Tỏi phi giòn rụm, thịt heo ngọt mềm cay thơm',
        tags: ['Khô bò', 'Cay', 'Hũ/Gói nhỏ'],
        soldCount: '38.4k đã bán',
        rating: 4.8,
        affiliateUrl: '',
        subId: 'curua_khoheo_chaytoi'
      }
    ]
  },
  {
    id: 'store_khobo_phoxua',
    name: 'Bách Hóa Khô Bò & Đồ Nhắm Phố Xưa',
    badge: 'Shopee Mall',
    badgeType: 'mall',
    avatar: 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?auto=format&fit=crop&w=160&q=80',
    coverImage: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
    location: 'Giao toàn quốc • 1-2 ngày',
    deliverySpeed: 'Chuyên khô bò loại 1, thịt bò tươi tẩm ướp thảo mộc Tây Bắc',
    rating: 5.0,
    ratingCount: '89k+ đánh giá',
    followers: '175k+ người theo dõi',
    highlightTag: 'Freeship Xtra • Khô bò miếng mềm & Khô mực hấp nước dừa',
    category: 'dried_meat',
    tags: ['Khô bò', 'Khô gà', 'Khô mực', 'Cay', 'Mặn ngọt', 'Hũ/Gói nhỏ'],
    affiliateUrl: '',
    externalUrl: 'https://shopee.vn/search?keyword=kho+bo+pho+xua+mall',
    subId: 'store_khobo_phoxua',
    items: [
      {
        id: 'phoxua_khobo_mieng_300g',
        name: 'Khô bò miếng mềm sốt cay Tây Bắc nguyên bản',
        spec: 'Hũ pet 300g',
        price: 135000,
        originalPrice: '175.000đ',
        discount: '-23%',
        image: 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?auto=format&fit=crop&w=400&q=80',
        flavor: 'Thịt bò tẩm ướp mắc khén hạt dổi, mềm dẻo không khô xơ',
        tags: ['Khô bò', 'Cay', 'Hũ/Gói nhỏ'],
        soldCount: '62.4k đã bán',
        rating: 5.0,
        affiliateUrl: '',
        subId: 'phoxua_khobo_mieng_300g'
      },
      {
        id: 'phoxua_khomuc_nuocdua_250g',
        name: 'Khô mực xé sợi hấp nước dừa béo ngậy thơm lừng',
        spec: 'Hũ pet 250g',
        price: 95000,
        originalPrice: '125.000đ',
        discount: '-24%',
        image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=400&q=80',
        flavor: 'Thơm lừng nước cốt dừa béo ngậy, sợi mực mềm ngọt',
        tags: ['Khô mực', 'Mặn ngọt', 'Hũ/Gói nhỏ'],
        soldCount: '71.8k đã bán',
        rating: 4.9,
        affiliateUrl: '',
        subId: 'phoxua_khomuc_nuocdua_250g'
      },
      {
        id: 'phoxua_khoga_cay_500g',
        name: 'Khô gà cay nồng lá chanh hũ đại siêu tiết kiệm',
        spec: 'Hũ đại 500g',
        price: 99000,
        originalPrice: '130.000đ',
        discount: '-24%',
        image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=400&q=80',
        flavor: 'Cay giòn sần sật, ăn vặt hay lai rai đều đỉnh',
        tags: ['Khô gà', 'Cay', 'Mặn ngọt'],
        soldCount: '48.9k đã bán',
        rating: 4.9,
        affiliateUrl: '',
        subId: 'phoxua_khoga_cay_500g'
      }
    ]
  }
];

// ── 5. GROCERY MANAGER CLASS ──
class GroceryManager {
  constructor() {
    this.currentCategory = 'all';
    this.activeSnackFilter = 'all';
    this.activeFlavorFilter = 'all';
    this.searchQuery = '';
    this.activeStoreId = null;
    this.focusedItemId = null;
    this.recentlyViewedStoreIds = [];
    this.wishlistStores = [];
    this.stores = SNACK_STORES;
    this.loadWishlist();
  }

  init() {
    this.renderNeedsSelector();
    this.renderMiddleView();
    this.renderRightSidebar();
  }

  // ── WISHLIST HELPER ──
  loadWishlist() {
    try {
      const saved = localStorage.getItem('foodtinder_snack_wishlist_v2');
      if (saved) {
        this.wishlistStores = JSON.parse(saved);
      }
    } catch (e) {
      this.wishlistStores = [];
    }
  }

  saveWishlist() {
    try {
      localStorage.setItem('foodtinder_snack_wishlist_v2', JSON.stringify(this.wishlistStores));
    } catch (e) {}
  }

  toggleStoreWishlist(storeId) {
    const idx = this.wishlistStores.indexOf(storeId);
    if (idx >= 0) {
      this.wishlistStores.splice(idx, 1);
      this.showToast('Đã bỏ lưu tiệm khỏi danh sách yêu thích');
    } else {
      this.wishlistStores.push(storeId);
      this.showToast('❤️ Đã lưu tiệm ăn vặt vào danh sách yêu thích!');
    }
    this.saveWishlist();
    this.renderMiddleView();
    this.renderRightSidebar();
  }

  isStoreWishlisted(storeId) {
    return this.wishlistStores.includes(storeId);
  }

  // ── BỘ LỌC VÀ TÌM KIẾM THEO CỬA HÀNG ──
  filterStores() {
    const query = (this.searchQuery || '').trim().toLowerCase();
    const snackFilter = this.activeSnackFilter;
    const flavorFilter = this.activeFlavorFilter;
    const catFilter = this.currentCategory;

    // Lấy danh sách từ khóa tương ứng của chip món
    const snackChipObj = SNACK_DISH_CHIPS.find(c => c.id === snackFilter);
    const snackKeywords = (snackChipObj && snackChipObj.keywords) ? snackChipObj.keywords : [];

    // Lấy danh sách từ khóa tương ứng của chip hương vị
    const flavorChipObj = SNACK_FLAVOR_CHIPS.find(f => f.id === flavorFilter);
    const flavorKeywords = (flavorChipObj && flavorChipObj.keywords) ? flavorChipObj.keywords : [];

    return this.stores.map(store => {
      // Đánh dấu các món trong store có khớp với tìm kiếm/bộ lọc không
      let storeHasQueryMatch = false;
      let storeHasSnackMatch = (snackFilter === 'all');
      let storeHasFlavorMatch = (flavorFilter === 'all');
      let storeHasCatMatch = (catFilter === 'all' || store.category === catFilter);

      const itemsWithMatch = store.items.map(item => {
        const itemCombined = `${item.name} ${item.spec} ${item.flavor} ${(item.tags || []).join(' ')}`.toLowerCase();

        // 1. Kiểm tra khớp query
        let itemMatchesQuery = false;
        if (!query) {
          itemMatchesQuery = true;
        } else if (itemCombined.includes(query) || store.name.toLowerCase().includes(query)) {
          itemMatchesQuery = true;
          storeHasQueryMatch = true;
        }

        // 2. Kiểm tra khớp chip món
        let itemMatchesSnack = false;
        if (snackFilter === 'all') {
          itemMatchesSnack = true;
        } else if (snackKeywords.some(kw => itemCombined.includes(kw))) {
          itemMatchesSnack = true;
          storeHasSnackMatch = true;
        }

        // 3. Kiểm tra khớp chip vị
        let itemMatchesFlavor = false;
        if (flavorFilter === 'all') {
          itemMatchesFlavor = true;
        } else if (flavorKeywords.some(kw => itemCombined.includes(kw))) {
          itemMatchesFlavor = true;
          storeHasFlavorMatch = true;
        }

        const isOverallMatchedItem = (query ? itemMatchesQuery : true) && (snackFilter !== 'all' ? itemMatchesSnack : true) && (flavorFilter !== 'all' ? itemMatchesFlavor : true);

        return {
          ...item,
          isMatched: isOverallMatchedItem && (query.length > 0 || snackFilter !== 'all' || flavorFilter !== 'all')
        };
      });

      // Nếu store name hoặc tags trực tiếp khớp query
      if (query && (store.name.toLowerCase().includes(query) || store.tags.some(t => t.toLowerCase().includes(query)))) {
        storeHasQueryMatch = true;
      }
      if (snackKeywords.length > 0 && store.tags.some(t => snackKeywords.some(k => t.toLowerCase().includes(k)))) {
        storeHasSnackMatch = true;
      }
      if (flavorKeywords.length > 0 && store.tags.some(t => flavorKeywords.some(k => t.toLowerCase().includes(k)))) {
        storeHasFlavorMatch = true;
      }

      const isStoreVisible = (query ? storeHasQueryMatch : true) &&
                             storeHasSnackMatch &&
                             storeHasFlavorMatch &&
                             storeHasCatMatch;

      return {
        ...store,
        items: itemsWithMatch,
        isVisible: isStoreVisible
      };
    }).filter(s => s.isVisible);
  }

  setCategory(catId) {
    this.currentCategory = catId;
    this.renderNeedsSelector();
    this.renderMiddleView();
  }

  setSnackFilter(chipId) {
    this.activeSnackFilter = chipId;
    this.renderMiddleView();
  }

  setFlavorFilter(chipId) {
    this.activeFlavorFilter = chipId;
    this.renderMiddleView();
  }

  handleSearchInput(val) {
    this.searchQuery = val || '';
    this.renderMiddleView();
  }

  clearSearch() {
    this.searchQuery = '';
    const input = document.getElementById('snack-search-input');
    if (input) input.value = '';
    this.renderMiddleView();
  }

  // ── LIÊN KẾT TIẾP THỊ VÀ ĐIỀU HƯỚNG SHOPEE ──
  getStoreOrderUrl(store, placement = 'grocery_store_modal') {
    if (!store) return 'https://shopee.vn';

    // 1. Nếu cửa hàng đã có link affiliate thủ công
    if (store.affiliateUrl && store.affiliateUrl.trim().startsWith('http')) {
      const affUrl = store.affiliateUrl.trim();
      const sep = affUrl.includes('?') ? '&' : '?';
      return `${affUrl}${sep}sub_id1=foodfinder_web&sub_id2=${encodeURIComponent(placement)}&sub_id4=${encodeURIComponent(store.id)}`;
    }

    // 2. Nếu có externalUrl (link gian hàng Shopee của tiệm)
    if (store.externalUrl && store.externalUrl.trim().startsWith('http')) {
      const extUrl = store.externalUrl.trim();
      const sep = extUrl.includes('?') ? '&' : '?';
      return `${extUrl}${sep}utm_source=an_17349300470&utm_medium=affiliates&sub_id1=foodfinder_web&sub_id2=${encodeURIComponent(placement)}&sub_id4=${encodeURIComponent(store.id)}`;
    }

    // 3. Fallback an toàn: Tìm kiếm tên tiệm trên Shopee
    return `https://shopee.vn/search?keyword=${encodeURIComponent(store.name)}`;
  }

  getItemOrderUrl(store, item, placement = 'snack_item_direct') {
    if (!store && !item) return 'https://shopee.vn';

    // 1. Link affiliate riêng của món (nếu có)
    if (item && item.affiliateUrl && item.affiliateUrl.trim().startsWith('http')) {
      const affUrl = item.affiliateUrl.trim();
      const sep = affUrl.includes('?') ? '&' : '?';
      return `${affUrl}${sep}sub_id1=foodfinder_web&sub_id2=${encodeURIComponent(placement)}&sub_id4=${encodeURIComponent(store ? store.id + '_' + item.id : item.id)}`;
    }

    // 2. Link sản phẩm gốc của món (externalUrl)
    if (item && item.externalUrl && item.externalUrl.trim().startsWith('http')) {
      const extUrl = item.externalUrl.trim();
      const sep = extUrl.includes('?') ? '&' : '?';
      return `${extUrl}${sep}utm_source=an_17349300470&utm_medium=affiliates&sub_id1=foodfinder_web&sub_id2=${encodeURIComponent(placement)}&sub_id4=${encodeURIComponent(store ? store.id + '_' + item.id : item.id)}`;
    }

    // 3. Nếu món chưa có link riêng nhưng shop có link
    if (store && (store.affiliateUrl || store.externalUrl)) {
      return this.getStoreOrderUrl(store, placement);
    }

    // 4. Fallback an toàn: Tìm kiếm tên tiệm + món trên Shopee
    const searchKeyword = `${store ? store.name : ''} ${item ? item.name : ''}`.trim();
    return `https://shopee.vn/search?keyword=${encodeURIComponent(searchKeyword)}`;
  }

  orderFromStore(storeId, placement = 'snack_store_button') {
    const store = this.stores.find(s => s.id === storeId);
    if (!store) return;

    this.showToast(`🛵 Đang mở gian hàng ${store.name} trên Shopee!`);
    const targetUrl = this.getStoreOrderUrl(store, placement);
    window.open(targetUrl, '_blank', 'noopener,noreferrer');
  }

  openItemExternal(storeId, itemId, event = null) {
    if (event && typeof event.stopPropagation === 'function') {
      event.stopPropagation();
    }
    const store = this.stores.find(s => s.id === storeId);
    if (!store) return;
    const item = store.items.find(i => i.id === itemId);
    if (!item) return;

    this.showToast(`🛵 Đang mở món "${item.name}" trên Shopee!`);
    const targetUrl = this.getItemOrderUrl(store, item, 'snack_item_click');
    window.open(targetUrl, '_blank', 'noopener,noreferrer');
  }

  focusStoreItem(storeId, itemId) {
    if (this.focusedItemId === itemId) {
      this.focusedItemId = null;
    } else {
      this.focusedItemId = itemId;
    }
    this.renderStoreModalItemList(storeId);
    this.updateStoreModalFooter(storeId);
  }

  // ── MODAL CHI TIẾT CỬA HÀNG ĂN VẶT (STORE MODAL) ──
  openStoreModal(storeId, initialItemId = null) {
    const store = this.stores.find(s => s.id === storeId);
    if (!store) return;
    this.activeStoreId = storeId;
    this.focusedItemId = initialItemId || null;

    // Ghi nhận tiệm vừa xem
    if (!this.recentlyViewedStoreIds) this.recentlyViewedStoreIds = [];
    this.recentlyViewedStoreIds = [storeId, ...this.recentlyViewedStoreIds.filter(id => id !== storeId)].slice(0, 5);
    this.renderRightSidebar();

    const modal = document.getElementById('snack-store-modal');
    const content = document.getElementById('snack-store-modal-content');
    if (!modal || !content) return;

    content.innerHTML = `
      <!-- Modal Header -->
      <div class="relative bg-gradient-to-r from-orange-500 via-[#EE4D2D] to-rose-600 text-white p-4 sm:p-5 shrink-0 overflow-hidden">
        <div class="absolute -right-4 -bottom-6 text-7xl opacity-15 pointer-events-none select-none">🏪</div>
        <div class="flex items-start justify-between relative z-10 gap-3">
          <div class="flex items-center gap-3 min-w-0">
            <div class="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white p-1 shadow-md shrink-0 overflow-hidden">
              <img src="${store.avatar}" alt="${store.name}" class="w-full h-full object-cover rounded-xl" />
            </div>
            <div class="min-w-0 flex-1">
              <div class="flex items-center gap-2 flex-wrap">
                <h3 class="font-black text-base sm:text-lg text-white truncate leading-tight">${store.name}</h3>
                <span class="px-2 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider ${
                  store.badgeType === 'mall' ? 'bg-white text-[#EE4D2D] shadow-xs' : 'bg-amber-400 text-stone-900 shadow-xs'
                }">
                  ${store.badge}
                </span>
              </div>
              <p class="text-xs text-white/90 truncate mt-1">📍 ${store.location} • ${store.deliverySpeed}</p>
              <div class="flex items-center gap-2 mt-1.5 text-[11px] text-white/95">
                <span class="text-amber-300 font-extrabold">⭐ ${store.rating}</span>
                <span>•</span>
                <span>${store.ratingCount}</span>
                <span>•</span>
                <span class="bg-black/25 px-2 py-0.5 rounded-full text-[9.5px] font-bold">${store.highlightTag}</span>
              </div>
            </div>
          </div>
          <button onclick="window.groceryManager.closeStoreModal()"
            class="w-8 h-8 rounded-full bg-black/20 hover:bg-black/35 text-white flex items-center justify-center transition text-sm cursor-pointer shrink-0"
            title="Đóng popup">
            ✕
          </button>
        </div>
      </div>

      <!-- Promo & Shopee Note Strip -->
      <div class="bg-amber-50/90 border-b border-amber-200/80 px-4 py-2.5 flex items-center justify-between gap-2 shrink-0">
        <div class="flex items-center gap-2 text-xs text-amber-900 font-bold min-w-0 truncate">
          <span>🛍️</span>
          <span class="truncate">Gian hàng chính thức trên Shopee • Giá bán, flash sale và voucher do Shopee & shop áp dụng trực tiếp</span>
        </div>
        <button onclick="window.groceryManager.toggleStoreWishlist('${store.id}')"
          class="text-xs font-bold px-2.5 py-1 rounded-lg transition active:scale-95 cursor-pointer shrink-0 ${
            this.isStoreWishlisted(store.id)
              ? 'bg-rose-100 text-rose-600'
              : 'bg-white border border-stone-200 text-stone-700 hover:bg-stone-50'
          }">
          ${this.isStoreWishlisted(store.id) ? '❤️ Đã lưu tiệm' : '🤍 Lưu tiệm'}
        </button>
      </div>

      <!-- Scrollable Snacks List -->
      <div class="p-4 sm:p-5 overflow-y-auto space-y-3 scrollbar-none flex-1 bg-stone-50/60" id="snack-store-modal-items">
        <!-- Rendered by renderStoreModalItemList -->
      </div>

      <!-- Clean Action Footer -->
      <div class="p-3.5 sm:p-4 bg-white border-t border-stone-200 shrink-0 shadow-lg" id="snack-store-modal-footer">
        <!-- Rendered by updateStoreModalFooter -->
      </div>
    `;

    this.renderStoreModalItemList(storeId);
    this.updateStoreModalFooter(storeId);

    modal.classList.remove('hidden');
    setTimeout(() => {
      const sheet = modal.querySelector('.modal-sheet');
      if (sheet) sheet.classList.remove('translate-y-full');
    }, 10);
  }

  closeStoreModal() {
    const modal = document.getElementById('snack-store-modal');
    if (!modal) return;
    const sheet = modal.querySelector('.modal-sheet');
    if (sheet) sheet.classList.add('translate-y-full');
    setTimeout(() => modal.classList.add('hidden'), 250);
    this.activeStoreId = null;
    this.focusedItemId = null;
  }

  renderStoreModalItemList(storeId) {
    const container = document.getElementById('snack-store-modal-items');
    if (!container) return;

    const store = this.stores.find(s => s.id === storeId);
    if (!store) return;

    container.innerHTML = `
      <div class="flex items-center justify-between mb-2">
        <h4 class="font-black text-xs sm:text-sm text-stone-800 uppercase tracking-wider flex items-center gap-1.5">
          <span>🍿 Danh sách món ăn vặt tiêu biểu</span>
          <span class="text-stone-400 font-normal">(${store.items.length} món)</span>
        </h4>
        <span class="text-[11px] text-stone-500">Bấm món để xem hoặc mở thẳng Shopee</span>
      </div>

      <div class="space-y-2.5">
        ${store.items.map(item => {
          const isFocused = this.focusedItemId === item.id;

          return `
            <div onclick="window.groceryManager.focusStoreItem('${store.id}', '${item.id}')"
              class="flex items-center gap-3 p-3 rounded-2xl border transition-all cursor-pointer select-none ${
                isFocused
                  ? 'bg-orange-50/80 border-orange-400 ring-2 ring-orange-300/60 shadow-xs'
                  : 'bg-white border-stone-200/90 hover:border-orange-300 hover:bg-stone-50/70'
              }">
              
              <!-- Thumbnail Image -->
              <div class="w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden bg-stone-100 shrink-0 relative">
                <img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover" />
                ${isFocused ? `
                  <span class="absolute top-1 left-1 px-1.5 py-0.5 bg-orange-600 text-white rounded text-[8.5px] font-black">
                    Đang chọn
                  </span>
                ` : ''}
              </div>

              <!-- Item Info (Không hiển thị giá tĩnh hay % giảm giá) -->
              <div class="flex-1 min-w-0">
                <div class="flex items-start justify-between gap-1">
                  <h5 class="font-extrabold text-xs sm:text-sm text-stone-900 leading-snug line-clamp-2 ${
                    isFocused ? 'text-[#EE4D2D]' : ''
                  }">${item.name}</h5>
                </div>
                <div class="flex items-center gap-2 mt-1 text-[11px] text-stone-500 flex-wrap">
                  <span class="bg-stone-100 px-2 py-0.5 rounded-md font-bold text-stone-700">📦 ${item.spec}</span>
                  <span class="text-stone-600 truncate">✨ ${item.flavor}</span>
                </div>
                <div class="flex items-center justify-between mt-2 pt-1">
                  <div class="flex items-center gap-1.5 overflow-x-auto scrollbar-none">
                    ${(item.tags || []).slice(0, 3).map(t => `
                      <span class="text-[10px] px-2 py-0.5 rounded-md bg-stone-100 text-stone-600 font-medium whitespace-nowrap">
                        ${t}
                      </span>
                    `).join('')}
                  </div>

                  <!-- Direct Open Link for this Item -->
                  <button onclick="window.groceryManager.openItemExternal('${store.id}', '${item.id}', event)"
                    class="px-2.5 py-1 text-[11px] font-bold rounded-xl transition active:scale-95 cursor-pointer shrink-0 ${
                      isFocused
                        ? 'bg-[#EE4D2D] text-white shadow-xs hover:bg-orange-600'
                        : 'bg-orange-50 text-[#EE4D2D] hover:bg-orange-100 border border-orange-200/80'
                    }">
                    Xem món trên Shopee ↗
                  </button>
                </div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  updateStoreModalFooter(storeId) {
    const footer = document.getElementById('snack-store-modal-footer');
    if (!footer) return;

    const store = this.stores.find(s => s.id === storeId);
    if (!store) return;

    const focusedItem = this.focusedItemId
      ? store.items.find(i => i.id === this.focusedItemId)
      : null;

    if (focusedItem) {
      footer.innerHTML = `
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div class="min-w-0">
            <div class="flex items-center gap-2">
              <span class="text-[11px] font-black uppercase tracking-wider bg-orange-100 text-orange-900 px-2 py-0.5 rounded-md">
                👉 Món đang quan tâm
              </span>
              <button onclick="window.groceryManager.focusStoreItem('${store.id}', '${focusedItem.id}')"
                class="text-[11px] font-bold text-stone-400 hover:text-stone-700 transition underline cursor-pointer">
                Bỏ chọn món
              </button>
            </div>
            <h5 class="text-xs sm:text-sm font-extrabold text-stone-900 truncate mt-1">
              ${focusedItem.name}
            </h5>
            <p class="text-[11px] text-stone-500 truncate mt-0.5">
              ${focusedItem.spec} • Mở Shopee để xem giá bán cập nhật & voucher của tiệm
            </p>
          </div>

          <div class="flex items-center gap-2 shrink-0">
            <button onclick="window.groceryManager.orderFromStore('${store.id}')"
              class="px-3.5 py-2.5 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-xl font-bold text-xs transition cursor-pointer">
              Ghé toàn bộ shop
            </button>
            <button onclick="window.groceryManager.openItemExternal('${store.id}', '${focusedItem.id}')"
              class="w-full sm:w-auto px-5 py-2.5 bg-gradient-to-r from-[#EE4D2D] to-orange-500 hover:from-[#D73211] hover:to-orange-600 text-white rounded-xl font-black text-xs sm:text-sm shadow-md shadow-orange-300 flex items-center justify-center gap-1.5 transition active:scale-98 cursor-pointer">
              <span>🛒</span>
              <span>XEM MÓN NÀY TRÊN SHOPEE</span>
              <span>↗</span>
            </button>
          </div>
        </div>
      `;
    } else {
      footer.innerHTML = `
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div class="min-w-0">
            <div class="flex items-center gap-1.5 text-xs font-black text-stone-800">
              <span>🏪</span>
              <span class="truncate">Gian hàng chính thức: ${store.name}</span>
            </div>
            <p class="text-[11px] text-stone-500 truncate mt-0.5">
              Ghé shop để xem giá mới nhất, áp dụng mã Freeship Xtra & đặt món trực tiếp tại shop!
            </p>
          </div>

          <div class="flex items-center gap-2 shrink-0">
            <button onclick="window.groceryManager.orderFromStore('${store.id}')"
              class="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-[#EE4D2D] to-orange-500 hover:from-[#D73211] hover:to-orange-600 text-white rounded-2xl font-black text-xs sm:text-sm shadow-md shadow-orange-300 flex items-center justify-center gap-2 transition active:scale-98 cursor-pointer">
              <span>🛒</span>
              <span>MỞ GIAN HÀNG SHOPEE ĐẶT MÓN</span>
              <span>↗</span>
            </button>
          </div>
        </div>
      `;
    }
  }

  // ── 6. GIAO DIỆN CHÍNH (CỘT GIỮA THEO CỬA HÀNG ĂN VẶT) ──
  renderMiddleView() {
    const container = document.getElementById('grocery-content-container');
    if (!container) return;

    const filteredStores = this.filterStores();
    const query = (this.searchQuery || '').trim();

    container.innerHTML = `
      <!-- Welcome Snack Banner -->
      <div class="rounded-3xl bg-gradient-to-r from-orange-500 via-[#EE4D2D] to-rose-600 p-5 sm:p-6 text-white shadow-md relative overflow-hidden">
        <div class="absolute -right-6 -bottom-8 text-8xl opacity-15 pointer-events-none select-none">🍿</div>
        <div class="relative z-10 max-w-2xl">
          <div class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-white text-[10.5px] font-black uppercase tracking-wider mb-2.5 backdrop-blur-xs">
            <span>✨ FoodFinder Snack Market</span>
            <span>•</span>
            <span>Gom Đơn Theo Cửa Hàng</span>
          </div>
          <h2 class="text-xl sm:text-2xl font-black leading-tight">Cửa Hàng Đồ Ăn Vặt & Món Ăn Chơi Đóng Gói</h2>
          <p class="text-xs sm:text-sm text-white/95 mt-1 leading-relaxed">
            Tuyển chọn các tiệm ăn vặt uy tín <strong>Shopee Mall</strong> & <strong>Yêu Thích+</strong> (Khô gà lá chanh, khô bò, hạt điều, macca, trái cây sấy, bánh tráng...). Gom nhiều món cùng 1 tiệm để tối ưu phí ship & voucher!
          </p>

          <!-- Freeship Voucher Strip -->
          <div class="mt-4 flex items-center gap-2.5 flex-wrap">
            <a href="https://shopee.vn/m/ma-giam-gia" target="_blank" rel="noopener noreferrer"
              class="inline-flex items-center gap-2 bg-white text-[#EE4D2D] hover:bg-orange-50 px-4 py-2.5 rounded-2xl font-black text-xs sm:text-sm shadow-md transition active:scale-98 cursor-pointer">
              <span class="text-base">🎟️</span>
              <span>Lấy mã Freeship 0đ & Voucher Shopee hôm nay</span>
              <span class="text-xs">↗</span>
            </a>
          </div>
        </div>
      </div>

      <!-- ════════ THANH TÌM KIẾM & BỘ LỌC CHIP THEO MÓN ĂN VẶT ════════ -->
      <div class="bg-white rounded-2xl border border-stone-200/90 p-3.5 shadow-2xs space-y-3">
        <!-- 1. Search Bar -->
        <div class="relative">
          <span class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-stone-400 text-sm">🔍</span>
          <input type="text" id="snack-search-input"
            value="${this.searchQuery}"
            oninput="window.groceryManager.handleSearchInput(this.value)"
            placeholder="Tìm món ăn vặt yêu thích (ví dụ: khô gà, khô bò, hạt điều, macca, mít sấy, bánh tráng...)"
            class="w-full pl-9 pr-9 py-2.5 bg-stone-100/90 border border-stone-200 rounded-xl text-xs sm:text-sm text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-[#EE4D2D]/30 focus:border-[#EE4D2D] transition" />
          ${this.searchQuery ? `
            <button onclick="window.groceryManager.clearSearch()"
              class="absolute inset-y-0 right-0 pr-3 flex items-center text-stone-400 hover:text-stone-700 text-xs cursor-pointer">
              ✕
            </button>
          ` : ''}
        </div>

        <!-- 2. Snack Dish Chips (Hàng 1) -->
        <div class="space-y-1.5">
          <div class="flex items-center gap-2">
            <span class="text-xs font-black text-stone-800 uppercase tracking-wider">Món ăn chơi:</span>
            <span class="text-[10px] text-stone-400 hidden sm:inline">• Bấm để lọc các cửa hàng có bán món này</span>
          </div>
          <div class="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-0.5">
            ${SNACK_DISH_CHIPS.map(chip => {
              const isSelected = this.activeSnackFilter === chip.id;
              return `
                <button onclick="window.groceryManager.setSnackFilter('${chip.id}')"
                  class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-black transition-all active:scale-95 cursor-pointer whitespace-nowrap shadow-2xs ${
                    isSelected
                      ? 'bg-[#EE4D2D] text-white shadow-orange-300 ring-2 ring-[#EE4D2D]/30'
                      : 'bg-stone-100 hover:bg-stone-200 text-stone-700'
                  }">
                  <span>${chip.emoji}</span>
                  <span>${chip.label}</span>
                </button>
              `;
            }).join('')}
          </div>
        </div>

        <!-- 3. Flavor / Spec Chips (Hàng 2) -->
        <div class="space-y-1.5 pt-2 border-t border-stone-100">
          <div class="flex items-center gap-2">
            <span class="text-[11px] font-black text-stone-600 uppercase tracking-wider">Hương vị & Quy cách:</span>
          </div>
          <div class="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-0.5">
            ${SNACK_FLAVOR_CHIPS.map(chip => {
              const isSelected = this.activeFlavorFilter === chip.id;
              return `
                <button onclick="window.groceryManager.setFlavorFilter('${chip.id}')"
                  class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold transition-all active:scale-95 cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? 'bg-amber-500 text-white shadow-xs ring-2 ring-amber-400/30'
                      : 'bg-stone-50 hover:bg-stone-100 text-stone-600 border border-stone-200/60'
                  }">
                  <span>${chip.emoji}</span>
                  <span>${chip.label}</span>
                </button>
              `;
            }).join('')}
          </div>
        </div>
      </div>

      <!-- ════════ KẾT QUẢ HIỂN THỊ THEO CỬA HÀNG ĂN VẶT ════════ -->
      <div class="space-y-4">
        <!-- Results Header -->
        <div class="flex items-center justify-between">
          <div>
            <h3 class="font-black text-base sm:text-lg text-stone-900 flex items-center gap-2">
              <span>🏪 Cửa Hàng Đồ Ăn Vặt Uy Tín</span>
              <span class="text-xs bg-orange-100 text-[#EE4D2D] font-extrabold px-2.5 py-0.5 rounded-full">
                ${filteredStores.length} tiệm phù hợp
              </span>
            </h3>
            <p class="text-xs text-stone-500 mt-0.5">
              ${query ? `Kết quả tìm kiếm cho: "<strong>${query}</strong>" — Món khớp được làm nổi bật trên thẻ tiệm` : 'Gom nhiều món ăn chơi cùng 1 tiệm để tối ưu phí vận chuyển & voucher giảm giá'}
            </p>
          </div>
        </div>

        <!-- Stores List -->
        ${filteredStores.length === 0 ? `
          <div class="p-8 text-center bg-white rounded-3xl border border-stone-200/80 space-y-3">
            <span class="text-5xl block">🔍</span>
            <h4 class="font-black text-stone-800 text-sm sm:text-base">Không tìm thấy tiệm ăn vặt nào khớp với bộ lọc</h4>
            <p class="text-xs text-stone-500 max-w-md mx-auto">Hãy thử chọn lại chip "Tất cả" hoặc nhập từ khóa món ăn vặt khác như khô gà, hạt điều, bánh tráng...</p>
            <button onclick="window.groceryManager.clearSearch(); window.groceryManager.setSnackFilter('all'); window.groceryManager.setFlavorFilter('all');"
              class="px-4 py-2 bg-[#EE4D2D] text-white rounded-xl text-xs font-black shadow-xs transition active:scale-95 cursor-pointer">
              Đặt lại tất cả bộ lọc
            </button>
          </div>
        ` : `
          <div class="grid grid-cols-1 gap-5">
            ${filteredStores.map(store => {
              const isWishlisted = this.isStoreWishlisted(store.id);

              // Chọn ra 3-4 món tiêu biểu hiển thị trên thẻ
              // Ưu tiên món có isMatched đưa lên đầu
              const sortedPreviewItems = [...store.items].sort((a, b) => {
                if (a.isMatched && !b.isMatched) return -1;
                if (!a.isMatched && b.isMatched) return 1;
                return 0;
              }).slice(0, 4);

              return `
                <div class="bg-white rounded-3xl border border-stone-200/90 shadow-2xs hover:shadow-md transition-all overflow-hidden flex flex-col justify-between">
                  <!-- Store Card Top Header -->
                  <div class="p-4 sm:p-5 border-b border-stone-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-gradient-to-r from-stone-50/70 to-white">
                    <div class="flex items-center gap-3 min-w-0">
                      <div class="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl overflow-hidden bg-white p-1 border border-stone-200/80 shrink-0 shadow-2xs">
                        <img src="${store.avatar}" alt="${store.name}" class="w-full h-full object-cover rounded-xl" />
                      </div>
                      <div class="min-w-0">
                        <div class="flex items-center gap-2 flex-wrap">
                          <h4 class="font-black text-sm sm:text-base text-stone-900 truncate">${store.name}</h4>
                          <span class="px-2 py-0.5 rounded-md text-[9.5px] font-black uppercase tracking-wider ${
                            store.badgeType === 'mall' ? 'bg-[#EE4D2D] text-white shadow-xs' : 'bg-amber-400 text-stone-900'
                          }">
                            ${store.badge}
                          </span>
                        </div>
                        <div class="flex items-center gap-2 mt-1 text-[11px] text-stone-500 flex-wrap">
                          <span class="text-amber-500 font-extrabold">⭐ ${store.rating}</span>
                          <span>•</span>
                          <span>${store.ratingCount}</span>
                          <span>•</span>
                          <span>📍 ${store.location}</span>
                        </div>
                      </div>
                    </div>

                    <!-- Right Tag & Wishlist -->
                    <div class="flex items-center gap-2 self-start sm:self-auto shrink-0">
                      <span class="text-[10px] bg-orange-50 text-orange-800 font-extrabold px-2.5 py-1 rounded-xl border border-orange-200/60 hidden md:inline">
                        ${store.highlightTag}
                      </span>
                      <button onclick="window.groceryManager.toggleStoreWishlist('${store.id}')"
                        class="w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200 flex items-center justify-center transition active:scale-90 cursor-pointer"
                        title="${isWishlisted ? 'Bỏ lưu tiệm' : 'Lưu tiệm ăn vặt yêu thích'}">
                        <span class="${isWishlisted ? 'text-rose-500 text-sm' : 'text-stone-400 text-xs'}">${isWishlisted ? '❤️' : '🤍'}</span>
                      </button>
                    </div>
                  </div>

                  <!-- Store Snacks Preview Grid (3-4 món tiêu biểu, không gắn giá tĩnh) -->
                  <div class="p-4 sm:p-5">
                    <div class="flex items-center justify-between mb-2.5">
                      <span class="text-xs font-black text-stone-700 uppercase tracking-wider flex items-center gap-1.5">
                        <span>🍿 Món ăn vặt tiêu biểu của tiệm</span>
                        <span class="text-[11px] text-stone-400 font-normal">(${store.items.length} món sẵn có)</span>
                      </span>
                      <button onclick="window.groceryManager.openStoreModal('${store.id}')"
                        class="text-xs font-black text-[#EE4D2D] hover:underline flex items-center gap-1 cursor-pointer">
                        <span>Xem tất cả ${store.items.length} món</span>
                        <span>→</span>
                      </button>
                    </div>

                    <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      ${sortedPreviewItems.map(item => `
                        <div onclick="window.groceryManager.openStoreModal('${store.id}', '${item.id}')"
                          class="rounded-2xl border p-2.5 transition-all cursor-pointer group flex flex-col justify-between ${
                            item.isMatched
                              ? 'bg-orange-50/60 border-orange-300 ring-1 ring-orange-400/30 shadow-xs'
                              : 'bg-stone-50/60 border-stone-200/80 hover:bg-white hover:border-orange-200 hover:shadow-xs'
                          }">
                          <div>
                            <div class="relative w-full aspect-square rounded-xl overflow-hidden bg-stone-200 mb-2">
                              <img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                              ${item.isMatched ? `
                                <span class="absolute top-1 left-1 px-1.5 py-0.5 rounded bg-orange-600 text-white text-[8.5px] font-black shadow-xs">
                                  ✨ Khớp món
                                </span>
                              ` : ''}
                            </div>
                            <h5 class="font-extrabold text-[11.5px] text-stone-900 line-clamp-2 leading-snug group-hover:text-[#EE4D2D] transition-colors">
                              ${item.name}
                            </h5>
                            <span class="text-[10px] text-stone-500 block mt-0.5 font-medium truncate">${item.spec}</span>
                          </div>

                          <div class="flex items-center justify-between mt-2 pt-1 border-t border-stone-200/60">
                            <span class="text-[10.5px] text-stone-500 font-medium truncate">✨ ${item.flavor ? item.flavor.slice(0, 16) + '...' : 'Đặc sản'}</span>
                            <span class="text-[10.5px] text-[#EE4D2D] font-bold group-hover:translate-x-0.5 transition-transform">Xem món →</span>
                          </div>
                        </div>
                      `).join('')}
                    </div>
                  </div>

                  <!-- Store Card Bottom Actions -->
                  <div class="p-3.5 sm:p-4 bg-stone-50/80 border-t border-stone-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                    <div class="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-0.5 text-[10.5px]">
                      <span class="text-stone-400 font-bold shrink-0">Tags:</span>
                      ${store.tags.slice(0, 4).map(t => `
                        <span class="px-2 py-0.5 rounded-md bg-white border border-stone-200/80 text-stone-600 whitespace-nowrap">
                          ${t}
                        </span>
                      `).join('')}
                    </div>

                    <div class="flex items-center gap-2 self-end sm:self-auto shrink-0 w-full sm:w-auto">
                      <button onclick="window.groceryManager.orderFromStore('${store.id}')"
                        class="px-3.5 py-2.5 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-xl font-bold text-xs transition cursor-pointer shrink-0"
                        title="Mở gian hàng Shopee của tiệm">
                        Ghé shop ↗
                      </button>
                      <button onclick="window.groceryManager.openStoreModal('${store.id}')"
                        class="flex-1 sm:flex-none px-5 py-2.5 bg-gradient-to-r from-[#EE4D2D] to-orange-500 hover:from-[#D73211] hover:to-orange-600 text-white rounded-xl font-black text-xs sm:text-sm shadow-md shadow-orange-300 flex items-center justify-center gap-1.5 transition active:scale-95 cursor-pointer">
                        <span>🛒 Xem tiệm & Món ngon (${store.items.length})</span>
                      </button>
                    </div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        `}
      </div>
    `;
  }

  // ── 7. SIDEBAR TRÁI (DANH MỤC CẢM XÚC ĂN VẶT) ──
  renderNeedsSelector() {
    const container = document.getElementById('mood-selector-container');
    if (!container) return;

    container.innerHTML = `
      <div class="flex items-center justify-between mb-2.5 px-0.5">
        <div class="flex items-center gap-1.5">
          <span class="text-xs">🍿</span>
          <span class="text-[11px] font-extrabold text-stone-700 uppercase tracking-wider">Cảm xúc ăn vặt</span>
        </div>
        <button onclick="window.groceryManager.askAI()"
          class="text-[10px] font-bold text-amber-600 hover:text-amber-700 flex items-center gap-1 bg-amber-50 hover:bg-amber-100 px-2 py-0.5 rounded-full transition shadow-xs cursor-pointer"
          title="Hỏi AI gợi ý đồ ăn vặt Shopee chuẩn gu">
          <span>Hỏi AI</span> <span>🤖</span>
        </button>
      </div>

      <!-- Snack Collections List -->
      <div class="space-y-1.5">
        ${SNACK_COLLECTIONS.map(n => {
          const isSelected = n.id === this.currentCategory;
          return `
            <button onclick="window.groceryManager.setCategory('${n.id}')"
              class="w-full text-left flex items-center gap-2.5 p-2 rounded-xl border transition-all duration-200 cursor-pointer ${
                isSelected 
                  ? 'bg-amber-50 border-amber-300 shadow-xs ring-1 ring-amber-400/40' 
                  : 'bg-white border-stone-200/80 hover:bg-stone-50'
              }">
              <span class="text-lg shrink-0">${n.emoji}</span>
              <div class="min-w-0 flex-1">
                <div class="flex items-center gap-1.5 flex-wrap">
                  <span class="text-xs font-bold ${isSelected ? 'text-amber-950 font-black' : 'text-stone-800'} truncate">${n.label}</span>
                </div>
                <div class="text-[10px] text-stone-400 truncate mt-0.5">${n.desc}</div>
              </div>
              ${isSelected ? `<span class="w-2 h-2 rounded-full bg-amber-500 shrink-0"></span>` : ''}
            </button>
          `;
        }).join('')}
      </div>
    `;
  }

  // ── 8. SIDEBAR PHẢI (TIỆM QUAN TÂM & MẸO SĂN ĂN VẶT) ──
  renderRightSidebar() {
    const sidebar = document.getElementById('grocery-cart-sidebar');
    if (!sidebar) return;

    // Danh sách tiệm đã lưu hoặc vừa xem
    const savedStoreIds = this.wishlistStores || [];
    const recentIds = (this.recentlyViewedStoreIds || []).filter(id => !savedStoreIds.includes(id));
    const interestingStoreIds = [...savedStoreIds, ...recentIds];
    const interestingStores = interestingStoreIds
      .map(id => this.stores.find(s => s.id === id))
      .filter(Boolean);

    sidebar.innerHTML = `
      <div class="p-4 border-b border-stone-100 flex items-center justify-between shrink-0">
        <div class="flex items-center gap-1.5">
          <span class="text-base">❤️</span>
          <h4 class="font-black text-xs sm:text-sm text-stone-900">Tiệm Bạn Quan Tâm</h4>
        </div>
        <span class="text-[10.5px] bg-orange-100 text-[#EE4D2D] font-extrabold px-2 py-0.5 rounded-full">
          ${interestingStores.length} tiệm
        </span>
      </div>

      <!-- Scrollable content -->
      <div class="p-3.5 overflow-y-auto space-y-3.5 flex-1 scrollbar-none">
        ${interestingStores.length === 0 ? `
          <div class="text-center py-5 px-3 bg-stone-50 rounded-2xl border border-dashed border-stone-200 space-y-1.5">
            <span class="text-2xl block">🏪</span>
            <p class="text-xs font-bold text-stone-700">Chưa lưu tiệm ăn vặt nào</p>
            <p class="text-[11px] text-stone-400 leading-relaxed">
              Bấm biểu tượng 🤍 trên các tiệm đồ ăn vặt bạn thích để lưu lại và ghé shop nhanh nhé!
            </p>
          </div>
        ` : `
          <div class="space-y-2">
            ${interestingStores.slice(0, 4).map(store => `
              <div class="p-2.5 bg-stone-50/80 rounded-2xl border border-stone-200/90 hover:border-orange-300 transition-all flex items-center justify-between gap-2">
                <div class="flex items-center gap-2.5 min-w-0 cursor-pointer flex-1" onclick="window.groceryManager.openStoreModal('${store.id}')">
                  <img src="${store.avatar}" alt="${store.name}" class="w-9 h-9 rounded-xl object-cover shrink-0" />
                  <div class="min-w-0">
                    <h5 class="font-extrabold text-xs text-stone-900 truncate">${store.name}</h5>
                    <p class="text-[10px] text-stone-500 truncate">⭐ ${store.rating} • ${store.items.length} món tiêu biểu</p>
                  </div>
                </div>
                <button onclick="window.groceryManager.orderFromStore('${store.id}')"
                  class="px-2.5 py-1.5 bg-[#EE4D2D] hover:bg-orange-600 text-white rounded-xl text-[10.5px] font-black transition active:scale-95 shrink-0 cursor-pointer">
                  Ghé shop ↗
                </button>
              </div>
            `).join('')}
          </div>
        `}

        <!-- Mẹo gom đơn & giá chuẩn Shopee -->
        <div class="p-3.5 bg-orange-50/80 rounded-2xl border border-orange-200/80 space-y-2">
          <div class="flex items-center gap-1.5 text-xs font-black text-orange-950">
            <span>💡</span>
            <span>Mẹo Săn Ăn Vặt Tiết Kiệm</span>
          </div>
          <ul class="text-[11px] text-orange-900/90 space-y-1.5 leading-relaxed">
            <li class="flex items-start gap-1.5">
              <span>🚚</span>
              <span><strong>Gom nhiều món cùng 1 tiệm:</strong> Chỉ tính 1 kiện hàng và dễ đạt hạn mức Freeship Xtra.</span>
            </li>
            <li class="flex items-start gap-1.5">
              <span>🎟️</span>
              <span><strong>Lưu voucher shop:</strong> Bấm "Lưu" mã giảm giá ngay trang chủ shop trước khi ấn mua hàng.</span>
            </li>
            <li class="flex items-start gap-1.5">
              <span>⚡</span>
              <span><strong>Giá chuẩn từ sàn:</strong> Shopee tự động áp voucher người dùng và flash sale theo thời gian thực.</span>
            </li>
          </ul>
        </div>

        <!-- Top Cửa Hàng Uy Tín -->
        <div class="pt-2 border-t border-stone-200/80 space-y-2">
          <div class="flex items-center justify-between">
            <span class="text-xs font-black text-stone-800 uppercase tracking-wider flex items-center gap-1">
              <span>⭐</span> Top Tiệm Uy Tín
            </span>
          </div>

          <div class="space-y-2">
            ${this.stores.slice(0, 3).map(store => `
              <div onclick="window.groceryManager.openStoreModal('${store.id}')"
                class="flex items-center gap-2.5 p-2 rounded-xl bg-white border border-stone-200/80 hover:border-orange-300 transition-all cursor-pointer">
                <img src="${store.avatar}" alt="${store.name}" class="w-10 h-10 rounded-lg object-cover shrink-0" />
                <div class="min-w-0 flex-1">
                  <div class="font-extrabold text-xs text-stone-900 truncate">${store.name}</div>
                  <div class="text-[10px] text-stone-500 flex items-center gap-1 mt-0.5">
                    <span class="text-amber-500 font-bold">★ ${store.rating}</span>
                    <span>•</span>
                    <span class="truncate">${store.badge}</span>
                  </div>
                </div>
                <span class="text-xs text-[#EE4D2D] font-bold">↗</span>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  // ── 9. TOAST THÔNG BÁO THÂN THIỆN ──
  showToast(msg) {
    const toast = document.getElementById('app-toast');
    const toastMsg = document.getElementById('toast-msg');
    if (!toast || !toastMsg) return;

    toastMsg.textContent = msg;
    toast.style.opacity = '1';
    toast.style.translate = '0 0';

    clearTimeout(this._toastTimeout);
    this._toastTimeout = setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.translate = '0 -8px';
    }, 2800);
  }

  askAI() {
    this.showToast('🤖 AI đang tìm kiếm tiệm ăn vặt ngon nhất...');
    if (typeof window.switchTab === 'function') {
      window.switchTab('chat');
    } else if (window.app && typeof window.app.switchTab === 'function') {
      window.app.switchTab('chat');
    }
  }
}

// ── EXPORT TO WINDOW ──
if (typeof window !== 'undefined') {
  window.SNACK_STORES = SNACK_STORES;
  window.SNACK_COLLECTIONS = SNACK_COLLECTIONS;
  window.SNACK_DISH_CHIPS = SNACK_DISH_CHIPS;
  window.SNACK_FLAVOR_CHIPS = SNACK_FLAVOR_CHIPS;
  window.GroceryManager = GroceryManager;
  window.groceryManager = new GroceryManager();
}

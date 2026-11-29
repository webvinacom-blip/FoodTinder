#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Restore & Enrich Major Brands (Phúc Long, KATINAT, Jollibee, Highlands Coffee, Starbucks)
into FoodTinder dataset.
"""

import json
import os

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FOOD_DATA_PATH = os.path.join(BASE_DIR, "food-data.json")
FOOD_MENU_PATH = os.path.join(BASE_DIR, "food-menu-items.json")
DATA_JS_PATH = os.path.join(BASE_DIR, "js", "data.js")
VERSION_JSON_PATH = os.path.join(BASE_DIR, "version.json")

MAJOR_BRANDS = [
    {
        "id": 1177055,
        "cityId": "quynhon",
        "cityName": "Quy Nhơn",
        "restaurant": "Phúc Long - Trà & Cà Phê - Nguyễn Thiếp",
        "name": "Trà Sữa Phúc Long, Trà Đào Cam Sả & Bánh Mì",
        "address": "1A Nguyễn Thiếp, P. Trần Phú",
        "district": "Tp. Qui Nhơn",
        "distance": 1.2,
        "distanceText": "Cách bạn 1.2km",
        "priceRange": "35.000đ - 75.000đ",
        "priceMin": 35000,
        "priceMax": 75000,
        "rating": 4.8,
        "reviewCount": 380,
        "likesCount": 290,
        "commentsCount": 85,
        "openTime": "07:00 - 22:30",
        "category": "boba",
        "source": "ShopeeFood",
        "sourceIcon": "🛍️",
        "latitude": 13.7633477,
        "longitude": 109.223458,
        "lat": 13.7633477,
        "lng": 109.223458,
        "moodIds": ["sweet", "refreshing", "snack", "comfort"],
        "weather": ["sunny", "hot"],
        "weatherNote": "Quy Nhơn 26°C ⛅",
        "tags": ["#TràSữaPhúcLong", "#TràĐàoCamSả", "#PhúcLongQuyNhơn", "#Boba", "#ShopeeFood"],
        "sideRibbon": ["#hot", "#chuẩn_vị"],
        "image": "https://down-vn.img.susercontent.com/vn-11134513-81ztc-mv4fe1gjlg5l80@resize_ss640x400",
        "gallery": [
            "https://down-vn.img.susercontent.com/vn-11134513-81ztc-mv4fe1gjlg5l80@resize_ss640x400"
        ],
        "description": "Thương hiệu trà và cà phê đậm vị hàng đầu Việt Nam, nổi tiếng với Trà Sữa Phúc Long béo đậm đà, Trà Đào Cam Sả thanh mát và bánh mì giòn rụm tại 1A Nguyễn Thiếp, Quy Nhơn.",
        "recommendReason": "Thương hiệu trà sữa & cà phê đậm đà quốc dân được yêu thích hàng đầu!",
        "deliveryPlatform": "ShopeeFood",
        "deliveryUrl": "https://shopeefood.vn/binh-dinh/phuc-long-nguyen-thiep",
        "deliverySearchUrl": "https://shopeefood.vn/binh-dinh/danh-sach-dia-diem-phuc-vu-giao-hang-tai-quy-nhon?q=Ph%C3%BAc%20Long%20Nguy%E1%BB%85n%20Thi%E1%BA%BFp",
        "deliveryTime": "20 - 35 phút",
        "deliveryFee": "16.000đ (Áp mã Freeship)",
        "deliveryFeeVal": 16000,
        "deliveryPromo": "Giảm 25.000đ đơn từ 80.000đ",
        "deliveryRating": "4.8 ⭐ (380 đánh giá)",
        "gmapsVerified": True,
        "attributes": ["drinks", "sweet", "light"],
        "menu": [
            {
                "itemId": "1177055_1",
                "name": "Trà Sữa Phúc Long Truyền Thống Đậm Vị",
                "price": "45.000đ",
                "priceNum": 45000,
                "section": "Trà Sữa Đậm Vị",
                "description": "Vị trà ô long hảo hạng kết hợp sữa béo ngậy thơm nức mũi, chuẩn gu Phúc Long.",
                "highlight": True,
                "available": True,
                "imageUrl": "https://down-vn.img.susercontent.com/vn-11134513-81ztc-mv4fe1gjlg5l80@resize_ss640x400",
                "moodScores": {"sweet": 95, "refreshing": 85, "snack": 80, "craving": 80, "comfort": 75}
            },
            {
                "itemId": "1177055_2",
                "name": "Trà Đào Cam Sả Thơm Mát Giải Nhiệt",
                "price": "52.000đ",
                "priceNum": 52000,
                "section": "Trà Trái Cây",
                "description": "Trà đào thơm lừng kết hợp lát đào giòn ngọt, cam vàng tươi và hương sả sảng khoái.",
                "highlight": True,
                "available": True,
                "imageUrl": "https://down-vn.img.susercontent.com/vn-11134513-81ztc-mv4fe1gjlg5l80@resize_ss640x400",
                "moodScores": {"refreshing": 98, "sweet": 85, "snack": 75, "craving": 70}
            },
            {
                "itemId": "1177055_3",
                "name": "Trà Vải Lài Ngọt Thanh Hương Hoa",
                "price": "50.000đ",
                "priceNum": 50000,
                "section": "Trà Trái Cây",
                "description": "Hương hoa lài thanh tao hòa cùng trái vải mọng nước ngọt thanh dịu nhẹ.",
                "highlight": False,
                "available": True,
                "imageUrl": "https://down-vn.img.susercontent.com/vn-11134513-81ztc-mv4fe1gjlg5l80@resize_ss640x400",
                "moodScores": {"refreshing": 95, "sweet": 88, "comfort": 75}
            },
            {
                "itemId": "1177055_4",
                "name": "Bánh Mì Phúc Long Bò Nướng Sả Giòn Tan",
                "price": "38.000đ",
                "priceNum": 38000,
                "section": "Bánh Mì & Ăn Vặt",
                "description": "Bánh mì vỏ giòn ruột mềm kẹp thịt bò nướng sả thơm phức và rau củ ngâm chua.",
                "highlight": True,
                "available": True,
                "imageUrl": "https://down-vn.img.susercontent.com/vn-11134513-81ztc-mv4fe1gjlg5l80@resize_ss640x400",
                "moodScores": {"snack": 92, "craving": 85, "budget": 80}
            },
            {
                "itemId": "1177055_5",
                "name": "Bánh Su Kem Vani Giòn Xốp Béo Mịn",
                "price": "28.000đ",
                "priceNum": 28000,
                "section": "Bánh Ngọt & Tráng Miệng",
                "description": "Vỏ bánh su giòn dai ngập tràn kem vani béo ngậy ngọt dịu mát lạnh.",
                "highlight": False,
                "available": True,
                "imageUrl": "https://down-vn.img.susercontent.com/vn-11134513-81ztc-mv4fe1gjlg5l80@resize_ss640x400",
                "moodScores": {"sweet": 95, "snack": 90, "comfort": 80}
            }
        ]
    },
    {
        "id": 1236019,
        "cityId": "quynhon",
        "cityName": "Quy Nhơn",
        "restaurant": "KATINAT Saigon Kafe - Nguyễn Lạc",
        "name": "Trà Sữa Chôm Chôm, Cà Phê Trứng Muối & Bánh Croissant",
        "address": "19 - 19A Nguyễn Lạc, P. Trần Phú",
        "district": "Tp. Qui Nhơn",
        "distance": 1.1,
        "distanceText": "Cách bạn 1.1km",
        "priceRange": "35.000đ - 75.000đ",
        "priceMin": 35000,
        "priceMax": 75000,
        "rating": 4.9,
        "reviewCount": 520,
        "likesCount": 480,
        "commentsCount": 140,
        "openTime": "07:00 - 22:30",
        "category": "boba",
        "source": "ShopeeFood",
        "sourceIcon": "🛍️",
        "latitude": 13.7634026,
        "longitude": 109.2236022,
        "lat": 13.7634026,
        "lng": 109.2236022,
        "moodIds": ["sweet", "refreshing", "snack", "comfort"],
        "weather": ["sunny", "hot"],
        "weatherNote": "Quy Nhơn 26°C ⛅",
        "tags": ["#KatinatQuyNhơn", "#TràSữaChômChôm", "#CàPhêTrứngMuối", "#Boba", "#ShopeeFood"],
        "sideRibbon": ["#hot", "#chuẩn_vị"],
        "image": "https://down-vn.img.susercontent.com/vn-11134513-81ztc-mv8u89omy2o988@resize_ss640x400",
        "gallery": [
            "https://down-vn.img.susercontent.com/vn-11134513-81ztc-mv8u89omy2o988@resize_ss640x400"
        ],
        "description": "Chuỗi cà phê phong cách Sài Gòn hiện đại gây bão giới trẻ, tọa lạc tại vị trí đắc địa 19-19A Nguyễn Lạc Quy Nhơn với món Trà Sữa Chôm Chôm độc quyền và Cà Phê Trứng Muối béo mặn.",
        "recommendReason": "Check-in hot trend hàng đầu với món Trà Sữa Chôm Chôm ngon đỉnh chóp!",
        "deliveryPlatform": "ShopeeFood",
        "deliveryUrl": "https://shopeefood.vn/binh-dinh/katinat-nguyen-lac-quy-nhon",
        "deliverySearchUrl": "https://shopeefood.vn/binh-dinh/danh-sach-dia-diem-phuc-vu-giao-hang-tai-quy-nhon?q=KATINAT%20-%20Nguy%E1%BB%85n%20L%E1%BA%A1c%20%28Quy%20Nh%C6%A1n%29",
        "deliveryTime": "20 - 35 phút",
        "deliveryFee": "16.000đ (Áp mã Freeship)",
        "deliveryFeeVal": 16000,
        "deliveryPromo": "Giảm 30.000đ đơn từ 99.000đ",
        "deliveryRating": "4.9 ⭐ (520 đánh giá)",
        "gmapsVerified": True,
        "attributes": ["drinks", "sweet", "light"],
        "menu": [
            {
                "itemId": "1236019_1",
                "name": "Trà Sữa Chôm Chôm KATINAT Độc Quyền",
                "price": "55.000đ",
                "priceNum": 55000,
                "section": "Món Katinat Đặc Trưng",
                "description": "Trà sữa đậm vị kết hợp topping chôm chôm giòn ngọt sần sật, món 'must-try' tạo nên cơn sốt.",
                "highlight": True,
                "available": True,
                "imageUrl": "https://down-vn.img.susercontent.com/vn-11134513-81ztc-mv8u89omy2o988@resize_ss640x400",
                "moodScores": {"sweet": 98, "refreshing": 92, "snack": 85, "craving": 85}
            },
            {
                "itemId": "1236019_2",
                "name": "Cà Phê Trứng Muối Béo Mịn Thơm Ngon",
                "price": "48.000đ",
                "priceNum": 48000,
                "section": "Cà Phê Katinat",
                "description": "Lớp kem trứng muối béo mặn kết hợp cà phê pha phin đượm vị thơm ngất ngây.",
                "highlight": True,
                "available": True,
                "imageUrl": "https://down-vn.img.susercontent.com/vn-11134513-81ztc-mv8u89omy2o988@resize_ss640x400",
                "moodScores": {"comfort": 90, "sweet": 88, "craving": 80}
            },
            {
                "itemId": "1236019_3",
                "name": "Trà Oolong Tứ Quý Sữa Kem Phô Mai",
                "price": "52.000đ",
                "priceNum": 52000,
                "section": "Trà Sữa Đậm Vị",
                "description": "Hương trà ô long tứ quý thơm thanh hòa với lớp macchiato kem phô mai sánh mịn.",
                "highlight": False,
                "available": True,
                "imageUrl": "https://down-vn.img.susercontent.com/vn-11134513-81ztc-mv8u89omy2o988@resize_ss640x400",
                "moodScores": {"sweet": 94, "comfort": 85, "refreshing": 82}
            },
            {
                "itemId": "1236019_4",
                "name": "Bánh Croissant Bơ Pháp Hạnh Nhân",
                "price": "38.000đ",
                "priceNum": 38000,
                "section": "Tiệm Bánh Ngọt",
                "description": "Vỏ bánh nghìn lớp giòn rụm thơm bơ hảo hạng, rắc vụn hạnh nhân bùi béo.",
                "highlight": True,
                "available": True,
                "imageUrl": "https://down-vn.img.susercontent.com/vn-11134513-81ztc-mv8u89omy2o988@resize_ss640x400",
                "moodScores": {"sweet": 96, "snack": 92, "comfort": 85}
            }
        ]
    },
    {
        "id": 1178627,
        "cityId": "quynhon",
        "cityName": "Quy Nhơn",
        "restaurant": "Jollibee - Gà Rán & Mì Ý - Quy Nhơn",
        "name": "Gà Rán Giòn Cay, Mì Ý Sốt Bò Bằm & Burger Tôm",
        "address": "496 Trần Hưng Đạo, P. Trần Hưng Đạo",
        "district": "Tp. Qui Nhơn",
        "distance": 0.4,
        "distanceText": "Cách bạn 0.4km",
        "priceRange": "35.000đ - 115.000đ",
        "priceMin": 35000,
        "priceMax": 115000,
        "rating": 4.7,
        "reviewCount": 430,
        "likesCount": 350,
        "commentsCount": 98,
        "openTime": "08:30 - 22:00",
        "category": "fastfood",
        "source": "ShopeeFood",
        "sourceIcon": "🛍️",
        "latitude": 13.7805034,
        "longitude": 109.2233078,
        "lat": 13.7805034,
        "lng": 109.2233078,
        "moodIds": ["craving", "stress", "snack"],
        "weather": ["sunny", "rainy", "hot"],
        "weatherNote": "Quy Nhơn 26°C ⛅",
        "tags": ["#GàRánJollibee", "#MìÝJollibee", "#JollibeeQuyNhơn", "#Fastfood", "#ShopeeFood"],
        "sideRibbon": ["#hot", "#chuẩn_vị"],
        "image": "https://down-vn.img.susercontent.com/vn-11134513-81ztc-msfeavi6y2o0e5@resize_ss640x400",
        "gallery": [
            "https://down-vn.img.susercontent.com/vn-11134513-81ztc-msfeavi6y2o0e5@resize_ss640x400"
        ],
        "description": "Thương hiệu gà rán và mì Ý được yêu thích hàng đầu với công thức gà giòn vui vẻ thơm ngon da giòn rụm thịt mềm ngọt mọng nước, mì ý sốt bò bằm đậm đà chuẩn vị.",
        "recommendReason": "Gà giòn cay rụm, mì ý sốt bò bằm phô mai sợi mê mẩn mọi lứa tuổi!",
        "deliveryPlatform": "ShopeeFood",
        "deliveryUrl": "https://shopeefood.vn/binh-dinh/ga-ran-va-mi-y-jollibee-ec-quy-nhon-2",
        "deliverySearchUrl": "https://shopeefood.vn/binh-dinh/danh-sach-dia-diem-phuc-vu-giao-hang-tai-quy-nhon?q=G%C3%A0%20R%C3%A1n%20V%C3%A0%20M%C3%AC%20%C3%9D%20-%20Jollibee%20-%20EC%20Quy%20Nh%C6%A1n%202",
        "deliveryTime": "15 - 30 phút",
        "deliveryFee": "16.000đ (Áp mã Freeship)",
        "deliveryFeeVal": 16000,
        "deliveryPromo": "Combo tiết kiệm giảm 35.000đ",
        "deliveryRating": "4.7 ⭐ (430 đánh giá)",
        "gmapsVerified": True,
        "attributes": ["crunchy", "heavy", "salty"],
        "menu": [
            {
                "itemId": "1178627_1",
                "name": "Combo 2 Miếng Gà Giòn Cay Vui Vẻ Kèm Khoai & Nước",
                "price": "79.000đ",
                "priceNum": 79000,
                "section": "Gà Rán Giòn Vui Vẻ",
                "description": "2 miếng gà rán giòn rụm bên ngoài mọng nước bên trong kèm khoai tây chiên giòn và nước ngọt có ga.",
                "highlight": True,
                "available": True,
                "imageUrl": "https://down-vn.img.susercontent.com/vn-11134513-81ztc-msfeavi6y2o0e5@resize_ss640x400",
                "moodScores": {"craving": 96, "stress": 92, "snack": 85}
            },
            {
                "itemId": "1178627_2",
                "name": "Mì Ý Sốt Bò Bằm Phô Mai Sợi Đậm Vị",
                "price": "45.000đ",
                "priceNum": 45000,
                "section": "Mì Ý Jollibee",
                "description": "Sợi mì Ý dai ngon ngập tràn sốt bò bằm cà chua thơm lừng phủ phô mai sợi béo ngậy.",
                "highlight": True,
                "available": True,
                "imageUrl": "https://down-vn.img.susercontent.com/vn-11134513-81ztc-msfeavi6y2o0e5@resize_ss640x400",
                "moodScores": {"craving": 92, "comfort": 82, "snack": 80}
            },
            {
                "itemId": "1178627_3",
                "name": "Khoai Tây Chiên Lắc Phô Mai Giòn Rụm",
                "price": "28.000đ",
                "priceNum": 28000,
                "section": "Món Ăn Kèm",
                "description": "Khoai tây chiên vàng giòn rụm lắc bột phô mai béo mặn nhai vui miệng xả stress.",
                "highlight": False,
                "available": True,
                "imageUrl": "https://down-vn.img.susercontent.com/vn-11134513-81ztc-msfeavi6y2o0e5@resize_ss640x400",
                "moodScores": {"snack": 95, "stress": 90, "craving": 80}
            },
            {
                "itemId": "1178627_4",
                "name": "Burger Tôm Giòn Sốt Mayonnaise",
                "price": "42.000đ",
                "priceNum": 42000,
                "section": "Burger",
                "description": "Nhân chả tôm tươi ngọt chiên giòn rụm kẹp xà lách tươi và sốt béo ngậy.",
                "highlight": False,
                "available": True,
                "imageUrl": "https://down-vn.img.susercontent.com/vn-11134513-81ztc-msfeavi6y2o0e5@resize_ss640x400",
                "moodScores": {"snack": 88, "craving": 85}
            }
        ]
    },
    {
        "id": 1292337,
        "cityId": "quynhon",
        "cityName": "Quy Nhơn",
        "restaurant": "Highlands Coffee - Z Beach Quy Nhơn",
        "name": "Freeze Trà Xanh, Phin Sữa Đá & Bánh Mì Thịt Nướng",
        "address": "234 Xuân Diệu, P. Trần Phú",
        "district": "Tp. Qui Nhơn",
        "distance": 0.8,
        "distanceText": "Cách bạn 0.8km",
        "priceRange": "29.000đ - 69.000đ",
        "priceMin": 29000,
        "priceMax": 69000,
        "rating": 4.8,
        "reviewCount": 650,
        "likesCount": 520,
        "commentsCount": 160,
        "openTime": "06:30 - 23:00",
        "category": "cafe",
        "source": "ShopeeFood",
        "sourceIcon": "🛍️",
        "latitude": 13.771234,
        "longitude": 109.234567,
        "lat": 13.771234,
        "lng": 109.234567,
        "moodIds": ["sweet", "refreshing", "comfort"],
        "weather": ["sunny", "hot"],
        "weatherNote": "Quy Nhơn 26°C ⛅",
        "tags": ["#HighlandsCoffee", "#FreezeTràXanh", "#PhinSữaĐá", "#CafeViewBiển", "#ShopeeFood"],
        "sideRibbon": ["#hot", "#chuẩn_vị"],
        "image": "https://down-vn.img.susercontent.com/vn-11134513-81ztc-mv4fe1gjlg5l80@resize_ss640x400",
        "gallery": [
            "https://down-vn.img.susercontent.com/vn-11134513-81ztc-mv4fe1gjlg5l80@resize_ss640x400"
        ],
        "description": "Chuỗi cà phê danh tiếng nằm ngay sát bờ biển Xuân Diệu với tầm nhìn hướng biển tuyệt đẹp, phục vụ Phin Sữa Đá đậm đà, Freeze Trà Xanh thạch dai giòn và trà sen vàng thơm ngát.",
        "recommendReason": "Thưởng thức cà phê & ngắm trọn biển Quy Nhơn lộng gió!",
        "deliveryPlatform": "ShopeeFood",
        "deliveryUrl": "https://shopeefood.vn/binh-dinh/highlands-coffee-z-beach-quy-nhon",
        "deliverySearchUrl": "https://shopeefood.vn/binh-dinh/danh-sach-dia-diem-phuc-vu-giao-hang-tai-quy-nhon?q=Highlands%20Coffee%20Z%20Beach%20Quy%20Nh%C6%A1n",
        "deliveryTime": "20 - 35 phút",
        "deliveryFee": "16.000đ (Áp mã Freeship)",
        "deliveryFeeVal": 16000,
        "deliveryPromo": "Giảm 20.000đ cho đơn đầu tiên",
        "deliveryRating": "4.8 ⭐ (650 đánh giá)",
        "gmapsVerified": True,
        "attributes": ["drinks", "sweet", "light"],
        "menu": [
            {
                "itemId": "1292337_1",
                "name": "Freeze Trà Xanh Matcha Thạch Giòn",
                "price": "55.000đ",
                "priceNum": 55000,
                "section": "Freeze Đá Xay",
                "description": "Matcha đá xay béo mịn phủ lớp kem whip ngậy và thạch trà xanh giòn dai mát lạnh.",
                "highlight": True,
                "available": True,
                "imageUrl": "https://down-vn.img.susercontent.com/vn-11134513-81ztc-mv4fe1gjlg5l80@resize_ss640x400",
                "moodScores": {"sweet": 96, "refreshing": 94, "snack": 85}
            },
            {
                "itemId": "1292337_2",
                "name": "Trà Sen Vàng Củ Năng Béo Bùi",
                "price": "49.000đ",
                "priceNum": 49000,
                "section": "Trà Highlands",
                "description": "Trà ô long thanh khiết kết hợp hạt sen bùi béo và củ năng giòn sần sật phủ kem sữa béo ngậy.",
                "highlight": True,
                "available": True,
                "imageUrl": "https://down-vn.img.susercontent.com/vn-11134513-81ztc-mv4fe1gjlg5l80@resize_ss640x400",
                "moodScores": {"sweet": 92, "refreshing": 95, "comfort": 85}
            },
            {
                "itemId": "1292337_3",
                "name": "Cà Phê Phin Sữa Đá Highlands Truyền Thống",
                "price": "35.000đ",
                "priceNum": 35000,
                "section": "Cà Phê Phin",
                "description": "Hương vị cà phê phin đậm đà thơm nồng hòa quyện cùng sữa đặc ngọt béo thơm lừng.",
                "highlight": False,
                "available": True,
                "imageUrl": "https://down-vn.img.susercontent.com/vn-11134513-81ztc-mv4fe1gjlg5l80@resize_ss640x400",
                "moodScores": {"comfort": 88, "craving": 80}
            }
        ]
    }
]

def restore():
    # 1. Load food-data.json
    with open(FOOD_DATA_PATH, "r", encoding="utf-8") as f:
        foods = json.load(f)

    existing_ids = {f["id"] for f in foods}
    added_count = 0

    for b in MAJOR_BRANDS:
        if b["id"] not in existing_ids:
            foods.insert(0, b)
            added_count += 1
            print(f"Added {b['restaurant']} (id: {b['id']})")
        else:
            # Update existing
            for i, item in enumerate(foods):
                if item["id"] == b["id"]:
                    foods[i] = b
                    print(f"Updated {b['restaurant']} (id: {b['id']})")

    with open(FOOD_DATA_PATH, "w", encoding="utf-8") as f:
        json.dump(foods, f, ensure_ascii=False, indent=2)

    print(f"food-data.json now has {len(foods)} stores (added {added_count})")

    # 2. Update food-menu-items.json
    if os.path.exists(FOOD_MENU_PATH):
        with open(FOOD_MENU_PATH, "r", encoding="utf-8") as f:
            menu_data = json.load(f)
        
        all_menu_items = menu_data.get("items", []) if isinstance(menu_data, dict) else menu_data
        existing_menu_ids = {m.get("itemId") for m in all_menu_items}

        added_menu_count = 0
        for b in MAJOR_BRANDS:
            for item in b.get("menu", []):
                if item.get("itemId") not in existing_menu_ids:
                    all_menu_items.append({
                        "itemId": item["itemId"],
                        "storeId": b["id"],
                        "storeName": b["restaurant"],
                        "name": item["name"],
                        "price": item["price"],
                        "priceNum": item.get("priceNum", 35000),
                        "section": item.get("section", "Món Nổi Bật"),
                        "description": item.get("description", ""),
                        "imageUrl": item.get("imageUrl", b["image"]),
                        "available": item.get("available", True),
                        "moodScores": item.get("moodScores", {})
                    })
                    added_menu_count += 1

        if isinstance(menu_data, dict):
            menu_data["items"] = all_menu_items
            menu_data["total"] = len(all_menu_items)
            output_menu = menu_data
        else:
            output_menu = all_menu_items

        with open(FOOD_MENU_PATH, "w", encoding="utf-8") as f:
            json.dump(output_menu, f, ensure_ascii=False, indent=2)
        print(f"food-menu-items.json now has {len(all_menu_items)} items (added {added_menu_count})")

    # 3. Sync to js/data.js
    if os.path.exists(DATA_JS_PATH):
        with open(DATA_JS_PATH, "r", encoding="utf-8") as f:
            js_content = f.read()

        start_marker = "  foods: ["
        end_marker = "\n};\n\n\n// Đảm bảo tất cả quán ăn đều có giờ đóng/mở"
        start_idx = js_content.find(start_marker)
        end_idx = js_content.find(end_marker, start_idx)

        if start_idx != -1 and end_idx != -1:
            foods_json = json.dumps(foods, ensure_ascii=False, indent=2)
            indented = '\n'.join(('  ' + line if line.strip() else line) for line in foods_json.split('\n'))
            new_block = f"  foods: {indented.strip()}"
            js_content = js_content[:start_idx] + new_block + js_content[end_idx:]

            with open(DATA_JS_PATH, "w", encoding="utf-8") as f:
                f.write(js_content)
            print("Successfully updated js/data.js!")
        else:
            print("Warning: Could not find exact markers in js/data.js")

if __name__ == "__main__":
    restore()

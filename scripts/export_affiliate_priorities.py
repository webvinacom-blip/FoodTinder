#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
FoodFinder - Xuất danh sách Top 100 quán ShopeeFood ưu tiên tạo link Affiliate thủ công
===================================================================================
Tự động lọc các quán có khả năng chuyển đổi cao nhất:
1. Chuỗi thương hiệu lớn (Highlands, Phúc Long, Katinat, KFC, Jollibee, Lotteria, Mixue, Tocotoco...)
2. Quán có rating cao (>= 4.5) và đông khách đặt
3. Quán đặc sản nổi tiếng tại Quy Nhơn (Bánh xèo, Bún cá, Bún chả cá, Nem nướng...)
4. Top quán theo các tâm trạng ăn uống phổ biến nhất
"""
import json
import csv
import os
import re

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_FILE = os.path.join(BASE_DIR, "food-data.json")
OUTPUT_CSV = os.path.join(BASE_DIR, "shopee_priority_affiliate.csv")
OUTPUT_JSON = os.path.join(BASE_DIR, "shopee_priority_affiliate.json")

PRIORITY_BRANDS = [
    'phúc long', 'phuc long', 'highlands', 'katinat', 'kfc', 'jollibee', 'lotteria', 
    'the coffee house', 'mixue', 'tocotoco', 'gong cha', 'pizza hut', 
    'the pizza company', 'mì cay sasin', 'mi cay sasin', 'mì cay seoul', 
    'chè liên', 'fkt', 'gà rán chicky', 'bobapop', 'ding tea'
]

SPECIALTY_KEYWORDS = [
    'bánh xèo', 'bún chả cá', 'bún cá', 'bún sứa', 'nem nướng', 'chả ram', 
    'cơm gà', 'bánh hỏi', 'bánh canh', 'chè nhớ', 'quê hương'
]

def main():
    if not os.path.exists(DATA_FILE):
        print(f"❌ Không tìm thấy file dữ liệu: {DATA_FILE}")
        return

    with open(DATA_FILE, "r", encoding="utf-8") as f:
        foods = json.load(f)

    # Lọc các quán ShopeeFood hợp lệ và không đóng cửa vĩnh viễn
    shopee_foods = [
        f for f in foods 
        if f.get('isShopeeFood') and f.get('mapVerified') is not False and not f.get('isPermanentlyClosed')
    ]

    def calc_priority_score(food):
        name = (str(food.get('restaurant') or '') + ' ' + str(food.get('name') or '')).lower()
        score = 0

        # 1. Thương hiệu lớn: Điểm ưu tiên cao nhất (+150)
        if any(b in name for b in PRIORITY_BRANDS):
            score += 150

        # 2. Đặc sản Quy Nhơn đông khách (+80)
        if any(s in name for s in SPECIALTY_KEYWORDS):
            score += 80

        # 3. Rating & Lượt đánh giá
        rating = float(food.get('rating') or 4.0)
        score += rating * 15

        reviews = int(food.get('reviewCount') or food.get('totalReviews') or 0)
        if reviews > 50:
            score += 30
        elif reviews > 20:
            score += 15

        # 4. Có URL trực tiếp đến quán trên Shopee (+40)
        url = str(food.get('deliveryUrl') or '')
        if url.startswith('http') and 'danh-sach' not in url and 'shopeefood.vn' in url:
            score += 40

        return score

    shopee_foods.sort(key=calc_priority_score, reverse=True)

    # Lấy Top 100 quán tiềm năng nhất
    top_candidates = shopee_foods[:100]

    # 1. Xuất file CSV để tiện mở bằng Excel / Google Sheets
    with open(OUTPUT_CSV, "w", encoding="utf-8-sig", newline="") as f:
        writer = csv.writer(f)
        writer.writerow([
            "Store_ID", 
            "Tên Quán", 
            "Địa Chỉ", 
            "Danh Mục", 
            "Rating",
            "Link Gốc ShopeeFood (Click mở để tạo Affiliate)", 
            "Link Affiliate Đã Tạo (Dán s.shopee.vn vào đây)",
            "Gợi Ý SubID_4",
            "Ghi Chú Nhóm"
        ])

        for f in top_candidates:
            fid = f.get('id')
            name = f.get('restaurant') or f.get('name')
            addr = f.get('address') or ''
            cat = f.get('category') or ''
            rating = f.get('rating') or 4.5

            url = f.get('deliveryUrl') or ''
            if not url or not url.startswith('http') or 'danh-sach' in url:
                clean_name = re.sub(r'[\r\n\t]+', ' ', name).strip()
                url = f"https://shopeefood.vn/binh-dinh/danh-sach-dia-diem-phuc-vu-giao-hang-tai-quy-nhon?q={clean_name}"

            low_name = name.lower()
            tag = "Thương hiệu lớn" if any(b in low_name for b in PRIORITY_BRANDS) else ("Đặc sản hot" if any(s in low_name for s in SPECIALTY_KEYWORDS) else "Quán nhiều review")

            writer.writerow([
                fid,
                name,
                addr,
                cat,
                rating,
                url,
                "", # Cột F: Người dùng dán link affiliate s.shopee.vn vào đây
                f"store_{fid}",
                tag
            ])

    # 2. Xuất kèm JSON template
    json_data = {
        "description": "Template danh sách quán ưu tiên gắn link Shopee Affiliate",
        "total": len(top_candidates),
        "stores": [
            {
                "id": f.get('id'),
                "name": f.get('restaurant') or f.get('name'),
                "address": f.get('address'),
                "originalUrl": f.get('deliveryUrl') or "",
                "affiliateUrl": ""
            }
            for f in top_candidates
        ]
    }
    with open(OUTPUT_JSON, "w", encoding="utf-8") as f:
        json.dump(json_data, f, ensure_ascii=False, indent=2)

    print(f"🎉 Đã xuất thành công Top {len(top_candidates)} quán tiềm năng nhất!")
    print(f"  📄 File CSV (mở bằng Excel/Google Sheets): {OUTPUT_CSV}")
    print(f"  📄 File JSON template: {OUTPUT_JSON}")
    print("\n👉 Hướng dẫn: Mở file CSV, bấm vào link ở cột F để vào Shopee, copy link quán dán vào công cụ Custom Link trên affiliate.shopee.vn để lấy link rút gọn s.shopee.vn!")

if __name__ == "__main__":
    main()

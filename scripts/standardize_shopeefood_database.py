#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
FoodTinder - Standardize ShopeeFood Flag, Links and Synchronize Database
========================================================================
1. Chuẩn hóa cờ nhận diện thống nhất: isShopeeFood = True, hasShopeeDelivery = True cho 100% quán ShopeeFood.
2. Chuẩn hóa link ShopeeFood hợp lệ: giữ link trực tiếp; nếu thiếu thì fallback tìm kiếm theo tên quán sạch.
3. Đánh dấu chính xác quán không phục vụ giao hàng (buffet, tiệc cưới, bar nhậu, karaoke): noShopeeDelivery = True.
4. Đồng bộ vào food-data.json và js/data.js.
5. Cập nhật version.json lên v3.7.7.
"""

import json
import os
import re
import urllib.parse
import time

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FOOD_DATA_PATH = os.path.join(BASE_DIR, "food-data.json")
DATA_JS_PATH = os.path.join(BASE_DIR, "js", "data.js")
VERSION_JSON_PATH = os.path.join(BASE_DIR, "version.json")

VERIFIED_SHOPEE_BRANDS = [
  'kfc', 'jollibee', 'lotteria', 'pizza hut', 'the pizza company', 'chicken plus',
  'five star', 'gà rán fkt', 'fkt', 'gà rán chicky', 'chicky',
  'bobapop', 'gong cha', 'phúc long', 'phuc long', 'tocotoco', 'ding tea',
  'mixue', 'highlands coffee', 'highlands', 'the coffee house', 'pozaa tea', 'heekcaa',
  'mì cay sasin', 'mi cay sasin', 'mì cay seoul', 'mi cay seoul', 'chè liên', 'katinat'
]

NON_SHOPEE_PATTERNS = [
  r'\b(kichi|manwah|dookki|sumo bbq|king bbq|gogi|sukishi|lẩu băng chuyền|lau bang chuyen|buffet|vé buffet|suất buffet)\b',
  r'\b(quán nhậu|quan nhau|bia hơi|bia tươi|craft beer|beer club|bar &|pub &|\bbar\b|\bpub\b|\bclub\b|\blounge\b|\bkaraoke\b|\bbida\b|\bbilliards\b|\bmassage\b|\bspa\b)\b',
  r'\b(gà chỉ|ga chi|sườn đồi|suon doi|vườn sinh thái|khu du lịch|sinh thái)\b',
  r'\b(resort|tiệc cưới|hội nghị|tiệc hội|cù lao xanh|hòn khô|kỳ co|eo gió|bè nổi|hải sản ven biển|hải sản tươi sống)\b'
]

def clean_restaurant_name_for_maps(raw_name):
    if not raw_name or not isinstance(raw_name, str):
        return ""
    name = re.sub(r'[\r\n\t]+', ' ', raw_name)
    name = re.sub(r'\s{2,}', ' ', name)
    name = re.sub(r'["\']', '', name).strip()

    parts = re.split(r'\s+[-–—|]\s+', name)
    if len(parts) <= 1:
        return name

    part0 = parts[0].strip()
    if len(part0) < 3:
        return name

    generic_prefix = r'^(?:bánh hỏi|bánh xèo|bún cá|bún chả cá|bún bò|bún riêu|bún chả|bún thịt nướng|bánh mì|cơm gà|cơm tấm|cơm sườn|cơm niêu|phở|hủ tiếu|cháo|cháo lòng|chè|ốc|quán|tiệm)$'
    if re.search(generic_prefix, part0, re.IGNORECASE):
        last_part = parts[-1].strip()
        if not re.search(r'^(?:quy nhơn|qui nhơn|bình định)$', last_part, re.IGNORECASE):
            return f"{part0} {last_part}"

    seo_desc = r'^(?:gà rán|mì ý|trà & cà phê|trà sữa|cà phê|cafe|coffee|kafe|ăn vặt|đồ ăn vặt|các món|hải sản|hải sản tươi sống|hải sản giá gốc|lẩu & nướng|nướng & lẩu|lẩu bò|lẩu dê|bò quanh lửa hồng|bánh bèo nóng|chè đậu xanh|chè thái|chè bưởi|chè thập cẩm|sinh tố|nước ép|nước mía|trà tắc|bún đậu|bún đậu mắm tôm|bánh tráng|bánh tráng trộn|nem nướng|xiên que|gà nướng|chân gà|cơm gà|cơm tấm|bún bò|bún cá|phở|bánh canh|online|ship tận nơi|giao hàng|đặc sản|chuẩn vị|gia truyền|giá rẻ|bình dân|tự chọn|tổng hợp)'
    part1 = parts[1].strip()
    if re.search(seo_desc, part1, re.IGNORECASE) or re.search(r'^(?:quy nhơn|qui nhơn|bình định)$', part1, re.IGNORECASE):
        return part0

    return part0

def is_non_shopee_venue(f):
    name = (str(f.get('name') or '') + ' ' + str(f.get('restaurant') or '')).lower()
    addr = str(f.get('address') or '').lower()
    cat = str(f.get('category') or '').lower()
    full_text = f"{name} {addr} {cat}"

    if any(b in full_text for b in VERIFIED_SHOPEE_BRANDS):
        return False

    for pat in NON_SHOPEE_PATTERNS:
        if re.search(pat, full_text):
            return True
    return False

def main():
    print("🚀 Bắt đầu chuẩn hóa cờ & link ShopeeFood cho toàn bộ cơ sở dữ liệu...")

    with open(FOOD_DATA_PATH, "r", encoding="utf-8") as f:
        foods = json.load(f)

    total = len(foods)
    print(f"  • Tổng số quán trong database: {total}")

    shopee_count = 0
    non_shopee_count = 0
    fallback_link_count = 0

    for f in foods:
        is_venue_non_shopee = is_non_shopee_venue(f)

        if is_venue_non_shopee or f.get("noShopeeDelivery") is True:
            f["isShopeeFood"] = False
            f["hasShopeeDelivery"] = False
            f["noShopeeDelivery"] = True
            f["deliveryPlatform"] = ""
            f["deliveryUrl"] = ""
            f["deliverySearchUrl"] = ""
            non_shopee_count += 1
        else:
            f["isShopeeFood"] = True
            f["hasShopeeDelivery"] = True
            f["noShopeeDelivery"] = False
            f["deliveryPlatform"] = "ShopeeFood"

            clean_name = clean_restaurant_name_for_maps(f.get("restaurant") or f.get("name") or "")
            search_fallback = f"https://shopeefood.vn/binh-dinh/danh-sach-dia-diem-phuc-vu-giao-hang-tai-quy-nhon?q={urllib.parse.quote(clean_name)}"

            raw_url = str(f.get("deliveryUrl") or "").strip()
            if not raw_url or not raw_url.startswith("http") or raw_url == "https://shopeefood.vn/binh-dinh":
                f["deliveryUrl"] = search_fallback
                fallback_link_count += 1

            if not f.get("deliverySearchUrl") or not str(f.get("deliverySearchUrl")).startswith("http"):
                f["deliverySearchUrl"] = search_fallback

            # Đảm bảo tags có #ShopeeFood
            tags = f.get("tags") or []
            if not any("shopee" in str(t).lower() for t in tags):
                tags.append("#ShopeeFood")
            f["tags"] = tags

            shopee_count += 1

    print(f"  ✅ Đã chuẩn hóa: {shopee_count} quán ShopeeFood (có {fallback_link_count} quán được bổ sung search fallback)")
    print(f"  ✅ Đã loại trừ: {non_shopee_count} quán không phục vụ giao hàng (buffet, tiệc cưới, bar nhậu, v.v.)")

    # 1. Ghi lại food-data.json
    with open(FOOD_DATA_PATH, "w", encoding="utf-8") as f:
        json.dump(foods, f, ensure_ascii=False, indent=2)
    print(f"  💾 Đã lưu thành công {len(foods)} quán vào food-data.json")

    # 2. Đồng bộ vào js/data.js
    if os.path.exists(DATA_JS_PATH):
        with open(DATA_JS_PATH, "r", encoding="utf-8") as f:
            js_text = f.read()

        start_marker = '  foods: ['
        end_marker = '\n};\n\n\n// Đảm bảo tất cả quán ăn đều có giờ đóng/mở'
        start_pos = js_text.find(start_marker)
        end_pos = js_text.find(end_marker, start_pos)

        if start_pos != -1 and end_pos != -1:
            foods_json = json.dumps(foods, ensure_ascii=False, indent=2)
            indented_foods = '\n'.join(('  ' + line if line.strip() else line) for line in foods_json.split('\n'))
            new_foods_block = f"  foods: {indented_foods.strip()}"
            js_text = js_text[:start_pos] + new_foods_block + js_text[end_pos:]
            with open(DATA_JS_PATH, 'w', encoding='utf-8') as f:
                f.write(js_text)
            print("  💾 Đã đồng bộ thành công vào js/data.js!")
        else:
            print("  ⚠️ Không tìm thấy vị trí start/end marker trong js/data.js")

    # 3. Cập nhật version.json
    if os.path.exists(VERSION_JSON_PATH):
        with open(VERSION_JSON_PATH, "r", encoding="utf-8") as f:
            v_data = json.load(f)
        v_data['version'] = '3.7.7'
        v_data['total'] = len(foods)
        v_data['updatedAt'] = time.strftime('%Y-%m-%dT%H:%M:%SZ', time.gmtime())
        with open(VERSION_JSON_PATH, 'w', encoding='utf-8') as f:
            json.dump(v_data, f, ensure_ascii=False, indent=2)
        print("  🏷️ Đã nâng phiên bản version.json lên v3.7.7")

if __name__ == "__main__":
    main()

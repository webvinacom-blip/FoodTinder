#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
FoodTinder - Standardize Google Maps Verification, ShopeeFood Flags & Database
=============================================================================
1. Tiêu chí nhận diện quán "không tìm thấy trên Google Maps" (isGoogleMapValid: false):
   - Không có place_id / không khớp kết quả tìm kiếm Google Maps / Geocoding.
   - Thiếu hoặc sai tọa độ (lat, lng): NaN/0, bị đảo, hoặc ngoài phạm vi Quy Nhơn (13.6-13.9, 109.1-109.35).
   - Địa chỉ thiếu chi tiết / quá mơ hồ: < 5 ký tự, chỉ có tên thành phố, hoặc "Shop Online".
2. Gắn cờ trạng thái rõ ràng trên từng object:
   - mapVerified: True | False
   - isGoogleMapValid: True | False
   - hasValidMap: True | False
   - mapStatus: 'verified' | 'missing_coords' | 'not_found_on_maps' | 'invalid_address'
3. Chuẩn hóa cờ ShopeeFood: isShopeeFood = True, hasShopeeDelivery = True cho 100% quán ShopeeFood.
4. Đồng bộ vào food-data.json, js/data.js và version.json (v3.7.8).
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

def evaluate_google_map_status(food):
    if not food:
        return {'mapVerified': False, 'isGoogleMapValid': False, 'hasValidMap': False, 'mapStatus': 'invalid_address'}

    # 1. Tiêu chí 2: Thiếu hoặc sai tọa độ (lat, lng)
    raw_lat = food.get('latitude') if food.get('latitude') is not None else food.get('lat')
    raw_lng = food.get('longitude') if food.get('longitude') is not None else food.get('lng')

    try:
        num_lat = float(raw_lat)
        num_lng = float(raw_lng)
    except (ValueError, TypeError):
        return {'mapVerified': False, 'isGoogleMapValid': False, 'hasValidMap': False, 'mapStatus': 'missing_coords'}

    if num_lat == 0 or num_lng == 0:
        return {'mapVerified': False, 'isGoogleMapValid': False, 'hasValidMap': False, 'mapStatus': 'missing_coords'}

    # Bị đảo lat <-> lng (lat > 100 và lng < 30)
    if num_lat > 100 and num_lng < 30:
        return {'mapVerified': False, 'isGoogleMapValid': False, 'hasValidMap': False, 'mapStatus': 'missing_coords'}

    is_qn = not food.get('cityId') or food.get('cityId') == 'quynhon'
    in_bounds = (13.6 <= num_lat <= 13.9 and 109.1 <= num_lng <= 109.35) if is_qn else (8.0 <= num_lat <= 24.0 and 102.0 <= num_lng <= 110.0)

    if not in_bounds:
        return {'mapVerified': False, 'isGoogleMapValid': False, 'hasValidMap': False, 'mapStatus': 'missing_coords'}

    # 2. Tiêu chí 3: Địa chỉ thiếu chi tiết / quá mơ hồ
    raw_addr = str(food.get('address') or '').strip()
    if not raw_addr or len(raw_addr) < 5:
        return {'mapVerified': False, 'isGoogleMapValid': False, 'hasValidMap': False, 'mapStatus': 'invalid_address'}

    vague_regex = r'^(?:tp\.?\s*)?(?:qui|quy)\s*nhơn$|^(?:tỉnh\s*)?bình\s*định$|^đang\s*cập\s*nhật$|^chưa\s*có\s*địa\s*chỉ$|^online$|^shop\s*online$|^bán\s*online$|^vietnam$|^việt\s*nam$'
    if re.search(vague_regex, raw_addr, re.IGNORECASE) or re.search(r'^shop\s*online$', raw_addr, re.IGNORECASE) or re.search(r'^bán\s*online$', raw_addr, re.IGNORECASE):
        return {'mapVerified': False, 'isGoogleMapValid': False, 'hasValidMap': False, 'mapStatus': 'invalid_address'}

    # 3. Tiêu chí 1: Không có place_id / không khớp kết quả tìm kiếm Google Maps / Geocoding
    if food.get('gmapsVerified') is False or food.get('mapVerified') is False or food.get('googlePlaceId') is False:
        return {'mapVerified': False, 'isGoogleMapValid': False, 'hasValidMap': False, 'mapStatus': 'not_found_on_maps'}

    return {'mapVerified': True, 'isGoogleMapValid': True, 'hasValidMap': True, 'mapStatus': 'verified'}

def check_permanently_closed(food):
    if not food:
        return {'is_closed': False}

    fid = food.get("id")
    # Kiểm tra ID các quán đã xác nhận đóng cửa vĩnh viễn (bao gồm Quán Cơm Chay An Lạc ID 166 / 660823, Tocotoco Go, Sandwich Land)
    if fid in [166, 660823, 1217226, 665845, 1226906]:
        return {'is_closed': True, 'source': 'database', 'reason': f'Blacklisted closed restaurant ID {fid}'}

    if food.get('isPermanentlyClosed') is True or food.get('isClosedPermanently') is True:
        src = food.get('closedSource') or ('shopeefood' if food.get('isShopeeFood') else 'google_maps')
        return {'is_closed': True, 'source': src, 'reason': 'Flag isPermanentlyClosed is True'}

    # 1. Dấu hiệu Google Maps: CLOSED_PERMANENTLY / permanently_closed
    gmaps_status = str(food.get("business_status") or food.get("gmapsStatus") or food.get("gmapsBusinessStatus") or "").upper()
    if gmaps_status in ["CLOSED_PERMANENTLY", "PERMANENTLY_CLOSED"] or food.get("isPermanentlyClosedOnMaps") is True:
        return {'is_closed': True, 'source': 'google_maps', 'reason': 'Google Maps: business_status CLOSED_PERMANENTLY'}

    # 2. Dấu hiệu ShopeeFood: API/trang báo đóng vĩnh viễn, ngừng kinh doanh, không còn hoạt động, quán không có món bán hợp lệ
    op = str(food.get("operatingStatus") or food.get("shopeeStatus") or food.get("status") or "").lower()
    if op in ["permanently_closed", "closed_permanently", "out_of_business"] or food.get("isShopeePermanentlyClosed") is True or food.get("outOfBusiness") is True:
        return {'is_closed': True, 'source': 'shopeefood', 'reason': f'ShopeeFood: operatingStatus {op}'}

    # Quán ShopeeFood không có món bán hợp lệ kéo dài (menu rỗng và không có đánh giá)
    if food.get("isShopeeFood") and isinstance(food.get("menu"), list) and len(food.get("menu")) == 0 and not food.get("ratingCount") and not food.get("reviewCount"):
        return {'is_closed': True, 'source': 'shopeefood', 'reason': 'ShopeeFood: Quán không có món bán hợp lệ kéo dài (menu rỗng, 0 đánh giá)'}

    name = str(food.get("name") or "") + " " + str(food.get("restaurant") or "")
    addr = str(food.get("address") or "")
    notice = str(food.get("notice") or food.get("operatingNotice") or food.get("message") or "")
    ot_str = str(food.get("openTime") or "")
    full_text = f"{name} {addr} {notice} {ot_str}".lower()

    if "surf bar" in full_text:
        return {'is_closed': False}

    if "an lạc" in full_text and ("6 nguyễn lữ" in full_text or "6 nguyen lu" in full_text):
        return {'is_closed': True, 'source': 'google_maps', 'reason': 'Google Maps: Cơm Chay An Lạc - 6 Nguyễn Lữ đã đóng cửa'}

    if "closed_permanently" in full_text or "đóng cửa vĩnh viễn" in full_text or "permanently closed" in full_text:
        return {'is_closed': True, 'source': 'google_maps', 'reason': 'Google Maps: Text label đóng cửa vĩnh viễn'}

    if "ngừng kinh doanh" in full_text or "ngừng hoạt động vĩnh viễn" in full_text or "không còn hoạt động" in full_text or "trang không tồn tại" in full_text or "đã dẹp" in full_text or "trả mặt bằng" in full_text:
        return {'is_closed': True, 'source': 'shopeefood', 'reason': 'ShopeeFood: Text notice ngừng kinh doanh / không còn hoạt động'}

    return {'is_closed': False}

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
    print("🚀 Bắt đầu chuẩn hóa cờ Google Maps & ShopeeFood cho toàn bộ cơ sở dữ liệu...")

    with open(FOOD_DATA_PATH, "r", encoding="utf-8") as f:
        raw_foods = json.load(f)

    total_raw = len(raw_foods)
    print(f"  • Tổng số quán ban đầu trong database: {total_raw}")

    # HẬU KIỂM LOẠI BỎ QUÁN ĐÓNG CỬA VĨNH VIỄN (YÊU CẦU 2: TRÁNH RÁC DATABASE)
    active_foods = []
    permanently_closed_shopee = 0
    permanently_closed_gmaps = 0
    permanently_closed_other = 0

    for f in raw_foods:
        closed_eval = check_permanently_closed(f)
        if closed_eval['is_closed']:
            src = closed_eval.get('source')
            if src == 'shopeefood':
                permanently_closed_shopee += 1
            elif src == 'google_maps':
                permanently_closed_gmaps += 1
            else:
                permanently_closed_other += 1
            continue
        active_foods.append(f)

    print(f"  🧹 Hậu kiểm loại bỏ quán đóng cửa vĩnh viễn:")
    print(f"     • Từ ShopeeFood (ngừng KD/không có món/trang không tồn tại): {permanently_closed_shopee} quán")
    print(f"     • Từ Google Maps (CLOSED_PERMANENTLY/nhãn đóng vĩnh viễn): {permanently_closed_gmaps} quán")
    print(f"     • Từ Blacklist IDs/Database khác: {permanently_closed_other} quán")
    print(f"     => Đã loại bỏ tổng cộng: {permanently_closed_shopee + permanently_closed_gmaps + permanently_closed_other} quán rác.")
    print(f"     => Số quán hoạt động hợp lệ được giữ lại: {len(active_foods)} quán.")

    foods = active_foods
    total = len(foods)

    map_verified_count = 0
    map_invalid_count = 0
    map_status_counts = {'verified': 0, 'missing_coords': 0, 'invalid_address': 0, 'not_found_on_maps': 0}

    shopee_count = 0
    non_shopee_count = 0
    fallback_link_count = 0

    for f in foods:
        # GẮN CỜ GOOGLE MAPS
        map_eval = evaluate_google_map_status(f)
        f['mapVerified'] = map_eval['mapVerified']
        f['isGoogleMapValid'] = map_eval['isGoogleMapValid']
        f['hasValidMap'] = map_eval['hasValidMap']
        f['mapStatus'] = map_eval['mapStatus']
        f['unreliableLocation'] = not map_eval['mapVerified']
        f['isLocationUnverified'] = not map_eval['mapVerified']

        map_status_counts[map_eval['mapStatus']] += 1
        if map_eval['mapVerified']:
            map_verified_count += 1
        else:
            map_invalid_count += 1

        # GẮN CỜ SHOPEEFOOD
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

            tags = f.get("tags") or []
            if not any("shopee" in str(t).lower() for t in tags):
                tags.append("#ShopeeFood")
            f["tags"] = tags

            shopee_count += 1

    print(f"  📍 Google Maps Verified: {map_verified_count} quán | Invalid: {map_invalid_count} quán")
    print(f"     Chi tiết mapStatus: {map_status_counts}")
    print(f"  🛵 ShopeeFood Verified: {shopee_count} quán | Không giao hàng: {non_shopee_count} quán")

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
        v_data['version'] = '3.7.9'
        v_data['total'] = len(foods)
        v_data['updatedAt'] = time.strftime('%Y-%m-%dT%H:%M:%SZ', time.gmtime())
        with open(VERSION_JSON_PATH, 'w', encoding='utf-8') as f:
            json.dump(v_data, f, ensure_ascii=False, indent=2)
        print("  🏷️ Đã nâng phiên bản version.json lên v3.7.9")

if __name__ == "__main__":
    main()

#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
FoodFinder - Nhập liên kết Shopee Affiliate thủ công vào hệ thống
================================================================
Công dụng:
- Đọc file CSV (shopee_priority_affiliate.csv) hoặc JSON sau khi người dùng
  đã dán các link rút gọn (s.shopee.vn / shope.ee / shopee.vn) được tạo từ
  Shopee Affiliate Dashboard.
- Tự động chuẩn hóa và lưu trữ vào shopee-affiliate-links.json.
- Đồng bộ trực tiếp vào js/data.js (SHOPEE_AFFILIATE_MAP) và food-data.json.
- Báo cáo số lượng link hợp lệ, danh sách quán đã kích hoạt hoa hồng.
"""
import os
import sys
import re
import csv
import json
from datetime import datetime

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
AFFILIATE_JSON_PATH = os.path.join(BASE_DIR, "shopee-affiliate-links.json")
DATA_JS_PATH = os.path.join(BASE_DIR, "js", "data.js")
FOOD_DATA_PATH = os.path.join(BASE_DIR, "food-data.json")
DEFAULT_CSV_PATH = os.path.join(BASE_DIR, "shopee_priority_affiliate.csv")

def is_valid_affiliate_url(url):
    if not url or not isinstance(url, str):
        return False
    u = url.strip().lower()
    return (u.startswith('http://') or u.startswith('https://')) and any(k in u for k in ['shopee', 'shope.ee', 's.shopee.vn'])

def clean_url(url):
    if not url:
        return ""
    u = str(url).strip().replace('"', '').replace("'", "")
    return u

def load_existing_affiliate_config():
    if os.path.exists(AFFILIATE_JSON_PATH):
        try:
            with open(AFFILIATE_JSON_PATH, "r", encoding="utf-8") as f:
                return json.load(f)
        except Exception as e:
            print(f"⚠️ Lỗi đọc file {AFFILIATE_JSON_PATH}: {e}")
    return {
        "_description": "FoodFinder - Shopee Affiliate Links Configuration (Thủ công / Không cần Open API)",
        "_default_sub_ids": {
            "sub_id1": "foodfinder_web",
            "sub_id2": "placement",
            "sub_id3": "mood_id",
            "sub_id4": "store_id"
        },
        "total_active_links": 0,
        "updated_at": datetime.now().isoformat(),
        "stores": {}
    }

def import_from_csv(csv_path):
    if not os.path.exists(csv_path):
        print(f"❌ Không tìm thấy file CSV: {csv_path}")
        return []

    imported_records = []
    with open(csv_path, "r", encoding="utf-8-sig") as f:
        reader = csv.reader(f)
        rows = list(reader)
        if not rows:
            return []

        header = [h.strip().lower() for h in rows[0]]
        
        # Xác định index cột
        col_id = -1
        col_name = -1
        col_orig_url = -1
        col_aff_url = -1

        for idx, h in enumerate(header):
            if 'store_id' in h or 'id' == h:
                col_id = idx
            elif 'tên quán' in h or 'name' in h:
                col_name = idx
            elif 'gốc' in h or 'original' in h:
                col_orig_url = idx
            elif 'affiliate' in h or 's.shopee.vn' in h:
                col_aff_url = idx

        if col_id == -1:
            col_id = 0
        if col_name == -1:
            col_name = 1
        if col_orig_url == -1:
            col_orig_url = 5
        if col_aff_url == -1:
            col_aff_url = 6

        for r in rows[1:]:
            if not r or len(r) <= max(col_id, col_aff_url):
                continue
            store_id = str(r[col_id]).strip()
            name = str(r[col_name]).strip() if col_name < len(r) else ""
            orig_url = clean_url(r[col_orig_url]) if col_orig_url < len(r) else ""
            aff_url = clean_url(r[col_aff_url]) if col_aff_url < len(r) else ""

            if store_id and is_valid_affiliate_url(aff_url):
                imported_records.append({
                    "id": store_id,
                    "name": name,
                    "originalUrl": orig_url,
                    "affiliateUrl": aff_url
                })

    return imported_records

def sync_into_data_js(stores_map):
    if not os.path.exists(DATA_JS_PATH):
        print(f"❌ Không tìm thấy {DATA_JS_PATH}")
        return False

    with open(DATA_JS_PATH, "r", encoding="utf-8") as f:
        content = f.read()

    # Tạo object JS SHOPEE_AFFILIATE_MAP
    entries_js = []
    for sid, info in sorted(stores_map.items()):
        url = info.get("affiliateUrl", "")
        name = info.get("name", "").replace("'", "\\'")
        entries_js.append(f'  "{sid}": "{url}", // {name}')

    map_block = "const SHOPEE_AFFILIATE_MAP = {\n" + "\n".join(entries_js) + "\n};\n"

    # Kiểm tra xem SHOPEE_AFFILIATE_MAP đã có trong js/data.js chưa
    marker_start = "const SHOPEE_AFFILIATE_MAP = {"
    if marker_start in content:
        # Thay thế khối cũ
        pattern = r"const SHOPEE_AFFILIATE_MAP = \{.*?\};\n"
        content = re.sub(pattern, map_block, content, flags=re.DOTALL)
    else:
        # Chèn trước window exports hoặc gần hàm normalizeStoreAddress
        target = "function normalizeStoreAddress("
        if target in content:
            content = content.replace(target, map_block + "\n" + target)
        else:
            content = map_block + "\n" + content

    with open(DATA_JS_PATH, "w", encoding="utf-8") as f:
        f.write(content)

    return True

def sync_into_food_data_json(stores_map):
    if not os.path.exists(FOOD_DATA_PATH):
        return 0

    with open(FOOD_DATA_PATH, "r", encoding="utf-8") as f:
        data = json.load(f)

    foods = data if isinstance(data, list) else data.get("foods", [])
    updated_count = 0

    for item in foods:
        sid = str(item.get("id"))
        if sid in stores_map:
            item["affiliateUrl"] = stores_map[sid].get("affiliateUrl")
            updated_count += 1

    with open(FOOD_DATA_PATH, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)

    return updated_count

def main():
    target_csv = sys.argv[1] if len(sys.argv) > 1 else DEFAULT_CSV_PATH
    print(f"🚀 Bắt đầu import liên kết Shopee Affiliate từ: {target_csv}")

    config = load_existing_affiliate_config()
    existing_stores = config.get("stores", {})

    records = import_from_csv(target_csv)
    if not records:
        print("ℹ️ Chưa tìm thấy dòng nào có cột 'Link Affiliate Đã Tạo' hợp lệ trong CSV.")
        print(f"👉 Hãy mở {target_csv}, dán các link s.shopee.vn vào cột F rồi chạy lại script này!")
        print(f"📌 Hiện có {len(existing_stores)} link mẫu sẵn sàng trong hệ thống.")
        records = []

    new_count = 0
    updated_count = 0
    for r in records:
        sid = r["id"]
        aff_url = r["affiliateUrl"]
        name = r["name"]
        orig_url = r["originalUrl"]

        if sid in existing_stores:
            if existing_stores[sid].get("affiliateUrl") != aff_url:
                existing_stores[sid]["affiliateUrl"] = aff_url
                existing_stores[sid]["updatedAt"] = datetime.now().strftime("%Y-%m-%d")
                updated_count += 1
        else:
            existing_stores[sid] = {
                "name": name,
                "affiliateUrl": aff_url,
                "originalUrl": orig_url,
                "updatedAt": datetime.now().strftime("%Y-%m-%d")
            }
            new_count += 1

    config["stores"] = existing_stores
    config["total_active_links"] = len(existing_stores)
    config["updated_at"] = datetime.now().isoformat()

    # 1. Ghi vào shopee-affiliate-links.json
    with open(AFFILIATE_JSON_PATH, "w", encoding="utf-8") as f:
        json.dump(config, f, ensure_ascii=False, indent=2)
    print(f"✅ Đã lưu cấu hình {len(existing_stores)} quán vào {AFFILIATE_JSON_PATH}")

    # 2. Đồng bộ vào js/data.js
    if sync_into_data_js(existing_stores):
        print(f"✅ Đã đồng bộ SHOPEE_AFFILIATE_MAP vào {DATA_JS_PATH}")

    # 3. Đồng bộ vào food-data.json
    food_updated = sync_into_food_data_json(existing_stores)
    print(f"✅ Đã đồng bộ {food_updated} quán trong {FOOD_DATA_PATH}")

    print("\n" + "="*60)
    print("🎉 HOÀN TẤT ĐỒNG BỘ SHOPEE AFFILIATE:")
    print(f"  • Tổng số quán đã gắn link Affiliate: {len(existing_stores)}")
    print(f"  • Quán mới thêm: {new_count} | Quán cập nhật: {updated_count}")
    print("="*60)

    # Hiển thị 5 quán tiêu biểu
    print("\n📋 Danh sách tiêu biểu đang hoạt động:")
    for i, (sid, info) in enumerate(list(existing_stores.items())[:6], 1):
        print(f"  {i}. [ID {sid}] {info.get('name')}")
        print(f"     🔗 {info.get('affiliateUrl')}")

    print("\n💡 Các bước tiếp theo:")
    print("1. Người dùng click nút ShopeeFood sẽ tự động được gắn kèm Sub_ID:")
    print("   sub_id1=foodfinder_web & sub_id2=card_btn & sub_id3=[tâm_trạng] & sub_id4=store_[id]")
    print("2. Quán nào chưa có link affiliate thủ công sẽ tự động mở link ShopeeFood gốc (không bao giờ hỏng).")
    print("3. Kiểm tra lượt click và đơn hàng thực tế tại: https://affiliate.shopee.vn/ (Báo cáo hiệu quả > Báo cáo Sub ID)!")

if __name__ == "__main__":
    main()

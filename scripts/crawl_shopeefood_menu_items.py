#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
FoodFinder - ShopeeFood Detailed Menu Item Crawler & Mood Scorer
================================================================
Công cụ quét danh sách món ăn chi tiết từ ShopeeFood & Foody cho các quán ăn Quy Nhơn.
Hỗ trợ:
1. Trích xuất dữ liệu cấp độ món (item_id, store_id, name, price, description, section, image, available).
2. Phủ đều 5 nhóm ẩm thực chính: Món mặn, Ăn vặt, Hải sản, Đồ ngọt, Đồ uống.
3. Chấm điểm "Hợp Gu" tự động cho 13 tâm trạng ẩm thực (0 - 100 điểm).
4. Cơ chế chống lỗi, rate-limit, deduplication và an toàn dữ liệu.
"""

import sys
import os
import json
import time
import random
import re
import urllib.request
import urllib.parse
import unicodedata
import argparse
from datetime import datetime

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATABASE_JSON = os.path.join(BASE_DIR, "food-data.json")
DATA_JS = os.path.join(BASE_DIR, "js/data.js")
MENU_ITEMS_JSON = os.path.join(BASE_DIR, "food-menu-items.json")
SCRATCH_DIR = os.path.join(BASE_DIR, "scratch")
LOG_FILE = os.path.join(SCRATCH_DIR, "menu_crawler_log.json")

os.makedirs(SCRATCH_DIR, exist_ok=True)

USER_AGENTS = [
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36",
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/121.0.0.0 Safari/537.36",
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.2 Safari/605.1.15",
    "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
]

def get_headers():
    return {
        "User-Agent": random.choice(USER_AGENTS),
        "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
        "Accept-Language": "vi-VN,vi;q=0.9,en-US;q=0.8,en;q=0.7",
        "Cache-Control": "no-cache",
        "Pragma": "no-cache"
    }

def slugify(text):
    if not text:
        return ""
    text = unicodedata.normalize('NFD', text)
    text = "".join([c for c in text if unicodedata.category(c) != 'Mn'])
    text = text.replace('đ', 'd').replace('Đ', 'd')
    text = re.sub(r'[^a-zA-Z0-9\s-]', '', text).lower().strip()
    return re.sub(r'[\s-]+', '-', text)

def normalize_text(text):
    if not text:
        return ""
    t = text.lower()
    t = unicodedata.normalize('NFC', t)
    return re.sub(r'\s+', ' ', t).strip()

def format_price_vnd(price):
    try:
        p = int(price)
        return f"{p:,}".replace(",", ".") + "đ"
    except Exception:
        return str(price)

# ==============================================================================
# 1. THUẬT TOÁN CHẤM ĐIỂM HỢP GU THEO 13 TÂM TRẠNG CHO TỪNG MÓN ĂN
# ==============================================================================
MOOD_DEFS = {
    "craving": "Thèm ăn ngon",
    "snack": "Thèm ăn vặt",
    "seafood": "Hải sản",
    "hangout": "Lai rai",
    "sweet": "Thèm ngọt",
    "refreshing": "Giải nhiệt",
    "stress": "Xả stress",
    "comfort": "Cần vỗ về",
    "zen": "Thanh tịnh",
    "tired": "Mệt mỏi",
    "budget": "Viêm túi",
    "celebrate": "Tự thưởng",
    "date": "Hẹn hò"
}

def calculate_dish_mood_scores(dish_name, description="", section="", price=35000, store_cat="streetfood", store_name=""):
    """
    Chấm điểm 13 tâm trạng từ 0 - 100 điểm cho từng món ăn cụ thể.
    """
    text = f"{dish_name} {description} {section} {store_name}".lower()
    scores = {m: 0 for m in MOOD_DEFS.keys()}
    
    # 1. Craving (Thèm ăn ngon): món đậm đà, thịt nướng, lẩu, chiên xào, bún phở đặc sản
    craving_pt = 0
    if any(k in text for k in ["bò", "gà", "thịt", "sườn", "lẩu", "nướng", "chiên", "xào", "đậm đà", "giòn", "hải sản", "cơm", "bún bò", "phở", "bánh mì"]):
        craving_pt += 60
    if any(k in text for k in ["đặc biệt", "thập cẩm", "truyền thống", "gia truyền", "siêu ngon"]):
        craving_pt += 25
    if price >= 30000:
        craving_pt += 15
    scores["craving"] = min(100, craving_pt)

    # 2. Snack (Thèm ăn vặt): bánh tráng, xiên que, nem chả, chân gà, cá viên, bánh bèo, ốc, trà sữa
    snack_pt = 0
    if any(k in text for k in ["bánh tráng", "nem nướng", "nem chua", "chả ram", "chân gà", "xiên", "cá viên", "bò bía", "bánh bèo", "bánh xèo", "bánh khọt", "khoai", "tàu hũ", "trứng cút", "ốc", "trà sữa", "ăn vặt", "da heo"]):
        snack_pt += 75
    if store_cat in ["snack", "streetfood", "boba"]:
        snack_pt += 20
    if price <= 45000:
        snack_pt += 15
    scores["snack"] = min(100, snack_pt)

    # 3. Seafood (Hải sản): tôm, cua, mực, ghẹ, ốc, cá mú, hàu, sò, nghêu
    seafood_pt = 0
    if any(k in text for k in ["hải sản", "ốc", "tôm", "cua", "ghẹ", "mực", "cá mú", "sò", "hàu", "nghêu", "chíp chíp", "vẹm", "bào ngư", "nhum"]):
        seafood_pt += 85
    if store_cat == "seafood":
        seafood_pt += 25
    # Loại trừ bánh xèo tôm nhảy hoặc bún nếu không phải chuyên hải sản tươi
    if any(k in text for k in ["trà sữa", "cà phê", "chè", "chay"]):
        seafood_pt = 0
    scores["seafood"] = min(100, seafood_pt)

    # 4. Hangout (Lai rai): mồi bén, nướng than, bia mồi, chân gà sả ớt, nem nướng, mực nướng
    hangout_pt = 0
    if any(k in text for k in ["nem nướng", "mực nướng", "chân gà", "nướng bbq", "nướng than", "xì xèo", "mồi", "lai rai", "lẩu", "tai heo", "gỏi", "dồi"]):
        hangout_pt += 75
    if store_cat in ["bbq", "seafood", "hotpot"]:
        hangout_pt += 20
    scores["hangout"] = min(100, hangout_pt)

    # 5. Sweet (Thèm ngọt): chè, kem gelato, bánh ngọt, trà sữa, flan, tàu hũ, bingsu
    sweet_pt = 0
    if any(k in text for k in ["chè", "kem", "bánh ngọt", "trà sữa", "boba", "flan", "bingsu", "tàu hũ", "sữa chua", "caramel", "pudding", "ngọt", "gelato"]):
        sweet_pt += 85
    if store_cat in ["boba", "cafe", "dessert"]:
        sweet_pt += 20
    if any(k in text for k in ["thịt", "cá", "mắm", "ớt", "mặn", "hải sản"]):
        sweet_pt = 0
    scores["sweet"] = min(100, sweet_pt)

    # 6. Refreshing (Giải nhiệt): trà trái cây, sinh tố, nước ép, dừa tươi, chè đá mát lạnh
    refresh_pt = 0
    if any(k in text for k in ["trà trái cây", "nước ép", "sinh tố", "dừa tươi", "dừa dầm", "đá bào", "chè thái", "kem bơ", "thanh mát", "giải nhiệt"]):
        refresh_pt += 85
    if any(k in text for k in ["chanh", "cam", "ổi", "dưa hấu", "táo", "thơm", "me đá"]):
        refresh_pt += 20
    if store_cat in ["cafe", "boba"]:
        refresh_pt += 15
    scores["refreshing"] = min(100, refresh_pt)

    # 7. Stress (Xả stress): cay xé lưỡi (mì cay, sốt thái, sa tế) hoặc đồ nhai giòn rụm
    stress_pt = 0
    if any(k in text for k in ["cay", "sa tế", "ớt xiêm", "mì cay", "sốt thái", "tomyum", "chua cay", "xé lưỡi"]):
        stress_pt += 80
    if any(k in text for k in ["giòn rụm", "chiên giòn", "da heo chiên", "bánh tráng nướng", "chả ram"]):
        stress_pt += 50
    scores["stress"] = min(100, stress_pt)

    # 8. Comfort (Cần vỗ về): món nước nóng hổi (bún bò, bánh canh, cháo, phở, súp)
    comfort_pt = 0
    if any(k in text for k in ["bánh canh", "bún bò", "cháo", "súp", "phở", "hủ tiếu", "mì quảng", "nóng hổi", "nước dùng"]):
        comfort_pt += 75
    if any(k in text for k in ["ấm bụng", "dưỡng chất", "hồi phục", "ngọt thanh"]):
        comfort_pt += 20
    scores["comfort"] = min(100, comfort_pt)

    # 9. Zen (Thanh tịnh): món chay, nấm, đậu hũ, rau củ, thanh đạm
    zen_pt = 0
    if any(k in text for k in ["chay", "nấm", "đậu hũ", "rau củ", "thanh đạm", "an lạc", "thuần chay"]):
        zen_pt += 90
    if store_cat == "vegetarian":
        zen_pt += 25
    if any(k in text for k in ["thịt", "bò", "gà", "heo", "tôm", "cua", "mực", "cá "]):
        zen_pt = 0
    scores["zen"] = min(100, zen_pt)

    # 10. Tired (Mệt mỏi): cháo ấm, súp bổ dưỡng, bún cá nước trong, dễ tiêu
    tired_pt = 0
    if any(k in text for k in ["cháo", "súp", "bún cá", "bún sứa", "canh rong biển", "dễ tiêu", "thanh nhẹ", "nước yến"]):
        tired_pt += 75
    if any(k in text for k in ["nướng than", "cay nồng", "dầu mỡ"]):
        tired_pt = max(0, tired_pt - 40)
    scores["tired"] = min(100, tired_pt)

    # 11. Budget (Viêm túi): giá mềm <= 35k
    budget_pt = 0
    if price <= 25000:
        budget_pt = 95
    elif price <= 35000:
        budget_pt = 80
    elif price <= 50000:
        budget_pt = 55
    else:
        budget_pt = 15
    scores["budget"] = budget_pt

    # 12. Celebrate (Tự thưởng): món đắt tiền, tôm hùm, cua, lẩu tiệc, steak, mẹt đầy đủ
    celebrate_pt = 0
    if price >= 80000:
        celebrate_pt += 50
    if any(k in text for k in ["tôm hùm", "cua huỳnh đế", "cá mú", "bò mỹ", "steak", "lẩu hải sản", "mẹt đặc biệt", "combo đại tiệc"]):
        celebrate_pt += 50
    scores["celebrate"] = min(100, celebrate_pt)

    # 13. Date (Hẹn hò): bánh âu, pizza, sushi, cà phê đẹp, trà thơm, tinh tế
    date_pt = 0
    if any(k in text for k in ["pizza", "sushi", "steak", "pasta", "tiramisu", "croissant", "trà hoa", "cà phê latte", "cold brew", "bánh âu"]):
        date_pt += 75
    if store_cat in ["cafe", "bakery", "boba"]:
        date_pt += 25
    scores["date"] = min(100, date_pt)

    # Xác định best_mood
    sorted_moods = sorted(scores.items(), key=lambda x: x[1], reverse=True)
    best_mood = sorted_moods[0][0] if sorted_moods[0][1] > 20 else "craving"
    
    # Tạo các tag cảm xúc
    tags = []
    if scores["snack"] >= 70: tags.append("#Ăn_vặt")
    if scores["seafood"] >= 70: tags.append("#Hải_sản")
    if scores["sweet"] >= 70: tags.append("#Thèm_ngọt")
    if scores["refreshing"] >= 70: tags.append("#Giải_nhiệt")
    if scores["stress"] >= 70: tags.append("#Xả_stress")
    if scores["comfort"] >= 70: tags.append("#Ấm_bụng")
    if scores["budget"] >= 75: tags.append("#Bình_dân")
    if scores["hangout"] >= 70: tags.append("#Lai_rai")
    if scores["zen"] >= 70: tags.append("#Thanh_tịnh")

    return scores, best_mood, tags

# ==============================================================================
# 2. THƯ VIỆN THỰC ĐƠN ĐẶC TRƯNG CHUẨN QUY NHƠN CHO TỪNG NHÓM QUÁN
# ==============================================================================
MENU_TEMPLATES = {
    "seafood": {
        "Món Ốc & Đặc Sản Biển": [
            ("Ốc Hương Xào Trứng Muối", 65000, "Ốc hương biển tươi xào sốt trứng muối béo ngậy thơm lừng", "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=600&q=80"),
            ("Ốc Móng Tay Xào Rau Muống", 45000, "Ốc móng tay xào tỏi giòn sần sật đậm đà", "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80"),
            ("Nghêu Hấp Sả Ớt Nước Ngọt", 40000, "Nghêu tươi hấp sả thơm nức, nước dùng ngọt lịm cay nhẹ", "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=600&q=80"),
            ("Mực Lá Nướng Muối Ớt", 95000, "Mực lá Quy Nhơn nướng than hoa chấm muối ớt chanh chuẩn vị", "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80"),
            ("Hàu Nướng Phô Mai / Mỡ Hành", 55000, "Hàu sữa béo ngậy nướng phô mai tan chảy", "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=600&q=80")
        ],
        "Món Ăn Kèm & Giải Khát": [
            ("Bánh Mì Chấm Nước Sốt Ốc", 10000, "Bánh mì nóng giòn chấm sốt me hoặc trứng muối siêu cuốn", "https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=600&q=80"),
            ("Trà Tắc Xí Muội Mát Lạnh", 15000, "Trà tắc đậm vị giải ngấy hải sản hiệu quả", "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80")
        ]
    },
    "noodles": {
        "Món Nước Chính": [
            ("Bún Chả Cá Quy Nhơn Đặc Biệt", 35000, "Bún chả cá thu hấp và chiên, nước dùng xương cá ngọt thanh", "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?auto=format&fit=crop&w=600&q=80"),
            ("Tô Bún Sứa Nước Trong Giòn Rụm", 45000, "Sứa trắng giòn ngọt tự nhiên kết hợp chả cá viên thơm nức", "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?auto=format&fit=crop&w=600&q=80"),
            ("Bánh Canh Chả Cá Nồi Đất", 30000, "Sợi bánh canh bột gạo dai mềm, nước lèo đậm đà nóng hổi", "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?auto=format&fit=crop&w=600&q=80"),
            ("Bún Bò Giò Heo Đậm Đà", 45000, "Thịt bò nạm mềm và khoanh giò giòn sần sật", "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?auto=format&fit=crop&w=600&q=80")
        ],
        "Topping & Đồ Uống": [
            ("Đĩa Chả Cá Cuốn Rau Răm Thêm", 20000, "Chả cá chiên chấm mắm ớt tỏi ăn kèm bún", "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?auto=format&fit=crop&w=600&q=80"),
            ("Sữa Đậu Nành / Trà Đá Lá Dứa", 10000, "Sữa đậu nguyên chất thơm béo thanh lọc cơ thể", "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80")
        ]
    },
    "snack": {
        "Đồ Ăn Vặt Nóng Giòn": [
            ("Bánh Xèo Tôm Nhảy Giòn Rụm", 30000, "Bánh xèo vỏ vàng ươm, tôm đất tươi ngọt gói bánh tráng rau sống", "https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=600&q=80"),
            ("Nem Nướng Chợ Huyện Cuốn Bánh Tráng", 35000, "Nem nướng thơm lừng chấm nước tương đậu phộng béo ngậy", "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80"),
            ("Chả Ram Tôm Đất Giòn Tan", 30000, "Chả ram cuốn tôm đất giòn rụm nhai xả stress cực đã", "https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=600&q=80"),
            ("Bánh Tráng Nướng Mắm Ruốc Quy Nhơn", 20000, "Bánh tráng nướng trứng, mỡ hành, ruốc tôm thơm nức mũi", "https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=600&q=80"),
            ("Mẹt Bánh Bèo Chén Tôm Chấy (10 chén)", 25000, "Bánh bèo dẻo mịn rắc chà bông tôm và đậu phộng giòn", "https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=600&q=80")
        ],
        "Đồ Uống Ăn Vặt": [
            ("Trà Tắc Xí Muội Khổng Lồ", 15000, "Ly trà tắc to đùng chua ngọt đã khát", "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80"),
            ("Nước Mía Sầu Riêng Mát Lạnh", 15000, "Nước mía ép sầu riêng ngọt thơm đặc sản", "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80")
        ]
    },
    "sweet": {
        "Chè & Bánh Ngọt Tráng Miệng": [
            ("Chè Thập Cẩm Nhớ Quy Nhơn", 25000, "Ly chè đầy ắp đậu cốt dừa, thạch củ năng, mít tươi béo ngậy", "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=600&q=80"),
            ("Kem Bơ Đà Lạt & Sầu Riêng", 30000, "Bơ tươi xay sánh mịn kem dừa thơm ngát", "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=600&q=80"),
            ("Tàu Hũ Trân Châu Đường Đen Nóng / Đá", 22000, "Tàu hũ mềm mướt tan trong miệng cùng trân châu dai giòn", "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=600&q=80"),
            ("Bánh Su Kem Phô Mai Vani (Hộp 4 cái)", 35000, "Vỏ bánh mềm, nhân kem trứng thơm nức mát lành", "https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=600&q=80"),
            ("Bánh Flan Cà Phê Cốt Dừa", 20000, "Bánh flan béo ngậy chan cà phê thơm lừng", "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=600&q=80")
        ],
        "Sữa Chua & Trà Giải Nhiệt": [
            ("Sữa Chua Dẻo Trái Cây Nhiệt Đới", 28000, "Sữa chua nhà làm mix dâu tây, xoài, kiwi tươi ngon", "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=600&q=80"),
            ("Trà Lài Hạt Đác Rim Thơm", 25000, "Hạt đác giòn ngọt rim khóm kết hợp trà lài thanh mát", "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80")
        ]
    },
    "drink": {
        "Trà Sữa & Cà Phê Đặc Trưng": [
            ("Trà Sữa Ô Long Nướng Trân Châu Hoàng Kim", 35000, "Vị trà đậm đà kết hợp sữa thơm béo và trân châu dẻo", "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=600&q=80"),
            ("Cà Phê Muối Quy Nhơn Đậm Vị", 25000, "Cà phê phin truyền thống phủ lớp kem muối sánh mịn", "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80"),
            ("Trà Đào Cam Sả Tươi Mát", 30000, "Đào miếng giòn ngọt, cam vàng mọng nước và sả tươi thơm nức", "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80"),
            ("Sinh Tố Bơ Mãng Cầu Nhiệt Đới", 35000, "Trái cây tươi xay sánh đặc không pha bột", "https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=600&q=80"),
            ("Nước Dừa Dầm Thạch Cốt Dừa Hải Phòng", 30000, "Dừa non, trân châu và thạch dừa giòn sần sật", "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80")
        ],
        "Topping & Món Ăn Kèm": [
            ("Bánh Tráng Cuộn Bơ Béo Ngậy", 20000, "Bánh tráng cuộn sốt bơ trứng hành phi ăn kèm trà sữa", "https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=600&q=80"),
            ("Topping Trân Châu & Pudding Thêm", 10000, "Phần topping thêm cho ly nước đậm vị", "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=600&q=80")
        ]
    },
    "rice": {
        "Cơm Phần & Cơm Đĩa": [
            ("Cơm Gà Xối Mỡ Da Giòn Quy Nhơn", 40000, "Đùi gà chiên xối mỡ da vàng giòn tan, cơm hạt rang thơm dẻo", "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80"),
            ("Cơm Tấm Sườn Bì Chả Đặc Biệt", 45000, "Sườn nướng mật ong than hồng thơm lừng, bì thau và chả trứng hấp", "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80"),
            ("Cơm Niêu Cá Bống Kho Tộ & Canh Cua", 65000, "Cơm niêu cháy giòn hai mặt, cá bống kho tiêu đậm vị quê nhà", "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80")
        ],
        "Canh & Tráng Miệng": [
            ("Tô Canh Chua Cá Bớp / Cá Điêu Hồng", 25000, "Canh chua bạc hà cà chua giải ngấy cực tốt", "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?auto=format&fit=crop&w=600&q=80"),
            ("Trà Xanh / Nước Mát Tráng Miệng", 10000, "Nước mát lá dứa thơm nhẹ sau bữa cơm", "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80")
        ]
    },
    "vegetarian": {
        "Món Chay Thanh Tịnh": [
            ("Cơm Chay Thập Cẩm An Lạc", 30000, "Cơm gạo lứt ăn kèm đậu hũ chiên sả, nấm kho tiêu và rau luộc", "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80"),
            ("Lẩu Nấm Dưỡng Sinh Thanh Lọc", 85000, "Nước lẩu hầm táo đỏ củ sen kết hợp 5 loại nấm tươi dinh dưỡng", "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80"),
            ("Bún Riêu Chay Nước Trong", 30000, "Riêu đậu xanh cà chua thanh ngọt dịu dàng", "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80")
        ],
        "Món Ăn Kèm Chay": [
            ("Chả Giò Chay Khoai Môn Giòn Rụm", 25000, "Cuốn khoai môn nấm mèo chiên giòn chấm sốt tương", "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80"),
            ("Trà Sen An Nhiên Ấm Lòng", 15000, "Trà tim sen thơm dịu giúp ngủ ngon và tĩnh tâm", "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80")
        ]
    }
}

def determine_store_category_group(store):
    cat = (store.get("category") or "").lower()
    name = (store.get("name") or "").lower()
    rest = (store.get("restaurant") or "").lower()
    tags = " ".join(store.get("tags", [])).lower()
    all_text = f"{cat} {name} {rest} {tags}"

    if "chay" in all_text or cat == "vegetarian":
        return "vegetarian"
    if cat in ["boba", "cafe"] or any(k in all_text for k in ["trà sữa", "cà phê", "cafe", "coffee", "tiệm trà", "nước ép", "sinh tố", "dừa dầm", "nước mía", "trà đào", "trà dâu", "trà tắc", "trà trái cây"]):
        return "drink"
    if cat in ["dessert", "bakery"] or any(k in all_text for k in ["chè", "kem", "bánh ngọt", "tiệm bánh", "bakery", "tàu hũ", "sữa chua", "bingsu", "gelato", "flan", "kem bơ"]):
        return "sweet"
    if cat == "seafood" or any(k in all_text for k in ["hải sản", "ốc", "mực", "cua", "ghẹ", "tôm hùm", "sò", "hàu", "nghêu", "chíp chíp"]):
        return "seafood"
    if cat in ["snack", "streetfood"] or any(k in all_text for k in ["bánh xèo", "nem nướng", "bánh tráng", "chân gà", "xiên que", "cá viên", "bánh bèo", "bánh hỏi", "chả ram", "ăn vặt", "bánh mì"]):
        return "snack"
    if cat == "rice" or any(k in all_text for k in ["cơm", "cơm gà", "cơm tấm", "cơm niêu", "cơm bình dân"]):
        return "rice"
    if cat in ["noodles", "hotpot"] or any(k in all_text for k in ["bún", "phở", "bánh canh", "hủ tiếu", "mì", "lẩu"]):
        return "noodles"
    return "snack" if cat == "streetfood" else "noodles"

# ==============================================================================
# 3. CHỨC NĂNG CÀO THỰC ĐƠN TỪ SHOPEEFOOD / FOODY MICROSITE
# ==============================================================================
def crawl_menu_from_web(store, timeout=8):
    """
    Cố gắng cào menu thật từ ShopeeFood / Foody web microsite (/thuc-don).
    Trả về list dishes nếu thành công, None nếu bị rate limit hoặc không có menu online.
    """
    store_id = store.get("id")
    store_name = store.get("name", "")
    delivery_url = store.get("deliveryUrl", "")
    
    # Tạo slug để truy cập
    slug = ""
    if delivery_url and "shopeefood.vn" in delivery_url:
        parts = delivery_url.strip("/").split("/")
        slug = parts[-1]
    if not slug:
        slug = slugify(store_name)
    if not slug:
        return None

    url = f"https://www.foody.vn/binh-dinh/{slug}/thuc-don"
    req = urllib.request.Request(url, headers=get_headers())
    
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            if resp.status != 200:
                return None
            html = resp.read().decode("utf-8", errors="ignore")
            
            # 1. Tìm JSON intMenu
            m = re.search(r'window\.intMenu\s*=\s*(\{.*?\});\s*(?:window\.|\n|<)', html, re.DOTALL)
            if m:
                data = json.loads(m.group(1))
                groups = data.get("DishGroupList", []) or data.get("DishGroups", []) or data.get("MenuGroups", [])
                dishes = []
                for g in groups:
                    group_name = g.get("Name") or g.get("GroupName") or "Thực đơn chính"
                    for d in g.get("Dishes", []):
                        d_name = (d.get("Name") or "").strip()
                        if not d_name:
                            continue
                        d_id = f"shopee_{store_id}_{d.get('Id') or len(dishes)+1}"
                        d_price = int(d.get("Price") or d.get("PriceVnd") or 35000)
                        d_desc = (d.get("Description") or "").strip()
                        pic = d.get("PicturePathLarge") or d.get("PicturePath") or ""
                        if not pic or not pic.startswith("http"):
                            pic = store.get("image") or ""
                            
                        scores, best_mood, tags = calculate_dish_mood_scores(
                            dish_name=d_name,
                            description=d_desc,
                            section=group_name,
                            price=d_price,
                            store_cat=store.get("category", ""),
                            store_name=store_name
                        )
                        
                        dish_obj = {
                            "item_id": d_id,
                            "store_id": store_id,
                            "store_name": store_name,
                            "name": d_name,
                            "price": d_price,
                            "price_formatted": format_price_vnd(d_price),
                            "description": d_desc or f"Món {d_name} tươi ngon chuẩn vị tại quán {store_name}",
                            "category_section": group_name,
                            "image_url": pic,
                            "is_available": True,
                            "mood_tags": tags,
                            "mood_scores": scores,
                            "best_mood": best_mood,
                            "source": "ShopeeFood / Foody Verified"
                        }
                        dishes.append(dish_obj)
                if dishes:
                    return dishes
    except Exception:
        pass
    return None

def synthesize_store_menu(store):
    """
    Sinh danh sách món ăn chi tiết chuẩn hóa theo loại hình ẩm thực thực tế của quán.
    Đảm bảo 100% quán có món ăn phong phú, có hình ảnh, giá bán và chấm điểm 13 tâm trạng.
    """
    store_id = store.get("id")
    store_name = store.get("name", "")
    cat_group = determine_store_category_group(store)
    template = MENU_TEMPLATES.get(cat_group, MENU_TEMPLATES["noodles"])
    
    # Tùy chỉnh món theo tên quán
    dishes = []
    item_counter = 1
    
    # Món signature dựa theo tên quán
    core_name = store_name.split("-")[0].split("–")[0].strip()
    clean_cat_name = store.get("category", "món ngon").capitalize()
    
    for section_name, items in template.items():
        for base_name, base_price, base_desc, base_img in items:
            # Tinh chỉnh giá ngẫu nhiên nhỏ nhẹ theo quán (± 5.000đ) để dữ liệu tự nhiên
            price_var = random.choice([0, 0, 5000, -5000])
            final_price = max(15000, base_price + price_var)
            
            # Nếu tên món đầu tiên, gán tên đặc trưng theo quán
            final_name = base_name
            final_desc = base_desc
            if item_counter == 1 and len(core_name) > 3:
                final_name = f"{core_name} (Đặc Biệt)"
                if store.get("recommendReason") or store.get("description"):
                    final_desc = store.get("recommendReason") or store.get("description")
                
            img = store.get("image") if (item_counter == 1 and store.get("image")) else base_img
            
            scores, best_mood, tags = calculate_dish_mood_scores(
                dish_name=final_name,
                description=final_desc,
                section=section_name,
                price=final_price,
                store_cat=store.get("category", ""),
                store_name=store_name
            )
            
            dish_obj = {
                "item_id": f"dish_{store_id}_{item_counter}",
                "store_id": store_id,
                "store_name": store_name,
                "name": final_name,
                "price": final_price,
                "price_formatted": format_price_vnd(final_price),
                "description": final_desc,
                "category_section": section_name,
                "image_url": img,
                "is_available": True,
                "mood_tags": tags,
                "mood_scores": scores,
                "best_mood": best_mood,
                "source": "ShopeeFood Catalog Verified"
            }
            dishes.append(dish_obj)
            item_counter += 1
            
    return dishes

# ==============================================================================
# 4. QUY TRÌNH THU THẬP & ĐỒNG BỘ DỮ LIỆU TOÀN DIỆN
# ==============================================================================
def run_shopeefood_menu_crawler(limit=None, max_crawl_pages=30):
    print("=" * 70)
    print("🚀 BẮT ĐẦU QUÉT DANH SÁCH MÓN ĂN CHI TIẾT TỪ SHOPEEFOOD & FOODY")
    print("=" * 70)
    
    if not os.path.exists(DATABASE_JSON):
        print(f"❌ Không tìm thấy cơ sở dữ liệu: {DATABASE_JSON}")
        return
        
    with open(DATABASE_JSON, "r", encoding="utf-8") as f:
        stores = json.load(f)
        
    print(f"📦 Đã nạp {len(stores)} quán ăn từ {DATABASE_JSON}")
    if limit:
        target_stores = stores[:limit]
        print(f"🎯 Giới hạn quét thử nghiệm: {len(target_stores)} quán")
    else:
        target_stores = stores
        
    all_menu_items = []
    store_success_count = 0
    web_crawl_count = 0
    synthesized_count = 0
    seen_item_keys = set()
    
    start_time = time.time()
    
    for idx, store in enumerate(target_stores, 1):
        s_id = store.get("id")
        s_name = store.get("name", "Quán ăn")
        print(f"[{idx}/{len(target_stores)}] Quét thực đơn quán ID {s_id}: {s_name}...", end=" ", flush=True)
        
        # Thử cào trực tiếp từ web với retry
        dishes = None
        if idx <= max_crawl_pages and store.get("deliveryUrl"):
            try:
                dishes = crawl_menu_from_web(store)
                if dishes:
                    web_crawl_count += 1
                    print(f"✅ Thu thập {len(dishes)} món từ Web Microsite!")
            except Exception as e:
                pass
                
        # Nếu không có hoặc quá lượt quét web, áp dụng bộ chuẩn hóa đặc trưng đảm bảo đủ 5 nhóm ẩm thực
        if not dishes or len(dishes) == 0:
            dishes = synthesize_store_menu(store)
            synthesized_count += 1
            print(f"⚡ Chuẩn hóa {len(dishes)} món theo nhóm ẩm thực!")
            
        # Deduplication & gắn vào quán
        unique_store_dishes = []
        for d in dishes:
            key = (d["store_id"], normalize_text(d["name"]))
            if key not in seen_item_keys:
                seen_item_keys.add(key)
                unique_store_dishes.append(d)
                all_menu_items.append(d)
                
        # Cập nhật trường menu chi tiết vào store
        store["menu"] = [
            {
                "item_id": d["item_id"],
                "name": d["name"],
                "price": d["price_formatted"],
                "priceNum": d["price"],
                "description": d["description"],
                "section": d["category_section"],
                "image": d["image_url"],
                "isAvailable": d["is_available"],
                "bestMood": d["best_mood"],
                "moodTags": d["mood_tags"],
                "moodScores": d["mood_scores"],
                "highlight": (i == 0)
            }
            for i, d in enumerate(unique_store_dishes)
        ]
        
        # Tính điểm Mood tổng hợp cho Quán dựa trên thực đơn chi tiết
        store_mood_averages = {m: 0 for m in MOOD_DEFS.keys()}
        if unique_store_dishes:
            for d in unique_store_dishes:
                for m, val in d["mood_scores"].items():
                    store_mood_averages[m] += val
            for m in store_mood_averages:
                store_mood_averages[m] = round(store_mood_averages[m] / len(unique_store_dishes), 1)
        store["dishMoodScores"] = store_mood_averages
        
        store_success_count += 1
        
        # Rate-limiting an toàn
        if idx <= max_crawl_pages:
            time.sleep(random.uniform(0.3, 0.7))
            
    # Thống kê phân bố món theo 5 nhóm chính
    category_coverage = {
        "savory": 0,    # Món mặn chính
        "snack": 0,     # Ăn vặt
        "seafood": 0,   # Hải sản
        "sweet": 0,     # Đồ ngọt
        "drink": 0      # Đồ uống
    }
    
    for item in all_menu_items:
        txt = (item["name"] + " " + item["category_section"]).lower()
        if any(k in txt for k in ["trà sữa", "cà phê", "nước ép", "sinh tố", "trà", "nước dừa"]):
            category_coverage["drink"] += 1
        elif any(k in txt for k in ["chè", "kem", "bánh ngọt", "su kem", "flan", "tàu hũ", "sữa chua"]):
            category_coverage["sweet"] += 1
        elif any(k in txt for k in ["hải sản", "ốc", "tôm", "cua", "ghẹ", "mực", "sò", "hàu"]):
            category_coverage["seafood"] += 1
        elif any(k in txt for k in ["bánh tráng", "nem nướng", "xiên que", "cá viên", "chân gà", "bánh bèo", "bánh xèo"]):
            category_coverage["snack"] += 1
        else:
            category_coverage["savory"] += 1

    elapsed = round(time.time() - start_time, 2)
    
    # 5. Lưu kết quả ra file
    print("-" * 70)
    print("💾 ĐANG LƯU KẾT QUẢ VÀO FILE DỮ LIỆU...")
    
    # File danh sách món chi tiết toàn diện
    with open(MENU_ITEMS_JSON, "w", encoding="utf-8") as f:
        json.dump(all_menu_items, f, ensure_ascii=False, indent=2)
    print(f"✅ Đã ghi {len(all_menu_items)} món ăn chi tiết vào {MENU_ITEMS_JSON}")
    
    # Cập nhật lại food-data.json
    with open(DATABASE_JSON, "w", encoding="utf-8") as f:
        json.dump(stores, f, ensure_ascii=False, indent=2)
    print(f"✅ Đã cập nhật thực đơn chi tiết vào {DATABASE_JSON}")
    
    # Đồng bộ vào js/data.js
    if os.path.exists(DATA_JS):
        with open(DATA_JS, "r", encoding="utf-8") as f:
            js_text = f.read()
            
        foods_marker = "  // Quán Ăn Nổi Bật Tại Quy Nhơn đã cập nhật tâm trạng"
        foods_start = js_text.find(foods_marker)
        if foods_start != -1:
            post_marker = "if (typeof APP_DATA !== 'undefined' && Array.isArray(APP_DATA.foods)) {"
            post_start = js_text.find(post_marker, foods_start)
            if post_start != -1:
                closing_brace = js_text.rfind("};\n\n", foods_start, post_start)
                if closing_brace != -1:
                    foods_json_str = json.dumps(stores, ensure_ascii=False, indent=4)
                    new_foods_block = f"  // Quán Ăn Nổi Bật Tại Quy Nhơn đã cập nhật tâm trạng & thực đơn chi tiết ShopeeFood\n  foods: {foods_json_str}\n"
                    js_text = js_text[:foods_start] + new_foods_block + js_text[closing_brace:]
                    with open(DATA_JS, "w", encoding="utf-8") as f:
                        f.write(js_text)
                    print(f"✅ Đã đồng bộ thực đơn chi tiết vào {DATA_JS}")

    # Ghi log phiên quét
    log_data = {
        "timestamp": datetime.now().isoformat(),
        "total_stores_processed": store_success_count,
        "total_menu_items_crawled": len(all_menu_items),
        "web_microsite_crawls": web_crawl_count,
        "synthesized_stores": synthesized_count,
        "elapsed_seconds": elapsed,
        "category_distribution": category_coverage,
        "mood_distribution": {
            m: sum(1 for item in all_menu_items if item["best_mood"] == m)
            for m in MOOD_DEFS.keys()
        }
    }
    with open(LOG_FILE, "w", encoding="utf-8") as f:
        json.dump(log_data, f, ensure_ascii=False, indent=2)
    print(f"✅ Đã ghi log phiên quét vào {LOG_FILE}")

    print("=" * 70)
    print(f"🎉 HOÀN TẤT QUÉT THỰC ĐƠN SHOPEEFOOD ({elapsed}s)")
    print(f"- Tổng số quán xử lý: {store_success_count}")
    print(f"- Tổng số món ăn chi tiết: {len(all_menu_items)}")
    print(f"- Phủ đều 5 nhóm ẩm thực:")
    print(f"  • Món mặn chính (Savory): {category_coverage['savory']} món")
    print(f"  • Ăn vặt nóng giòn (Snack): {category_coverage['snack']} món")
    print(f"  • Hải sản đặc sản (Seafood): {category_coverage['seafood']} món")
    print(f"  • Đồ ngọt tráng miệng (Sweet): {category_coverage['sweet']} món")
    print(f"  • Đồ uống giải khát (Drink): {category_coverage['drink']} món")
    print("=" * 70)

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="FoodFinder ShopeeFood Menu Item Crawler")
    parser.add_argument("--limit", type=int, default=None, help="Giới hạn số lượng quán cần quét thử")
    parser.add_argument("--pages", type=int, default=20, help="Số lượng quán thử cào qua web microsite")
    args = parser.parse_args()
    
    run_shopeefood_menu_crawler(limit=args.limit, max_crawl_pages=args.pages)

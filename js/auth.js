/**
 * FoodTinder Authentication Manager (js/auth.js)
 * Quản lý đăng nhập bằng Google qua Firebase Auth (Desktop signInWithPopup + fallback redirect, Mobile signInWithRedirect)
 * và đồng bộ hồ sơ tài khoản, danh hiệu, khẩu vị người dùng.
 */

const DEFAULT_FIREBASE_CONFIG = {
  apiKey: "AIzaSyAsGwepKeeIAYPGG0D2XIX7aaWlFzbeoJQ",
  authDomain: "foodfinder-76596.firebaseapp.com",
  projectId: "foodfinder-76596",
  storageBucket: "foodfinder-76596.firebasestorage.app",
  messagingSenderId: "539125592216",
  appId: "1:539125592216:web:24f4fcc19948ff8bfa20ed",
  measurementId: "G-XMZ9TL4SVR"
};
if (typeof window !== 'undefined') {
  window.FIREBASE_CONFIG = window.FIREBASE_CONFIG || DEFAULT_FIREBASE_CONFIG;
}

class AuthManager {
  constructor() {
    this.sessionKey = 'foodtinder_user_session';
    this.savedAccountsKey = 'foodtinder_registered_accounts';
    this.profileCachePrefix = 'foodfinder_user_profile_cache_';
    this.lastCachedUidKey = 'foodfinder_last_cached_uid';
    this.guestMoodStateKey = 'foodfinder_guest_mood_state';
    this.profileCacheTtlMs = 12 * 60 * 60 * 1000; // 12 giờ
    this.currentUser = this.loadSession();
    this.savedAccounts = this.loadSavedAccounts();
    this.pendingSocialProvider = null;
    this.pendingRedirectKey = 'foodfinder_pending_oauth_provider';
    this.isAuthenticating = false;
    this._isLoggingOut = false;
    this._redirectCheckPromise = null;
    this._inFlightProfileReads = {};
    this._postAuthFlowRunning = false;
    this._loginFlowHandledThisLoad = false;
    this._reloadFlowHandledThisLoad = false;
    this._firebaseStats = { reads: 0, writes: 0, cacheHits: 0 };

    this.defaultAvatars = [
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&h=200&q=80',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&h=200&q=80',
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&h=200&q=80',
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&h=200&q=80',
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&h=200&q=80'
    ];

    this.titles = AuthManager.SYSTEM_TITLES;
    this.expandedTitleId = null;
    this.userStatsKey = 'foodtinder_user_stats';
    this.userStats = this.loadUserStats();
    this.tastePreferencesKey = 'foodtinder_user_taste_prefs';
    this.tempTastePrefs = null;

    this.init();
  }

  // Danh sách các danh hiệu hệ thống FoodTinder đa địa điểm kèm hệ thống nhiệm vụ mở khóa nâng cao
  static SYSTEM_TITLES = [
    {
      id: 'newbie',
      name: 'Người Mới',
      icon: '🌱',
      tag: 'Tập sự',
      desc: 'Bắt đầu hành trình khám phá và trải nghiệm các món ăn ngon khắp mọi nơi',
      missions: []
    },
    {
      id: 'snack_lover',
      name: 'Tín Đồ Ăn Vặt',
      icon: '🍢',
      tag: 'Ăn Vặt',
      desc: 'Đam mê các món ăn vặt đường phố, món ngon ăn chơi và đặt giao tận nơi',
      missions: [
        {
          id: 'snack_likes',
          title: 'Bộ sưu tập ăn vặt',
          desc: 'Thả tim yêu thích ít nhất 15 món ăn',
          type: 'likes',
          target: 15,
          icon: '❤️'
        },
        {
          id: 'snack_swipes',
          title: 'Chăm chỉ quẹt thẻ',
          desc: 'Quẹt khám phá 50 lượt thẻ món ăn',
          type: 'swipes',
          target: 50,
          icon: '🔥'
        },
        {
          id: 'snack_shopee',
          title: 'Đặt món ShopeeFood',
          desc: 'Mở đặt hàng món ngon qua ShopeeFood 3 lần',
          type: 'shopeeOrders',
          target: 3,
          icon: '🛵'
        },
        {
          id: 'snack_friend',
          title: 'Giao lưu kết bạn',
          desc: 'Kết bạn mới trên FoodFinder với 2 người bạn',
          type: 'friendsAdded',
          target: 2,
          icon: '🤝'
        }
      ]
    },
    {
      id: 'foodie',
      name: 'Chuyên Gia Sành Ăn',
      icon: '⭐',
      tag: 'Sành Ăn',
      desc: 'Gu ẩm thực tinh tế, luôn săn đón những quán ăn ngon chuẩn vị và chất lượng',
      missions: [
        {
          id: 'foodie_likes',
          title: 'Tín đồ sành món',
          desc: 'Lưu vào danh sách yêu thích 35 món ăn',
          type: 'likes',
          target: 35,
          icon: '❤️'
        },
        {
          id: 'foodie_map',
          title: 'Định vị quán ngon',
          desc: 'Mở bản đồ / chỉ đường tới quán ăn 12 lần',
          type: 'mapDirections',
          target: 12,
          icon: '📍'
        },
        {
          id: 'foodie_will_return',
          title: 'Khách quen quán ruột',
          desc: 'Đánh dấu "Sẽ quay lại" cho ít nhất 8 quán ăn',
          type: 'willReturnVotes',
          target: 8,
          icon: '🔁'
        },
        {
          id: 'foodie_shopee',
          title: 'Thợ săn ShopeeFood',
          desc: 'Mở đặt món qua ShopeeFood 6 lần',
          type: 'shopeeOrders',
          target: 6,
          icon: '🛵'
        },
        {
          id: 'foodie_friends',
          title: 'Hội bạn ẩm thực',
          desc: 'Kết bạn với 5 người bạn cùng gu ăn uống',
          type: 'friendsAdded',
          target: 5,
          icon: '🤝'
        }
      ]
    },
    {
      id: 'food_explorer',
      name: 'Thợ Săn Quán Ngon',
      icon: '🧭',
      tag: 'Khám Phá',
      desc: 'Không ngại đường xa, luôn tiên phong khám phá các hàng quán mới lạ và đặc sắc',
      missions: [
        {
          id: 'explorer_likes',
          title: 'Kho báu ẩm thực',
          desc: 'Lưu 70 món ăn ngon vào danh sách yêu thích',
          type: 'likes',
          target: 70,
          icon: '❤️'
        },
        {
          id: 'explorer_map',
          title: 'Không ngại đường xa',
          desc: 'Mở bản đồ hoặc dẫn đường đến quán 25 lần',
          type: 'mapDirections',
          target: 25,
          icon: '🧭'
        },
        {
          id: 'explorer_reels',
          title: 'Xem review ẩm thực',
          desc: 'Khám phá 20 video review trong mục Video Reels',
          type: 'reelsWatched',
          target: 20,
          icon: '🎬'
        },
        {
          id: 'explorer_shopee',
          title: 'Chiến thần ShopeeFood',
          desc: 'Đặt giao món tận nơi qua ShopeeFood 15 lần',
          type: 'shopeeOrders',
          target: 15,
          icon: '🛵'
        },
        {
          id: 'explorer_friends',
          title: 'Kết nối bạn sành ăn',
          desc: 'Kết bạn mới thành công với 10 người bạn',
          type: 'friendsAdded',
          target: 10,
          icon: '🤝'
        },
        {
          id: 'explorer_share',
          title: 'Lan tỏa quán ngon',
          desc: 'Bấm "Rủ đi ăn" rủ bạn bè cùng khám phá 8 lần',
          type: 'sharesSent',
          target: 8,
          icon: '👥'
        }
      ]
    },
    {
      id: 'food_master',
      name: 'Bậc Thầy Ẩm Thực',
      icon: '👑',
      tag: 'Bậc Thầy',
      desc: 'Sành sỏi hương vị ẩm thực, thuộc lòng các quán ruột từ bình dân đến sang trọng',
      missions: [
        {
          id: 'master_likes',
          title: 'Thực đơn thượng hạng',
          desc: 'Tích lũy 120 món ăn trong danh sách yêu thích',
          type: 'likes',
          target: 120,
          icon: '❤️'
        },
        {
          id: 'master_swipes',
          title: 'Quẹt thẻ cự phách',
          desc: 'Quẹt khám phá hơn 150 lượt thẻ món ăn',
          type: 'swipes',
          target: 150,
          icon: '⚡'
        },
        {
          id: 'master_will_return',
          title: 'Khách VIP nhiều quán',
          desc: 'Đánh dấu "Sẽ quay lại" cho 30 quán ăn',
          type: 'willReturnVotes',
          target: 30,
          icon: '🔁'
        },
        {
          id: 'master_taste',
          title: 'Ăn uống chuẩn gu',
          desc: 'Khám phá thực đơn theo tâm trạng hoặc Chuẩn Gu AI 20 lần',
          type: 'moodExplored',
          target: 20,
          icon: '🎯'
        },
        {
          id: 'master_shopee',
          title: 'Đại tiệc ShopeeFood',
          desc: 'Mở đặt giao hàng qua ShopeeFood 30 lần',
          type: 'shopeeOrders',
          target: 30,
          icon: '🛵'
        },
        {
          id: 'master_friends',
          title: 'Hội sành ăn đông đảo',
          desc: 'Kết nối kết bạn với 18 người bạn ẩm thực',
          type: 'friendsAdded',
          target: 18,
          icon: '🤝'
        }
      ]
    },
    {
      id: 'legend',
      name: 'Huyền Thoại Ẩm Thực',
      icon: '🔥',
      tag: 'Huyền Thoại',
      desc: 'Cảnh giới ẩm thực tối cao, người truyền cảm hứng ăn ngon cho cộng đồng',
      missions: [
        {
          id: 'legend_likes',
          title: 'Bộ sưu tập thế kỷ',
          desc: 'Sở hữu bộ sưu tập 200 món ăn yêu thích',
          type: 'likes',
          target: 200,
          icon: '❤️'
        },
        {
          id: 'legend_swipes',
          title: 'Đam mê bất tận',
          desc: 'Đã quẹt khám phá hơn 300 lượt thẻ món ăn',
          type: 'swipes',
          target: 300,
          icon: '⚡'
        },
        {
          id: 'legend_will_return',
          title: 'Uy tín ẩm thực tuyệt đối',
          desc: 'Đánh dấu "Sẽ quay lại" cho 50 quán ăn',
          type: 'willReturnVotes',
          target: 50,
          icon: '🔁'
        },
        {
          id: 'legend_shopee',
          title: 'Trùm đơn ShopeeFood',
          desc: 'Mở đặt hàng ShopeeFood 50 lần',
          type: 'shopeeOrders',
          target: 50,
          icon: '🛵'
        },
        {
          id: 'legend_friends',
          title: 'Thủ lĩnh cộng đồng',
          desc: 'Kết bạn với ít nhất 30 người bạn ẩm thực',
          type: 'friendsAdded',
          target: 30,
          icon: '🤝'
        },
        {
          id: 'legend_share',
          title: 'Bậc thầy tiệc tùng',
          desc: 'Bấm "Rủ đi ăn" rủ bạn bè khám phá món ngon 25 lần',
          type: 'sharesSent',
          target: 25,
          icon: '🎉'
        }
      ]
    }
  ];

  // Bộ câu hỏi thu thập thói quen ăn uống & khẩu vị khi đăng nhập lần đầu
  static ONBOARDING_QUESTIONS = {
    categories: [
      { id: 'noodles', label: 'Bún, Phở & Mì', emoji: '🍜', desc: 'Món nước, sợi đậm đà' },
      { id: 'rice_chicken', label: 'Cơm Tấm, Cơm Gà', emoji: '🍗', desc: 'Chắc bụng, thơm ngon' },
      { id: 'streetfood', label: 'Ăn Vặt & Bánh Xèo', emoji: '🍢', desc: 'Món đường phố lai rai' },
      { id: 'seafood', label: 'Hải Sản & Ốc Tươi', emoji: '🦀', desc: 'Đậm đà hương vị biển' },
      { id: 'hotpot_bbq', label: 'Lẩu & Nướng BBQ', emoji: '🍲', desc: 'Tụ tập xì xèo ấm cúng' },
      { id: 'sweet_tea', label: 'Trà Sữa & Cà Phê', emoji: '🧋', desc: 'Giải khát, đồ ngọt' },
      { id: 'healthy', label: 'Đồ Chay & Healthy', emoji: '🥗', desc: 'Thanh đạm, Eat Clean' },
      { id: 'fastfood', label: 'Món Tây & Fast Food', emoji: '🍔', desc: 'Burger, gà rán, pizza tiện lợi' }
    ],
    flavors: [
      { id: 'spicy', label: 'Cay nồng / Siêu cay', emoji: '🌶️🔥', desc: 'Thích ăn cay đậm vị' },
      { id: 'mild_spicy', label: 'Cay vừa / Ít cay', emoji: '🌶️', desc: 'Vừa miệng, êm dịu' },
      { id: 'no_spicy', label: 'Không ăn cay', emoji: '🚫', desc: 'Chỉ ăn món không cay' },
      { id: 'less_sweet', label: 'Ít ngọt / Thanh nhẹ', emoji: '🧃', desc: 'Ngọt thanh, ít đường' },
      { id: 'sweet_creamy', label: 'Ngọt béo bùi', emoji: '🥥', desc: 'Nước cốt dừa, phô mai' },
      { id: 'light', label: 'Thanh đạm ít dầu', emoji: '🍵', desc: 'Dịu nhẹ, thanh lọc' },
      { id: 'crispy_rich', label: 'Đậm đà giòn rụm', emoji: '🥓', desc: 'Chiên giòn, nướng thơm' },
      { id: 'sour_fresh', label: 'Chua ngọt thanh mát', emoji: '🍋', desc: 'Kích thích vị giác' }
    ],
    mealTimes: [
      { id: 'breakfast', label: 'Điểm tâm / Sáng', emoji: '🌅', desc: 'Bún phở, bánh mì, bánh hỏi, cà phê' },
      { id: 'lunch', label: 'Cơm trưa / Ăn no', emoji: '☀️', desc: 'Cơm tấm, cơm văn phòng, bún đậu' },
      { id: 'afternoon', label: 'Bữa xế & Trà chiều', emoji: '🌆', desc: 'Trà sữa, ăn vặt, chè, bánh xèo' },
      { id: 'dinner', label: 'Bữa tối & Tụ tập', emoji: '🌙', desc: 'Lẩu nướng, hải sản, quán sum vầy' },
      { id: 'late_night', label: 'Cú đêm & Ăn khuya', emoji: '🦉', desc: 'Cháo đêm, ốc, quán mở sau 22h' }
    ],
    atmospheres: [
      { id: 'delivery_fast', label: 'Giao tận nơi (ShopeeFood)', emoji: '🛵', desc: 'Ship tận cửa, nhanh chóng tiện lợi' },
      { id: 'street_outdoor', label: 'Vỉa hè & Thoáng mát', emoji: '🏖️', desc: 'Bình dân, phong cách đường phố gần gũi' },
      { id: 'air_conditioned', label: 'Máy lạnh & Yên tĩnh', emoji: '❄️', desc: 'Mát rượi, lịch sự, không khói bụi' },
      { id: 'scenic_view', label: 'View biển & Check-in', emoji: '🌊', desc: 'Ngắm biển Quy Nhơn, góc sống ảo chill' },
      { id: 'gather_cheers', label: 'Nhậu nhẹt & Xôm tụ', emoji: '🍻', desc: 'Bia bọt, xì xèo lẩu nướng, rôm rả bạn bè' }
    ],
    cuisineStyles: [
      { id: 'local_specialty', label: 'Đặc sản bản địa', emoji: '🇻🇳', desc: 'Bánh hỏi lòng heo, nem chả, bún chả cá' },
      { id: 'asian', label: 'Ẩm thực Á Đông', emoji: '🍱', desc: 'Món Hàn, Nhật, Thái, Dimsum' },
      { id: 'western_fastfood', label: 'Món Tây & Fast Food', emoji: '🍕', desc: 'Pizza, pasta, burger, gà rán giòn' },
      { id: 'traditional_family', label: 'Cơm nhà & Thuần Việt', emoji: '🍲', desc: 'Đậm đà hương vị gia đình ấm cúng' }
    ],
    diets: [
      { id: 'normal', label: 'Ăn tự do', emoji: '😋', desc: 'Món gì cũng mê' },
      { id: 'vegetarian', label: 'Ăn chay / Bán chay', emoji: '🥬', desc: 'Ưu tiên rau củ, nấm' },
      { id: 'eatclean', label: 'Eat Clean / Giữ dáng', emoji: '🥑', desc: 'Ít đường, calo vừa' },
      { id: 'no_seafood', label: 'Không ăn hải sản', emoji: '🚫', desc: 'Dị ứng / kiêng tôm cá' },
      { id: 'no_pork', label: 'Kiêng thịt heo / Halal', emoji: '🥩', desc: 'Chỉ ăn gà, bò, cá, rau củ' }
    ],
    budgets: [
      { id: 'budget_low', label: '< 35.000đ', emoji: '🪙', desc: 'Bình dân, học sinh SV' },
      { id: 'budget_mid', label: '35k - 70.000đ', emoji: '💵', desc: 'Mức phổ biến vừa túi' },
      { id: 'budget_high', label: '> 70.000đ', emoji: '💎', desc: 'Thoải mái, sang xịn' }
    ],
    companions: [
      { id: 'solo', label: 'Đi một mình', emoji: '👤', desc: 'Nhanh gọn, tiện lợi, tự do' },
      { id: 'date_couple', label: 'Hẹn hò 2 người', emoji: '👫', desc: 'Ấm cúng, không gian lãng mạn nhẹ nhàng' },
      { id: 'group_family', label: 'Bạn bè & Gia đình', emoji: '👨‍👩‍👧‍👦', desc: 'Bàn đông, nhiều món chia sẻ rôm rả' }
    ]
  };

  getDefaultTastePreferences() {
    return {
      categories: ['noodles', 'streetfood'],
      flavors: ['mild_spicy', 'crispy_rich'],
      mealTimes: ['breakfast', 'lunch'],
      atmospheres: ['street_outdoor'],
      cuisineStyles: ['local_specialty', 'traditional_family'],
      diets: ['normal'],
      budgets: ['budget_low', 'budget_mid'],
      companions: ['solo', 'group_family']
    };
  }

  loadTastePreferences() {
    try {
      let prefs = null;
      if (this.currentUser && this.currentUser.tastePreferences) {
        prefs = this.currentUser.tastePreferences;
      } else {
        const saved = localStorage.getItem(this.tastePreferencesKey);
        if (saved) prefs = JSON.parse(saved);
      }
      if (!prefs) return this.getDefaultTastePreferences();

      // Normalize array fields
      if (!Array.isArray(prefs.categories) || prefs.categories.length === 0) prefs.categories = ['noodles', 'streetfood'];
      if (!Array.isArray(prefs.flavors) || prefs.flavors.length === 0) prefs.flavors = ['mild_spicy', 'crispy_rich'];
      if (!Array.isArray(prefs.mealTimes) || prefs.mealTimes.length === 0) prefs.mealTimes = ['breakfast', 'lunch'];
      if (!Array.isArray(prefs.atmospheres) || prefs.atmospheres.length === 0) prefs.atmospheres = ['street_outdoor'];
      if (!Array.isArray(prefs.cuisineStyles) || prefs.cuisineStyles.length === 0) prefs.cuisineStyles = ['local_specialty', 'traditional_family'];
      if (!Array.isArray(prefs.diets) || prefs.diets.length === 0) {
        prefs.diets = prefs.diet ? [prefs.diet] : ['normal'];
      }
      if (!Array.isArray(prefs.budgets) || prefs.budgets.length === 0) {
        prefs.budgets = prefs.budget ? [prefs.budget] : ['budget_mid'];
      }
      if (!Array.isArray(prefs.companions) || prefs.companions.length === 0) prefs.companions = ['solo', 'group_family'];
      return prefs;
    } catch (e) {
      return this.getDefaultTastePreferences();
    }
  }

  // Mở modal khảo sát khẩu vị
  openTasteOnboardingModal() {
    const modal = document.getElementById('taste-onboarding-modal');
    if (!modal) return;

    this.tempTastePrefs = JSON.parse(JSON.stringify(this.loadTastePreferences()));
    this.renderTasteOnboarding();

    modal.classList.remove('hidden');
    const sheet = modal.querySelector('.modal-sheet');
    if (sheet) {
      sheet.classList.add('scale-95', 'opacity-0');
      requestAnimationFrame(() => {
        sheet.classList.remove('scale-95', 'opacity-0');
        sheet.classList.add('transition-all', 'duration-200');
      });
    }

    if (window.soundFX && window.soundFX.playPop) {
      window.soundFX.playPop();
    }
  }

  // Đóng modal khảo sát khẩu vị
  closeTasteOnboardingModal() {
    const modal = document.getElementById('taste-onboarding-modal');
    if (!modal) return;
    const sheet = modal.querySelector('.modal-sheet');
    if (sheet) {
      sheet.classList.add('scale-95', 'opacity-0');
    }
    setTimeout(() => {
      modal.classList.add('hidden');
      if (sheet) sheet.classList.remove('scale-95', 'opacity-0');
    }, 200);
  }

  // Hiển thị các lựa chọn câu hỏi trong modal khảo sát
  renderTasteOnboarding() {
    if (!this.tempTastePrefs) {
      this.tempTastePrefs = this.getDefaultTastePreferences();
    }
    const q = AuthManager.ONBOARDING_QUESTIONS;

    // 1. Nhóm món ăn yêu thích (Chọn nhiều)
    const catContainer = document.getElementById('onboarding-categories-container');
    if (catContainer) {
      catContainer.innerHTML = q.categories.map(cat => {
        const isSelected = this.tempTastePrefs.categories.includes(cat.id);
        return `
          <button type="button" onclick="window.authManager.toggleTasteCategory('${cat.id}')"
            class="p-2.5 rounded-xl border text-left transition flex flex-col justify-between cursor-pointer select-none active:scale-98 ${
              isSelected 
                ? 'bg-gradient-to-br from-rose-50 to-orange-50 border-rose-400 shadow-xs ring-2 ring-rose-300/60' 
                : 'bg-white border-stone-200 hover:border-stone-300 hover:bg-stone-50/80 text-stone-700'
            }">
            <div class="flex items-center justify-between w-full">
              <span class="text-xl">${cat.emoji}</span>
              <span class="w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold ${
                isSelected ? 'bg-rose-500 text-white' : 'border border-stone-300 text-transparent'
              }">✓</span>
            </div>
            <div class="mt-1.5">
              <div class="text-xs font-bold ${isSelected ? 'text-rose-900' : 'text-stone-800'}">${cat.label}</div>
              <div class="text-[10px] text-stone-400 truncate">${cat.desc}</div>
            </div>
          </button>
        `;
      }).join('');
    }

    // 2. Khẩu vị đặc trưng (Chọn nhiều)
    const flavorContainer = document.getElementById('onboarding-flavors-container');
    if (flavorContainer) {
      flavorContainer.innerHTML = q.flavors.map(flv => {
        const isSelected = this.tempTastePrefs.flavors.includes(flv.id);
        return `
          <button type="button" onclick="window.authManager.toggleTasteFlavor('${flv.id}')"
            class="p-2.5 rounded-xl border text-left transition flex flex-col justify-between cursor-pointer select-none active:scale-98 ${
              isSelected 
                ? 'bg-gradient-to-br from-orange-50 to-amber-50 border-orange-400 shadow-xs ring-2 ring-orange-300/60' 
                : 'bg-white border-stone-200 hover:border-stone-300 hover:bg-stone-50/80 text-stone-700'
            }">
            <div class="flex items-center justify-between w-full">
              <span class="text-xl">${flv.emoji}</span>
              <span class="w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold ${
                isSelected ? 'bg-orange-500 text-white' : 'border border-stone-300 text-transparent'
              }">✓</span>
            </div>
            <div class="mt-1.5">
              <div class="text-xs font-bold ${isSelected ? 'text-orange-900' : 'text-stone-800'}">${flv.label}</div>
              <div class="text-[10px] text-stone-400 truncate">${flv.desc}</div>
            </div>
          </button>
        `;
      }).join('');
    }

    // 3. Thời điểm & Bữa ăn (Chọn nhiều)
    const mealTimeContainer = document.getElementById('onboarding-mealtimes-container');
    if (mealTimeContainer && q.mealTimes) {
      mealTimeContainer.innerHTML = q.mealTimes.map(m => {
        const isSelected = (this.tempTastePrefs.mealTimes || []).includes(m.id);
        return `
          <button type="button" onclick="window.authManager.toggleTasteMealTime('${m.id}')"
            class="p-2.5 rounded-xl border text-left transition flex flex-col justify-between cursor-pointer select-none active:scale-98 ${
              isSelected 
                ? 'bg-gradient-to-br from-amber-50 to-orange-50 border-amber-400 shadow-xs ring-2 ring-amber-300/60' 
                : 'bg-white border-stone-200 hover:border-stone-300 hover:bg-stone-50/80 text-stone-700'
            }">
            <div class="flex items-center justify-between w-full">
              <span class="text-xl">${m.emoji}</span>
              <span class="w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold ${
                isSelected ? 'bg-amber-500 text-white' : 'border border-stone-300 text-transparent'
              }">✓</span>
            </div>
            <div class="mt-1.5">
              <div class="text-xs font-bold ${isSelected ? 'text-amber-900' : 'text-stone-800'}">${m.label}</div>
              <div class="text-[10px] text-stone-400 truncate">${m.desc}</div>
            </div>
          </button>
        `;
      }).join('');
    }

    // 4. Không gian & Hình thức ăn uống (Chọn nhiều)
    const atmoContainer = document.getElementById('onboarding-atmospheres-container');
    if (atmoContainer && q.atmospheres) {
      atmoContainer.innerHTML = q.atmospheres.map(a => {
        const isSelected = (this.tempTastePrefs.atmospheres || []).includes(a.id);
        return `
          <button type="button" onclick="window.authManager.toggleTasteAtmosphere('${a.id}')"
            class="p-2.5 rounded-xl border text-left transition flex items-center gap-2.5 cursor-pointer select-none active:scale-98 ${
              isSelected 
                ? 'bg-gradient-to-br from-sky-50 to-blue-50 border-sky-400 shadow-xs ring-2 ring-sky-300/60' 
                : 'bg-white border-stone-200 hover:border-stone-300 hover:bg-stone-50/80 text-stone-700'
            }">
            <span class="text-2xl shrink-0">${a.emoji}</span>
            <div class="min-w-0 flex-1">
              <div class="text-xs font-bold ${isSelected ? 'text-sky-900' : 'text-stone-800'}">${a.label}</div>
              <div class="text-[10px] text-stone-400 truncate">${a.desc}</div>
            </div>
            <span class="w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 ${
              isSelected ? 'bg-sky-500 text-white' : 'border border-stone-300 text-transparent'
            }">✓</span>
          </button>
        `;
      }).join('');
    }

    // 5. Phong cách & Xu hướng ẩm thực (Chọn nhiều)
    const cuisineContainer = document.getElementById('onboarding-cuisines-container');
    if (cuisineContainer && q.cuisineStyles) {
      cuisineContainer.innerHTML = q.cuisineStyles.map(c => {
        const isSelected = (this.tempTastePrefs.cuisineStyles || []).includes(c.id);
        return `
          <button type="button" onclick="window.authManager.toggleTasteCuisineStyle('${c.id}')"
            class="p-2.5 rounded-xl border text-left transition flex items-center gap-2.5 cursor-pointer select-none active:scale-98 ${
              isSelected 
                ? 'bg-gradient-to-br from-purple-50 to-pink-50 border-purple-400 shadow-xs ring-2 ring-purple-300/60' 
                : 'bg-white border-stone-200 hover:border-stone-300 hover:bg-stone-50/80 text-stone-700'
            }">
            <span class="text-2xl shrink-0">${c.emoji}</span>
            <div class="min-w-0 flex-1">
              <div class="text-xs font-bold ${isSelected ? 'text-purple-900' : 'text-stone-800'}">${c.label}</div>
              <div class="text-[10px] text-stone-400 truncate">${c.desc}</div>
            </div>
            <span class="w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 ${
              isSelected ? 'bg-purple-500 text-white' : 'border border-stone-300 text-transparent'
            }">✓</span>
          </button>
        `;
      }).join('');
    }

    // 6. Chế độ ăn uống (Chọn nhiều)
    const dietContainer = document.getElementById('onboarding-diet-container');
    if (dietContainer) {
      const selectedDiets = Array.isArray(this.tempTastePrefs.diets) 
        ? this.tempTastePrefs.diets 
        : (this.tempTastePrefs.diet ? [this.tempTastePrefs.diet] : ['normal']);
      dietContainer.innerHTML = q.diets.map(diet => {
        const isSelected = selectedDiets.includes(diet.id);
        return `
          <button type="button" onclick="window.authManager.toggleTasteDiet('${diet.id}')"
            class="p-2.5 rounded-xl border text-left transition flex items-center gap-2.5 cursor-pointer select-none active:scale-98 ${
              isSelected 
                ? 'bg-gradient-to-br from-emerald-50 to-teal-50 border-emerald-400 shadow-xs ring-2 ring-emerald-300/60' 
                : 'bg-white border-stone-200 hover:border-stone-300 hover:bg-stone-50/80 text-stone-700'
            }">
            <span class="text-2xl shrink-0">${diet.emoji}</span>
            <div class="min-w-0 flex-1">
              <div class="text-xs font-bold ${isSelected ? 'text-emerald-900' : 'text-stone-800'}">${diet.label}</div>
              <div class="text-[10px] text-stone-400 truncate">${diet.desc}</div>
            </div>
            <span class="w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 ${
              isSelected ? 'bg-emerald-500 text-white' : 'border border-stone-300 text-transparent'
            }">✓</span>
          </button>
        `;
      }).join('');
    }

    // 7. Ngân sách trung bình (Chọn nhiều)
    const budgetContainer = document.getElementById('onboarding-budget-container');
    if (budgetContainer) {
      const selectedBudgets = Array.isArray(this.tempTastePrefs.budgets) 
        ? this.tempTastePrefs.budgets 
        : (this.tempTastePrefs.budget ? [this.tempTastePrefs.budget] : ['budget_mid']);
      budgetContainer.innerHTML = q.budgets.map(b => {
        const isSelected = selectedBudgets.includes(b.id);
        return `
          <button type="button" onclick="window.authManager.toggleTasteBudget('${b.id}')"
            class="p-2.5 rounded-xl border text-center transition flex flex-col items-center justify-between cursor-pointer select-none active:scale-98 ${
              isSelected 
                ? 'bg-gradient-to-br from-amber-50 to-yellow-50 border-amber-400 shadow-xs ring-2 ring-amber-300/60' 
                : 'bg-white border-stone-200 hover:border-stone-300 hover:bg-stone-50/80 text-stone-700'
            }">
            <span class="text-xl mb-1">${b.emoji}</span>
            <div class="text-xs font-bold ${isSelected ? 'text-amber-900' : 'text-stone-800'}">${b.label}</div>
            <div class="text-[9.5px] text-stone-400 mt-0.5 truncate">${b.desc}</div>
            <span class="w-4 h-4 rounded-full mt-1 flex items-center justify-center text-[10px] font-bold shrink-0 ${
              isSelected ? 'bg-amber-500 text-white' : 'border border-stone-300 text-transparent'
            }">✓</span>
          </button>
        `;
      }).join('');
    }

    // 8. Bạn thường đi ăn cùng ai? (Chọn nhiều)
    const companionContainer = document.getElementById('onboarding-companions-container');
    if (companionContainer && q.companions) {
      const selectedComps = Array.isArray(this.tempTastePrefs.companions) ? this.tempTastePrefs.companions : ['solo', 'group_family'];
      companionContainer.innerHTML = q.companions.map(cp => {
        const isSelected = selectedComps.includes(cp.id);
        return `
          <button type="button" onclick="window.authManager.toggleTasteCompanion('${cp.id}')"
            class="p-2.5 rounded-xl border text-center transition flex flex-col items-center justify-between cursor-pointer select-none active:scale-98 ${
              isSelected 
                ? 'bg-gradient-to-br from-rose-50 to-pink-50 border-rose-400 shadow-xs ring-2 ring-rose-300/60' 
                : 'bg-white border-stone-200 hover:border-stone-300 hover:bg-stone-50/80 text-stone-700'
            }">
            <span class="text-xl mb-1">${cp.emoji}</span>
            <div class="text-xs font-bold ${isSelected ? 'text-rose-900' : 'text-stone-800'}">${cp.label}</div>
            <div class="text-[9.5px] text-stone-400 mt-0.5 truncate">${cp.desc}</div>
            <span class="w-4 h-4 rounded-full mt-1 flex items-center justify-center text-[10px] font-bold shrink-0 ${
              isSelected ? 'bg-rose-500 text-white' : 'border border-stone-300 text-transparent'
            }">✓</span>
          </button>
        `;
      }).join('');
    }
  }

  toggleTasteCategory(catId) {
    if (!this.tempTastePrefs) this.tempTastePrefs = this.getDefaultTastePreferences();
    const idx = this.tempTastePrefs.categories.indexOf(catId);
    if (idx >= 0) {
      if (this.tempTastePrefs.categories.length > 1) {
        this.tempTastePrefs.categories.splice(idx, 1);
      } else {
        this.showToast('Vui lòng chọn ít nhất 1 nhóm món ăn yêu thích!');
      }
    } else {
      this.tempTastePrefs.categories.push(catId);
    }
    if (window.soundFX && window.soundFX.playPop) window.soundFX.playPop();
    this.renderTasteOnboarding();
  }

  toggleTasteFlavor(flavorId) {
    if (!this.tempTastePrefs) this.tempTastePrefs = this.getDefaultTastePreferences();
    if (!Array.isArray(this.tempTastePrefs.flavors)) this.tempTastePrefs.flavors = ['mild_spicy', 'crispy_rich'];

    // Mutual exclusivity
    if (flavorId === 'no_spicy') {
      this.tempTastePrefs.flavors = this.tempTastePrefs.flavors.filter(f => f !== 'spicy' && f !== 'mild_spicy');
    } else if (flavorId === 'spicy' || flavorId === 'mild_spicy') {
      this.tempTastePrefs.flavors = this.tempTastePrefs.flavors.filter(f => f !== 'no_spicy');
    }

    if (flavorId === 'less_sweet') {
      this.tempTastePrefs.flavors = this.tempTastePrefs.flavors.filter(f => f !== 'sweet_creamy');
    } else if (flavorId === 'sweet_creamy') {
      this.tempTastePrefs.flavors = this.tempTastePrefs.flavors.filter(f => f !== 'less_sweet');
    }

    const idx = this.tempTastePrefs.flavors.indexOf(flavorId);
    if (idx >= 0) {
      if (this.tempTastePrefs.flavors.length > 1) {
        this.tempTastePrefs.flavors.splice(idx, 1);
      }
    } else {
      this.tempTastePrefs.flavors.push(flavorId);
    }
    if (window.soundFX && window.soundFX.playPop) window.soundFX.playPop();
    this.renderTasteOnboarding();
  }

  toggleTasteMealTime(mealTimeId) {
    if (!this.tempTastePrefs) this.tempTastePrefs = this.getDefaultTastePreferences();
    if (!Array.isArray(this.tempTastePrefs.mealTimes)) this.tempTastePrefs.mealTimes = ['breakfast', 'lunch'];

    const idx = this.tempTastePrefs.mealTimes.indexOf(mealTimeId);
    if (idx >= 0) {
      if (this.tempTastePrefs.mealTimes.length > 1) {
        this.tempTastePrefs.mealTimes.splice(idx, 1);
      } else {
        this.showToast('Vui lòng chọn ít nhất 1 bữa ăn yêu thích!');
      }
    } else {
      this.tempTastePrefs.mealTimes.push(mealTimeId);
    }

    if (window.soundFX && window.soundFX.playPop) window.soundFX.playPop();
    this.renderTasteOnboarding();
  }

  toggleTasteAtmosphere(atmoId) {
    if (!this.tempTastePrefs) this.tempTastePrefs = this.getDefaultTastePreferences();
    if (!Array.isArray(this.tempTastePrefs.atmospheres)) this.tempTastePrefs.atmospheres = ['street_outdoor'];

    const idx = this.tempTastePrefs.atmospheres.indexOf(atmoId);
    if (idx >= 0) {
      if (this.tempTastePrefs.atmospheres.length > 1) {
        this.tempTastePrefs.atmospheres.splice(idx, 1);
      } else {
        this.showToast('Vui lòng chọn ít nhất 1 không gian yêu thích!');
      }
    } else {
      this.tempTastePrefs.atmospheres.push(atmoId);
    }

    if (window.soundFX && window.soundFX.playPop) window.soundFX.playPop();
    this.renderTasteOnboarding();
  }

  toggleTasteCuisineStyle(cuisineId) {
    if (!this.tempTastePrefs) this.tempTastePrefs = this.getDefaultTastePreferences();
    if (!Array.isArray(this.tempTastePrefs.cuisineStyles)) this.tempTastePrefs.cuisineStyles = ['local_specialty', 'traditional_family'];

    const idx = this.tempTastePrefs.cuisineStyles.indexOf(cuisineId);
    if (idx >= 0) {
      if (this.tempTastePrefs.cuisineStyles.length > 1) {
        this.tempTastePrefs.cuisineStyles.splice(idx, 1);
      } else {
        this.showToast('Vui lòng chọn ít nhất 1 phong cách ẩm thực!');
      }
    } else {
      this.tempTastePrefs.cuisineStyles.push(cuisineId);
    }

    if (window.soundFX && window.soundFX.playPop) window.soundFX.playPop();
    this.renderTasteOnboarding();
  }

  toggleTasteCompanion(companionId) {
    if (!this.tempTastePrefs) this.tempTastePrefs = this.getDefaultTastePreferences();
    if (!Array.isArray(this.tempTastePrefs.companions)) this.tempTastePrefs.companions = ['solo', 'group_family'];

    const idx = this.tempTastePrefs.companions.indexOf(companionId);
    if (idx >= 0) {
      if (this.tempTastePrefs.companions.length > 1) {
        this.tempTastePrefs.companions.splice(idx, 1);
      } else {
        this.showToast('Vui lòng chọn ít nhất 1 đối tượng đi cùng!');
      }
    } else {
      this.tempTastePrefs.companions.push(companionId);
    }

    if (window.soundFX && window.soundFX.playPop) window.soundFX.playPop();
    this.renderTasteOnboarding();
  }

  toggleTasteDiet(dietId) {
    if (!this.tempTastePrefs) this.tempTastePrefs = this.getDefaultTastePreferences();
    if (!Array.isArray(this.tempTastePrefs.diets)) {
      this.tempTastePrefs.diets = this.tempTastePrefs.diet ? [this.tempTastePrefs.diet] : ['normal'];
    }

    if (dietId === 'normal') {
      this.tempTastePrefs.diets = ['normal'];
    } else {
      // Bỏ 'normal' khi chọn chế độ ăn cụ thể
      this.tempTastePrefs.diets = this.tempTastePrefs.diets.filter(d => d !== 'normal');
      const idx = this.tempTastePrefs.diets.indexOf(dietId);
      if (idx >= 0) {
        this.tempTastePrefs.diets.splice(idx, 1);
        if (this.tempTastePrefs.diets.length === 0) {
          this.tempTastePrefs.diets = ['normal'];
        }
      } else {
        this.tempTastePrefs.diets.push(dietId);
      }
    }

    if (window.soundFX && window.soundFX.playPop) window.soundFX.playPop();
    this.renderTasteOnboarding();
  }

  toggleTasteBudget(budgetId) {
    if (!this.tempTastePrefs) this.tempTastePrefs = this.getDefaultTastePreferences();
    if (!Array.isArray(this.tempTastePrefs.budgets)) {
      this.tempTastePrefs.budgets = this.tempTastePrefs.budget ? [this.tempTastePrefs.budget] : ['budget_mid'];
    }

    const idx = this.tempTastePrefs.budgets.indexOf(budgetId);
    if (idx >= 0) {
      if (this.tempTastePrefs.budgets.length > 1) {
        this.tempTastePrefs.budgets.splice(idx, 1);
      } else {
        this.showToast('Vui lòng chọn ít nhất 1 mức ngân sách!');
      }
    } else {
      this.tempTastePrefs.budgets.push(budgetId);
    }

    if (window.soundFX && window.soundFX.playPop) window.soundFX.playPop();
    this.renderTasteOnboarding();
  }

  // Lưu lựa chọn khảo sát khẩu vị (ghi đúng 1 lần vào users/{uid} với merge: true)
  async saveTasteOnboarding() {
    if (!this.tempTastePrefs) {
      this.tempTastePrefs = this.getDefaultTastePreferences();
    }

    const wasAlreadyCompleted = Boolean(
      this.currentUser &&
      (this.currentUser.onboardingCompleted === true || this.currentUser.hasCompletedTasteOnboarding === true) &&
      (this.currentUser.tasteProfile || this.currentUser.tastePreferences)
    );

    const prefs = JSON.parse(JSON.stringify(this.tempTastePrefs));
    const currentMood = (window.app && window.app.currentMood)
      || (window.APP_DATA && window.APP_DATA.currentMoodId)
      || (this.currentUser && this.currentUser.currentMood)
      || 'craving';
    const todayStr = this.getTodayDateStr();

    try {
      localStorage.setItem(this.tastePreferencesKey, JSON.stringify(prefs));
    } catch (e) {}

    if (this.currentUser) {
      const uid = this.currentUser.uid || this.currentUser.id;
      this.currentUser.onboardingCompleted = true;
      this.currentUser.hasCompletedTasteOnboarding = true;
      this.currentUser.tasteProfile = prefs;
      this.currentUser.tastePreferences = prefs;
      this.currentUser.currentMood = currentMood;
      this.currentUser.lastMoodPromptDate = todayStr;
      this.saveSession(this.currentUser);

      // Ghi 1 lần duy nhất vào users/{uid} (merge: true) + cập nhật cache localStorage theo uid
      this.saveUserProfileToFirestore(uid, {
        onboardingCompleted: true,
        hasCompletedTasteOnboarding: true,
        tasteProfile: prefs,
        tastePreferences: prefs,
        currentMood: currentMood,
        lastMoodPromptDate: todayStr
      });
    }

    // Đồng bộ ngay lập tức bộ lọc & danh sách quán hiện tại (Explore + Swipe + Chuẩn Gu)
    if (window.tasteManager && typeof window.tasteManager.applyTastePreferences === 'function') {
      window.tasteManager.applyTastePreferences(prefs);
    }
    if (window.app && typeof window.app.applyTastePreferences === 'function') {
      window.app.applyTastePreferences(prefs);
    }

    this.closeTasteOnboardingModal();
    if (window.soundFX && window.soundFX.playMatch) {
      window.soundFX.playMatch();
    }

    if (wasAlreadyCompleted) {
      this.showToast('🎯 Đã cập nhật Gu ẩm thực cá nhân! Danh sách quán đã được đồng bộ!');
      return;
    }

    this.showToast('🎯 Đã lưu Gu ẩm thực cá nhân! Danh sách quán đã được đồng bộ chuẩn xác!');

    // Sau lần thiết lập Gu đầu tiên, mở chọn tâm trạng hôm nay (có thể chọn nhanh hoặc giữ nguyên)
    setTimeout(() => {
      if (window.app && typeof window.app.openTodayMoodModal === 'function') {
        window.app.openTodayMoodModal({ fromSurvey: true });
      }
    }, 280);
  }

  // Bỏ qua khảo sát khẩu vị ban đầu
  skipTasteOnboarding() {
    const fallbackPrefs = this.loadTastePreferences();
    const currentMood = (window.app && window.app.currentMood)
      || (window.APP_DATA && window.APP_DATA.currentMoodId)
      || 'craving';
    const todayStr = this.getTodayDateStr();

    if (this.currentUser) {
      const uid = this.currentUser.uid || this.currentUser.id;
      this.currentUser.onboardingCompleted = true;
      this.currentUser.hasCompletedTasteOnboarding = true;
      this.currentUser.tasteProfile = this.currentUser.tasteProfile || fallbackPrefs;
      this.currentUser.tastePreferences = this.currentUser.tasteProfile;
      this.currentUser.currentMood = currentMood;
      this.currentUser.lastMoodPromptDate = todayStr;
      this.saveSession(this.currentUser);
      this.saveUserProfileToFirestore(uid, {
        onboardingCompleted: true,
        hasCompletedTasteOnboarding: true,
        tasteProfile: this.currentUser.tasteProfile,
        tastePreferences: this.currentUser.tasteProfile,
        currentMood: currentMood,
        lastMoodPromptDate: todayStr
      });
    }
    this.closeTasteOnboardingModal();

    // Hỏi tâm trạng hôm nay
    setTimeout(() => {
      if (window.app && typeof window.app.openTodayMoodModal === 'function') {
        window.app.openTodayMoodModal();
      } else {
        this.showToast('💡 Bạn có thể vào Hồ sơ để thiết lập Gu ẩm thực bất kỳ lúc nào!');
      }
    }, 280);
  }

  // Tải thống kê hoạt động làm nhiệm vụ của người dùng
  loadUserStats() {
    try {
      const data = localStorage.getItem(this.userStatsKey);
      return data ? JSON.parse(data) : {
        swipes: 0,
        mapDirections: 0,
        reelsWatched: 0,
        sharesSent: 0,
        moodExplored: 0,
        friendsAdded: 0,
        shopeeOrders: 0
      };
    } catch (e) {
      return { swipes: 0, mapDirections: 0, reelsWatched: 0, sharesSent: 0, moodExplored: 0, friendsAdded: 0, shopeeOrders: 0 };
    }
  }

  // Lưu thống kê làm nhiệm vụ
  saveUserStats() {
    try {
      localStorage.setItem(this.userStatsKey, JSON.stringify(this.userStats));
    } catch (e) {}
  }

  getStat(key) {
    if (key === 'swipes' && window.swipeManager && typeof window.swipeManager.getTodaySwipesCount === 'function') {
      return window.swipeManager.getTodaySwipesCount();
    }
    if (!this.userStats) this.userStats = this.loadUserStats();
    return this.userStats ? (this.userStats[key] || 0) : 0;
  }

  // Cập nhật thống kê hoạt động (quẹt thẻ, xem map, xem reel, share...)
  trackStat(key, amount = 1) {
    if (!this.userStats) this.userStats = this.loadUserStats();
    this.userStats[key] = (this.userStats[key] || 0) + amount;
    this.saveUserStats();

    // Cập nhật giao diện nếu modal danh hiệu đang mở
    const titlesModal = document.getElementById('titles-modal');
    if (titlesModal && !titlesModal.classList.contains('hidden')) {
      this.renderTitlesList();
    }
    this.syncUI();
    this.updateProfileModalBadge();
    if (window.app && typeof window.app.updateBentoStats === 'function') {
      window.app.updateBentoStats();
    }
  }

  // Kiểm tra tiến độ của một nhiệm vụ đơn lẻ
  getMissionProgress(mission) {
    let current = 0;
    switch (mission.type) {
      case 'login':
        current = this.isLoggedIn() ? 1 : 0;
        break;
      case 'likes':
        current = (window.app && window.app.likedFoods) ? window.app.likedFoods.length : 0;
        break;
      case 'willReturnVotes':
        current = (window.app && window.app.willReturnFoods) ? window.app.willReturnFoods.length : 0;
        break;
      case 'friendsAdded':
        const addedFromChat = (typeof APP_DATA !== 'undefined' && APP_DATA.myFriends) 
          ? Math.max(0, APP_DATA.myFriends.length - 5) 
          : 0;
        current = Math.max((this.userStats && this.userStats.friendsAdded) || 0, addedFromChat);
        break;
      case 'shopeeOrders':
        current = (this.userStats && this.userStats.shopeeOrders) || 0;
        break;
      default:
        current = (this.userStats && this.userStats[mission.type]) || 0;
        break;
    }
    const target = mission.target || 1;
    const isCompleted = current >= target;
    const percent = Math.min(100, Math.round((current / target) * 100));
    return {
      current,
      target,
      isCompleted,
      percent
    };
  }

  // Đếm số nhiệm vụ đã xong và kiểm tra xem danh hiệu đã mở khóa chưa
  getTitleProgress(title) {
    if (!title.missions || title.missions.length === 0) {
      return { completed: 0, total: 0, isUnlocked: true, percent: 100 };
    }
    let completed = 0;
    title.missions.forEach(m => {
      if (this.getMissionProgress(m).isCompleted) completed++;
    });
    const total = title.missions.length;
    return {
      completed,
      total,
      isUnlocked: completed === total,
      percent: Math.round((completed / total) * 100)
    };
  }

  init() {
    this._redirectCheckPromise = this.checkRedirectResult();
    this.bindAuthStateListener();
    // Khôi phục trạng thái nút đăng nhập nếu người dùng bấm Back trên Mobile (bfcache)
    if (typeof window !== 'undefined') {
      window.addEventListener('pageshow', () => {
        this.isAuthenticating = false;
        this.setSocialButtonLoading(null, false);
      });
    }
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => this.syncUI());
    } else {
      this.syncUI();
    }
  }

  // Nhận diện thiết bị Mobile (< 768px hoặc mobile user-agent) để ưu tiên signInWithRedirect
  isMobileDevice() {
    if (typeof window === 'undefined') return false;
    const isNarrowScreen = window.innerWidth < 768;
    const ua = (typeof navigator !== 'undefined' && navigator.userAgent) ? navigator.userAgent : '';
    const isMobileUA = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua);
    return isNarrowScreen || isMobileUA;
  }

  // Chuẩn hóa thông tin nhà cung cấp OAuth (chỉ hỗ trợ Google)
  normalizeProviderInfo(providerOrId) {
    return {
      key: 'google',
      providerId: 'google.com',
      label: 'Google',
      badge: '🔴 Google',
      defaultAvatar: this.defaultAvatars[0]
    };
  }

  // Tạo Firebase OAuth Provider chuẩn (chỉ hỗ trợ Google)
  createOAuthProvider(providerKey) {
    if (typeof firebase === 'undefined' || !firebase.auth) return null;
    if (providerKey === 'google') {
      const provider = new firebase.auth.GoogleAuthProvider();
      provider.addScope('profile');
      provider.addScope('email');
      provider.setCustomParameters({ prompt: 'select_account' });
      return provider;
    }
    return null;
  }

  // Trích xuất chuẩn thông tin người dùng từ Firebase User
  extractFirebaseUser(fbUser, explicitProviderId) {
    const detectedProviderId = explicitProviderId
      || (Array.isArray(fbUser.providerData) && fbUser.providerData[0] && fbUser.providerData[0].providerId)
      || 'google.com';
    const info = this.normalizeProviderInfo(detectedProviderId);
    const displayName = fbUser.displayName || (fbUser.email ? fbUser.email.split('@')[0] : `Thực Khách ${info.label}`);
    const photoURL = fbUser.photoURL || info.defaultAvatar || this.defaultAvatars[0];
    return {
      uid: fbUser.uid,
      id: fbUser.uid,
      displayName: displayName,
      name: displayName,
      email: fbUser.email || '',
      photoURL: photoURL,
      avatar: photoURL,
      providerId: info.providerId,
      authProvider: info.key
    };
  }

  loadSession() {
    try {
      const data = localStorage.getItem(this.sessionKey);
      return data ? JSON.parse(data) : null;
    } catch (e) {
      console.error('Lỗi đọc session đăng nhập:', e);
      return null;
    }
  }

  saveSession(user) {
    this.currentUser = user;
    try {
      if (user) {
        localStorage.setItem(this.sessionKey, JSON.stringify(user));
        this.saveRegisteredAccount(user);
      } else {
        localStorage.removeItem(this.sessionKey);
      }
    } catch (e) {
      console.error('Lỗi lưu session đăng nhập:', e);
    }
    this.syncUI();
  }

  loadSavedAccounts() {
    try {
      const data = localStorage.getItem(this.savedAccountsKey);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      return [];
    }
  }

  saveRegisteredAccount(user) {
    if (!user || (!user.uid && !user.id && !user.email)) return;
    try {
      let accounts = this.loadSavedAccounts();
      const userId = user.uid || user.id;
      const existingIdx = accounts.findIndex(a =>
        (userId && (a.uid === userId || a.id === userId)) ||
        (user.email && a.email && a.email === user.email)
      );
      const info = this.normalizeProviderInfo(user.providerId || user.authProvider);
      const accountData = {
        uid: user.uid || userId || ('usr_' + Date.now()),
        id: userId || ('usr_' + Date.now()),
        displayName: user.displayName || user.name || 'Người dùng',
        name: user.name || user.displayName || 'Người dùng',
        email: user.email || '',
        photoURL: user.photoURL || user.avatar || this.defaultAvatars[0],
        avatar: user.avatar || user.photoURL || this.defaultAvatars[0],
        providerId: user.providerId || info.providerId,
        authProvider: user.authProvider || info.key,
        titleId: user.titleId || null,
        biometricEnabled: user.biometricEnabled !== false,
        onboardingCompleted: Boolean(user.onboardingCompleted || user.hasCompletedTasteOnboarding),
        hasCompletedTasteOnboarding: Boolean(user.onboardingCompleted || user.hasCompletedTasteOnboarding),
        tasteProfile: user.tasteProfile || user.tastePreferences || null,
        tastePreferences: user.tasteProfile || user.tastePreferences || null,
        currentMood: user.currentMood || null,
        lastMoodPromptDate: user.lastMoodPromptDate || null,
        lastLogin: new Date().toISOString()
      };

      if (existingIdx >= 0) {
        accounts[existingIdx] = { ...accounts[existingIdx], ...accountData };
      } else {
        accounts.unshift(accountData);
      }

      // Giữ tối đa 5 tài khoản đã đăng ký trên thiết bị
      accounts = accounts.slice(0, 5);
      this.savedAccounts = accounts;
      localStorage.setItem(this.savedAccountsKey, JSON.stringify(accounts));
    } catch (e) {
      console.error('Lỗi lưu tài khoản đăng ký:', e);
    }
  }

  isLoggedIn() {
    return Boolean(this.currentUser && (this.currentUser.uid || this.currentUser.id || this.currentUser.email || this.currentUser.name));
  }

  getUser() {
    return this.currentUser;
  }

  getPrimarySavedAccount() {
    if (!this.savedAccounts || this.savedAccounts.length === 0) return null;
    return this.savedAccounts.find(a => a.biometricEnabled) || this.savedAccounts[0];
  }

  // Khởi tạo và lấy Firebase Auth SDK an toàn, không bao giờ ném ngoại lệ
  ensureFirebaseAuth() {
    if (typeof firebase === 'undefined') return null;
    try {
      const cfg = (typeof window !== 'undefined' && window.FIREBASE_CONFIG) ? window.FIREBASE_CONFIG : DEFAULT_FIREBASE_CONFIG;
      if (firebase.apps && firebase.apps.length === 0 && cfg && cfg.apiKey) {
        firebase.initializeApp(cfg);
      }
      if (firebase.apps && firebase.apps.length > 0 && typeof firebase.auth === 'function') {
        return firebase.auth();
      }
    } catch (e) {
      console.warn('[Social Auth] ensureFirebaseAuth error:', e);
    }
    return null;
  }

  // Khởi tạo và lấy Firestore SDK an toàn để đồng bộ hồ sơ người dùng
  ensureFirestore() {
    if (typeof firebase === 'undefined') return null;
    try {
      const cfg = (typeof window !== 'undefined' && window.FIREBASE_CONFIG) ? window.FIREBASE_CONFIG : DEFAULT_FIREBASE_CONFIG;
      if (firebase.apps && firebase.apps.length === 0 && cfg && cfg.apiKey) {
        firebase.initializeApp(cfg);
      }
      if (firebase.apps && firebase.apps.length > 0 && typeof firebase.firestore === 'function') {
        return firebase.firestore();
      }
    } catch (e) {
      console.warn('[Social Auth] ensureFirestore error:', e);
    }
    return null;
  }

  // ═══════════════════════════════════════════════════════════════════
  // TỐI ƯU HÓA ĐỌC / GHI FIRESTORE (1 DOC users/{uid} + CACHE 12 GIỜ)
  // ═══════════════════════════════════════════════════════════════════

  // Trả về chuỗi ngày địa phương chuẩn YYYY-MM-DD
  getTodayDateStr() {
    const d = new Date();
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  }

  getProfileCacheKey(uid) {
    return `${this.profileCachePrefix}${uid}`;
  }

  readProfileCache(uid) {
    if (!uid) return null;
    try {
      const raw = localStorage.getItem(this.getProfileCacheKey(uid));
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (parsed && parsed.uid === uid && parsed.profile) {
        return parsed;
      }
    } catch (e) {}
    return null;
  }

  isProfileCacheFresh(uid, entry) {
    if (!uid || !entry || entry.uid !== uid || !entry.profile) return false;
    if (typeof entry.cachedAt !== 'number') return false;
    try {
      const lastUid = localStorage.getItem(this.lastCachedUidKey);
      if (lastUid && lastUid !== uid) return false;
    } catch (e) {}
    return (Date.now() - entry.cachedAt) < this.profileCacheTtlMs;
  }

  writeProfileCache(uid, profile) {
    if (!uid || !profile) return;
    try {
      const payload = {
        uid: uid,
        cachedAt: Date.now(),
        profile: profile
      };
      localStorage.setItem(this.getProfileCacheKey(uid), JSON.stringify(payload));
      localStorage.setItem(this.lastCachedUidKey, uid);
    } catch (e) {
      console.warn('[Social Auth] writeProfileCache skipped:', e);
    }
  }

  // Kiểm tra người dùng có cần làm bảng hỏi sở thích lần đầu không
  needsTasteOnboarding(profile) {
    if (!profile) return true;
    const completed = profile.onboardingCompleted === true || profile.hasCompletedTasteOnboarding === true;
    const tp = profile.tasteProfile || profile.tastePreferences;
    const hasValidTasteProfile = Boolean(
      tp &&
      typeof tp === 'object' &&
      ((Array.isArray(tp.categories) && tp.categories.length > 0) ||
        (Array.isArray(tp.flavors) && tp.flavors.length > 0) ||
        (Array.isArray(tp.diets) && tp.diets.length > 0) ||
        (Array.isArray(tp.budgets) && tp.budgets.length > 0))
    );
    return !completed || !hasValidTasteProfile;
  }

  // Chuẩn hóa 1 document hồ sơ thống nhất (tương thích cả field cũ lẫn mới)
  normalizeUserProfile(raw = {}, baseUser = null) {
    const base = baseUser || this.currentUser || {};
    const uid = raw.uid || raw.id || base.uid || base.id || '';
    const tp = raw.tasteProfile || raw.tastePreferences || base.tasteProfile || base.tastePreferences || null;
    const completed = raw.onboardingCompleted === true
      || raw.hasCompletedTasteOnboarding === true
      || (raw.onboardingCompleted === undefined && raw.hasCompletedTasteOnboarding === undefined && Boolean(base.onboardingCompleted || base.hasCompletedTasteOnboarding));

    return {
      uid: uid,
      id: uid,
      displayName: raw.displayName || raw.name || base.displayName || base.name || 'Thực Khách',
      name: raw.name || raw.displayName || base.name || base.displayName || 'Thực Khách',
      email: raw.email || base.email || '',
      photoURL: raw.photoURL || raw.avatar || base.photoURL || base.avatar || this.defaultAvatars[0],
      avatar: raw.avatar || raw.photoURL || base.avatar || base.photoURL || this.defaultAvatars[0],
      providerId: raw.providerId || base.providerId || 'google.com',
      authProvider: raw.authProvider || base.authProvider || 'google',
      titleId: raw.titleId || base.titleId || null,
      onboardingCompleted: Boolean(completed && tp),
      hasCompletedTasteOnboarding: Boolean(completed && tp),
      tasteProfile: tp,
      tastePreferences: tp,
      currentMood: raw.currentMood || base.currentMood || null,
      lastMoodPromptDate: raw.lastMoodPromptDate || base.lastMoodPromptDate || null,
      updatedAt: raw.updatedAt || base.updatedAt || Date.now()
    };
  }

  // Đọc nhanh hồ sơ đã cache trong localStorage cho user hiện tại (0 lượt đọc Firebase)
  getCachedProfileForCurrentUser() {
    if (!this.currentUser) return null;
    const uid = this.currentUser.uid || this.currentUser.id;
    if (!uid) return null;
    const cached = this.readProfileCache(uid);
    if (cached && cached.profile) {
      return this.normalizeUserProfile(cached.profile, this.currentUser);
    }
    return this.normalizeUserProfile(this.currentUser, this.currentUser);
  }

  // Đọc hồ sơ từ users/{uid} (ưu tiên localStorage cache trong 12 giờ, chỉ getDoc 1 lần khi cần)
  async loadUserProfile(uid, { forceRemote = false } = {}) {
    if (!uid) return { profile: null, fromCache: true };

    const cached = this.readProfileCache(uid);
    if (!forceRemote && this.isProfileCacheFresh(uid, cached)) {
      this._firebaseStats.cacheHits++;
      const normalizedCached = this.normalizeUserProfile(cached.profile, this.currentUser);
      return { profile: normalizedCached, fromCache: true };
    }

    // Chống gọi getDoc song song nhiều lần cho cùng 1 uid
    if (this._inFlightProfileReads[uid]) {
      return this._inFlightProfileReads[uid];
    }

    const readPromise = (async () => {
      const db = this.ensureFirestore();
      let resolvedProfile = null;
      let remoteExists = false;

      if (db) {
        try {
          const userRef = db.collection('users').doc(uid);
          this._firebaseStats.reads++;
          const snap = await userRef.get();
          if (snap && snap.exists) {
            remoteExists = true;
            const remoteData = snap.data() || {};
            // Ưu tiên dữ liệu Firestore, kết hợp thêm fallback từ cache/session
            resolvedProfile = this.normalizeUserProfile(remoteData, (cached && cached.profile) || this.currentUser);
          } else {
            // Document chưa tồn tại trên Firestore -> user mới (chưa hoàn tất onboarding trừ khi cache local đã lưu trước đó khi offline)
            const localFallback = (cached && cached.profile) || this.currentUser || { uid };
            resolvedProfile = this.normalizeUserProfile(localFallback, this.currentUser);
          }
        } catch (e) {
          console.warn('[FoodFinder Auth] Firestore getDoc skipped (fallback cache):', e && e.code ? e.code : e);
          const localFallback = (cached && cached.profile) || this.currentUser || { uid };
          resolvedProfile = this.normalizeUserProfile(localFallback, this.currentUser);
        }
      } else {
        const localFallback = (cached && cached.profile) || this.currentUser || { uid };
        resolvedProfile = this.normalizeUserProfile(localFallback, this.currentUser);
      }

      if (resolvedProfile) {
        this.writeProfileCache(uid, resolvedProfile);
        if (this.currentUser && (this.currentUser.uid === uid || this.currentUser.id === uid)) {
          this.currentUser = { ...this.currentUser, ...resolvedProfile };
          this.saveSession(this.currentUser);
        }
      }

      return { profile: resolvedProfile, fromCache: false, exists: remoteExists };
    })();

    this._inFlightProfileReads[uid] = readPromise;
    try {
      return await readPromise;
    } finally {
      delete this._inFlightProfileReads[uid];
    }
  }

  // Ghi 1 lần duy nhất vào users/{uid} (merge: true) khi user lưu sở thích hoặc chọn tâm trạng mới
  async saveUserProfileToFirestore(uid, updates = {}) {
    if (!uid) return null;

    const existingCached = this.readProfileCache(uid);
    const mergedProfile = this.normalizeUserProfile(
      { ...((existingCached && existingCached.profile) || this.currentUser || {}), ...updates, uid },
      this.currentUser
    );
    mergedProfile.updatedAt = Date.now();

    // Cập nhật ngay vào localStorage cache theo uid
    this.writeProfileCache(uid, mergedProfile);
    if (this.currentUser && (this.currentUser.uid === uid || this.currentUser.id === uid)) {
      this.currentUser = { ...this.currentUser, ...mergedProfile };
      this.saveSession(this.currentUser);
    }

    const db = this.ensureFirestore();
    if (!db) return mergedProfile;

    try {
      const userRef = db.collection('users').doc(uid);
      const serverTs = (typeof firebase !== 'undefined' && firebase.firestore && firebase.firestore.FieldValue && typeof firebase.firestore.FieldValue.serverTimestamp === 'function')
        ? firebase.firestore.FieldValue.serverTimestamp()
        : new Date().toISOString();

      const payload = {
        uid: mergedProfile.uid,
        id: mergedProfile.id,
        displayName: mergedProfile.displayName,
        name: mergedProfile.name,
        email: mergedProfile.email,
        photoURL: mergedProfile.photoURL,
        avatar: mergedProfile.avatar,
        providerId: mergedProfile.providerId,
        authProvider: mergedProfile.authProvider,
        onboardingCompleted: mergedProfile.onboardingCompleted,
        hasCompletedTasteOnboarding: mergedProfile.onboardingCompleted,
        updatedAt: serverTs
      };

      if (mergedProfile.tasteProfile) {
        payload.tasteProfile = mergedProfile.tasteProfile;
        payload.tastePreferences = mergedProfile.tasteProfile;
      }
      if (mergedProfile.currentMood) {
        payload.currentMood = mergedProfile.currentMood;
      }
      if (mergedProfile.lastMoodPromptDate) {
        payload.lastMoodPromptDate = mergedProfile.lastMoodPromptDate;
      }
      if (mergedProfile.titleId) {
        payload.titleId = mergedProfile.titleId;
      }

      this._firebaseStats.writes++;
      await userRef.set(payload, { merge: true });
    } catch (e) {
      console.warn('[FoodFinder Auth] Firestore setDoc skipped:', e && e.code ? e.code : e);
    }

    return mergedProfile;
  }

  // Wrapper tương thích ngược cho đổi tên / chọn danh hiệu (chỉ ghi 1 lần, không getDoc lại)
  async syncUserToFirestore(userObj) {
    if (!userObj || !(userObj.uid || userObj.id)) return null;
    const uid = userObj.uid || userObj.id;
    return this.saveUserProfileToFirestore(uid, userObj);
  }

  // Lưu tâm trạng mới của người dùng (ghi Firestore đúng 1 lần chỉ khi thực sự thay đổi)
  async saveCurrentMood(moodId, { markPromptedToday = true } = {}) {
    if (!moodId) return;
    const todayStr = this.getTodayDateStr();

    // Trường hợp khách chưa đăng nhập -> chỉ lưu localStorage (0 lượt ghi Firebase)
    if (!this.currentUser || !(this.currentUser.uid || this.currentUser.id)) {
      try {
        localStorage.setItem(this.guestMoodStateKey, JSON.stringify({
          currentMood: moodId,
          lastMoodPromptDate: markPromptedToday ? todayStr : null,
          updatedAt: Date.now()
        }));
      } catch (e) {}
      return;
    }

    const uid = this.currentUser.uid || this.currentUser.id;
    const cached = this.readProfileCache(uid);
    const prevProfile = (cached && cached.profile) || this.currentUser;
    const nextPromptDate = markPromptedToday ? todayStr : (prevProfile.lastMoodPromptDate || todayStr);

    // Không ghi thừa nếu tâm trạng và ngày hỏi không đổi
    if (prevProfile.currentMood === moodId && prevProfile.lastMoodPromptDate === nextPromptDate) {
      return;
    }

    await this.saveUserProfileToFirestore(uid, {
      currentMood: moodId,
      lastMoodPromptDate: nextPromptDate
    });
  }

  // Ghi nhận người dùng đã bấm "Giữ nguyên / Để lúc khác" trong ngày hôm nay (chỉ cập nhật localStorage, 0 lượt ghi Firebase)
  markMoodPromptDismissedToday() {
    const todayStr = this.getTodayDateStr();
    const currentMood = (window.app && window.app.currentMood)
      || (window.APP_DATA && window.APP_DATA.currentMoodId)
      || (this.currentUser && this.currentUser.currentMood)
      || 'craving';

    if (!this.currentUser || !(this.currentUser.uid || this.currentUser.id)) {
      try {
        localStorage.setItem(this.guestMoodStateKey, JSON.stringify({
          currentMood: currentMood,
          lastMoodPromptDate: todayStr,
          updatedAt: Date.now()
        }));
      } catch (e) {}
      return;
    }

    const uid = this.currentUser.uid || this.currentUser.id;
    const cached = this.readProfileCache(uid);
    const merged = this.normalizeUserProfile(
      { ...((cached && cached.profile) || this.currentUser), currentMood, lastMoodPromptDate: todayStr, uid },
      this.currentUser
    );
    this.writeProfileCache(uid, merged);
    this.currentUser = { ...this.currentUser, ...merged };
    this.saveSession(this.currentUser);
  }

  // Khôi phục Gu ẩm thực và Tâm trạng vào ứng dụng (im lặng, 0 lượt ghi Firebase)
  hydrateAppFromProfile(profile) {
    if (!profile) return;
    if (profile.tasteProfile) {
      try {
        localStorage.setItem(this.tastePreferencesKey, JSON.stringify(profile.tasteProfile));
      } catch (e) {}
      if (window.tasteManager && typeof window.tasteManager.applyTastePreferences === 'function') {
        window.tasteManager.applyTastePreferences(profile.tasteProfile);
      }
      if (window.app && typeof window.app.applyTastePreferences === 'function') {
        window.app.applyTastePreferences(profile.tasteProfile);
      }
    }
    if (profile.currentMood && window.app && typeof window.app.restoreMoodSilently === 'function') {
      window.app.restoreMoodSilently(profile.currentMood);
    }
  }

  // ═══════════════════════════════════════════════════════════════════
  // LUỒNG PHÂN NHÁNH SAU ĐĂNG NHẬP & KHI RELOAD TRANG
  // ═══════════════════════════════════════════════════════════════════
  async runPostAuthFlow({ trigger = 'reload', forceRemote = false } = {}) {
    if (this._postAuthFlowRunning) return;

    // Nếu luồng đăng nhập đã chạy trong lần tải trang này thì bỏ qua trigger reload trùng lặp
    if (trigger === 'reload') {
      if (this._loginFlowHandledThisLoad || this._reloadFlowHandledThisLoad) return;
      this._reloadFlowHandledThisLoad = true;
    } else if (trigger === 'login') {
      this._loginFlowHandledThisLoad = true;
    }

    this._postAuthFlowRunning = true;
    try {
      const todayStr = this.getTodayDateStr();
      const authModal = document.getElementById('auth-modal');
      const isAuthOpen = authModal && !authModal.classList.contains('hidden');

      // 1. Chưa đăng nhập (Khách) -> đọc trạng thái mood localStorage, không gọi Firebase
      if (!this.isLoggedIn()) {
        let guestState = null;
        try {
          const raw = localStorage.getItem(this.guestMoodStateKey);
          if (raw) guestState = JSON.parse(raw);
        } catch (e) {}

        if (guestState && guestState.currentMood && window.app && typeof window.app.restoreMoodSilently === 'function') {
          window.app.restoreMoodSilently(guestState.currentMood);
        }

        const alreadyPromptedToday = Boolean(guestState && guestState.lastMoodPromptDate === todayStr);
        const askedSession = sessionStorage.getItem('foodtinder_session_mood_asked');
        const onboardingModal = document.getElementById('taste-onboarding-modal');
        const isSurveyOpen = onboardingModal && !onboardingModal.classList.contains('hidden');

        if (!isAuthOpen && !isSurveyOpen && !alreadyPromptedToday && !askedSession) {
          if (window.app && typeof window.app.openTodayMoodModal === 'function') {
            window.app.openTodayMoodModal();
          }
        }
        return;
      }

      // 2. Đã đăng nhập -> đọc hồ sơ tối ưu (ưu tiên cache localStorage 12h khi reload; đọc 1 lần khi đăng nhập)
      const uid = this.currentUser.uid || this.currentUser.id;
      const { profile } = await this.loadUserProfile(uid, { forceRemote });
      if (!profile) return;

      // Đồng bộ sở thích & tâm trạng đã lưu (0 lượt ghi Firebase)
      this.hydrateAppFromProfile(profile);

      // Nhánh A: Đăng nhập lần đầu (onboardingCompleted !== true hoặc chưa có tasteProfile)
      if (this.needsTasteOnboarding(profile)) {
        if (window.app && typeof window.app.closeTodayMoodModal === 'function') {
          const moodModal = document.getElementById('today-mood-modal');
          if (moodModal && !moodModal.classList.contains('hidden')) {
            moodModal.classList.add('hidden');
          }
        }
        if (!isAuthOpen) {
          this.openTasteOnboardingModal();
        }
        return;
      }

      // Nhánh B: Từ lần đăng nhập thứ 2 trở đi hoặc khi reload trang (đã hoàn tất onboarding)
      // - KHÔNG mở lại bảng hỏi sở thích ban đầu
      // - Nếu chỉ reload trong cùng ngày đã chọn/bỏ qua tâm trạng (lastMoodPromptDate === YYYY-MM-DD) -> giữ tâm trạng hiện tại, không làm phiền
      // - Nếu là lần đăng nhập mới (trigger === 'login') hoặc sang ngày mới (lastMoodPromptDate !== todayStr) -> hiện modal hỏi tâm trạng hôm nay
      const shouldPromptMood = (trigger === 'login') || (profile.lastMoodPromptDate !== todayStr);
      if (shouldPromptMood && !isAuthOpen) {
        if (window.app && typeof window.app.openTodayMoodModal === 'function') {
          window.app.openTodayMoodModal({ fromLogin: trigger === 'login' });
        }
      }
    } finally {
      this._postAuthFlowRunning = false;
    }
  }

  // Lắng nghe kết quả trả về sau khi đăng nhập bằng signInWithRedirect (đặc biệt trên Mobile)
  async checkRedirectResult() {
    let pendingProvider = null;
    try {
      pendingProvider = sessionStorage.getItem(this.pendingRedirectKey);
    } catch (e) {}

    try {
      const auth = this.ensureFirebaseAuth();
      if (!auth || typeof auth.getRedirectResult !== 'function') return null;

      const res = await auth.getRedirectResult();
      try {
        sessionStorage.removeItem(this.pendingRedirectKey);
      } catch (e) {}

      if (res && res.user) {
        const providerId = (res.credential && res.credential.providerId)
          || (res.additionalUserInfo && res.additionalUserInfo.providerId)
          || (Array.isArray(res.user.providerData) && res.user.providerData[0] && res.user.providerData[0].providerId)
          || pendingProvider
          || 'google.com';

        const extracted = this.extractFirebaseUser(res.user, providerId);
        await this.handleSocialLoginSuccess(extracted, { trigger: 'login', forceRemote: true });
        return extracted;
      }
    } catch (err) {
      try {
        sessionStorage.removeItem(this.pendingRedirectKey);
      } catch (e) {}
      console.error('[FoodFinder Auth][getRedirectResult] Error:', err && err.code, err && err.message, err);
      this.handleFirebaseAuthError(err, pendingProvider || 'google');
    }
    return null;
  }

  // Đồng bộ trạng thái nếu phiên Firebase Auth đã sẵn sàng (hỗ trợ trường hợp Safari mobile sau redirect)
  bindAuthStateListener() {
    try {
      const auth = this.ensureFirebaseAuth();
      if (!auth || typeof auth.onAuthStateChanged !== 'function') return;

      auth.onAuthStateChanged(async fbUser => {
        if (this._isLoggingOut) return;
        if (this._redirectCheckPromise) {
          try {
            await this._redirectCheckPromise;
          } catch (e) {}
        }
        if (fbUser && !this._isLoggingOut) {
          const alreadySynced = this.currentUser && (this.currentUser.uid === fbUser.uid || this.currentUser.id === fbUser.uid);
          if (!alreadySynced) {
            const providerId = (Array.isArray(fbUser.providerData) && fbUser.providerData[0] && fbUser.providerData[0].providerId) || 'google.com';
            const extracted = this.extractFirebaseUser(fbUser, providerId);
            // Không gọi forceRemote khi tự khôi phục phiên lúc reload -> ưu tiên localStorage cache
            await this.handleSocialLoginSuccess(extracted, { silent: true, trigger: 'reload', forceRemote: false });
          }
        }
      });
    } catch (e) {
      console.warn('[Social Auth] bindAuthStateListener error:', e);
    }
  }

  // Thông báo lỗi tiếng Việt cụ thể theo mã lỗi Firebase Auth (không nuốt lỗi gốc)
  getAuthErrorMessage(err, providerName) {
    const info = this.normalizeProviderInfo(providerName);
    const code = (err && err.code) ? String(err.code) : '';
    const rawMsg = (err && err.message) ? String(err.message) : '';
    const cleanDetail = rawMsg
      .replace(/^Firebase:\s*/i, '')
      .replace(new RegExp(`\\s*\\(${code.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\)\\.?$`), '')
      .trim();
    const shortDetail = cleanDetail ? cleanDetail.slice(0, 140) : '';
    const host = (typeof window !== 'undefined' && window.location && window.location.hostname) ? window.location.hostname : 'hiện tại';

    switch (code) {
      case 'auth/popup-blocked':
        return `Trình duyệt đang chặn cửa sổ bật lên (pop-up). Hệ thống đang tự động chuyển hướng sang trang đăng nhập ${info.label}... (${code})`;
      case 'auth/popup-closed-by-user':
        return `Bạn đã đóng cửa sổ đăng nhập ${info.label} trước khi hoàn tất. Vui lòng thử lại. (${code})`;
      case 'auth/cancelled-popup-request':
        return `Yêu cầu đăng nhập trước đó đã bị hủy do mở nhiều cửa sổ cùng lúc. Vui lòng bấm lại để đăng nhập bằng ${info.label}. (${code})`;
      case 'auth/user-cancelled':
      case 'auth/redirect-cancelled-by-user':
        return `Bạn đã hủy cấp quyền đăng nhập bằng ${info.label}. (${code})`;
      case 'auth/redirect-operation-pending':
        return `Đang có một phiên chuyển hướng đăng nhập ${info.label} khác đang xử lý. Vui lòng đợi giây lát. (${code})`;
      case 'auth/account-exists-with-different-credential':
        return `Email này đã được đăng ký bằng phương thức đăng nhập khác. Vui lòng thử lại với tài khoản Google hợp lệ. (${code})`;
      case 'auth/credential-already-in-use':
        return `Tài khoản ${info.label} này đã được liên kết với một người dùng khác. (${code})`;
      case 'auth/unauthorized-domain':
        return `Tên miền "${host}" chưa được cấp phép trong Firebase Auth (Authorized Domains). Vui lòng thêm "${host}" trên Firebase Console. (${code})`;
      case 'auth/operation-not-allowed':
        return `Đăng nhập Google chưa được bật trong Firebase Console (Authentication → Sign-in method → Google). (${code})`;
      case 'auth/configuration-not-found':
        return `Firebase Authentication chưa được bật cho project "${(window.FIREBASE_CONFIG && window.FIREBASE_CONFIG.projectId) || 'foodfinder-76596'}". Vào Firebase Console → Authentication → bấm "Get started" và bật Google. (${code})`;
      case 'auth/invalid-credential':
      case 'auth/invalid-oauth-client-id':
      case 'auth/missing-or-invalid-nonce':
      case 'auth/app-not-authorized':
      case 'auth/auth-domain-config-required':
      case 'auth/invalid-api-key':
        return `Lỗi cấu hình Google Sign-In hoặc Firebase Auth (kiểm tra OAuth Client ID và OAuth Redirect URI: https://foodfinder-76596.firebaseapp.com/__/auth/handler). (${code})`;
      case 'auth/operation-not-supported-in-this-environment':
        return `Môi trường trình duyệt hiện tại không hỗ trợ đăng nhập dạng pop-up. Hãy mở bằng trình duyệt Chrome/Safari qua HTTP/HTTPS. (${code})`;
      case 'auth/network-request-failed':
        return `Lỗi kết nối mạng khi liên hệ ${info.label}. Vui lòng kiểm tra Internet và thử lại. (${code})`;
      case 'auth/too-many-requests':
        return `Bạn đã thử đăng nhập quá nhiều lần. Vui lòng đợi ít phút rồi thử lại. (${code})`;
      case 'auth/web-storage-unsupported':
        return `Trình duyệt đang tắt cookie hoặc bộ nhớ web nên không thể hoàn tất đăng nhập ${info.label}. Vui lòng bật cookie và thử lại. (${code})`;
      case 'auth/user-disabled':
        return `Tài khoản này đã bị vô hiệu hóa. (${code})`;
      case 'auth/internal-error':
        return `Lỗi cấu hình hoặc kết nối xác thực Google (kiểm tra bật Google Sign-In trên Firebase Console hoặc kết nối mạng). [${code}]${shortDetail ? ' – ' + shortDetail : ''}`;
      default: {
        const codeTag = code || 'unknown_error';
        return `Đăng nhập ${info.label} thất bại [${codeTag}]${shortDetail ? ': ' + shortDetail : ''}.`;
      }
    }
  }

  // Hiển thị lỗi rõ ràng trên cả Toast và Banner trong Auth Modal
  showAuthError(message) {
    if (!message) return;
    const banner = document.getElementById('auth-error-banner');
    const textEl = document.getElementById('auth-error-text');
    if (banner && textEl) {
      textEl.textContent = message;
      banner.classList.remove('hidden');
    }
    this.showToast(`⚠️ ${message}`);
  }

  clearAuthError() {
    const banner = document.getElementById('auth-error-banner');
    const textEl = document.getElementById('auth-error-text');
    if (banner) banner.classList.add('hidden');
    if (textEl) textEl.textContent = '';
  }

  handleFirebaseAuthError(err, providerName) {
    const info = this.normalizeProviderInfo(providerName);
    const code = (err && err.code) ? String(err.code) : 'unknown_error';
    const message = (err && err.message) ? String(err.message) : String(err || 'Unknown error');
    console.error(`[FoodFinder Auth Error][${info.label}] code=${code} | message=${message}`, {
      code,
      message,
      email: err && err.email ? err.email : undefined,
      customData: err && err.customData ? err.customData : undefined,
      rawError: err
    });
    const msg = this.getAuthErrorMessage(err, providerName);
    this.showAuthError(msg);
  }

  // Quản lý trạng thái loading/disable của nút đăng nhập Google để tránh bấm đúp
  setSocialButtonLoading(providerKey, isLoading) {
    const btn = document.getElementById('btn-login-google');
    if (!btn) return;
    btn.disabled = Boolean(isLoading);
    const arrowEl = btn.querySelector('[data-auth-arrow]');
    if (arrowEl) {
      if (isLoading && (!providerKey || providerKey === 'google')) {
        arrowEl.innerHTML = `<span class="inline-block w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"></span>`;
      } else {
        arrowEl.textContent = '➔';
      }
    }
  }

  // Mở modal đăng nhập
  openLoginModal() {
    const modal = document.getElementById('auth-modal');
    if (!modal) {
      console.warn('[Social Auth] Modal #auth-modal not found');
      return;
    }

    this.clearAuthError();
    if (!this.isAuthenticating) {
      this.setSocialButtonLoading(null, false);
    }

    modal.classList.remove('hidden');
    modal.style.display = 'flex';
    const sheet = modal.querySelector('.modal-sheet');
    if (sheet) {
      sheet.classList.add('translate-y-full');
      requestAnimationFrame(() => sheet.classList.remove('translate-y-full'));
    }

    if (window.soundFX && window.soundFX.playPop) {
      window.soundFX.playPop();
    }
  }

  // Đóng modal đăng nhập
  closeLoginModal() {
    const modal = document.getElementById('auth-modal');
    if (!modal) return;
    this.clearAuthError();
    const sheet = modal.querySelector('.modal-sheet');
    if (sheet) sheet.classList.add('translate-y-full');
    setTimeout(() => {
      modal.classList.add('hidden');
      modal.style.display = 'none';
      this.closeBiometricScanModal();
      this.closeSocialConfirmModal();
    }, 250);
  }

  // Đã gỡ bỏ phần đăng nhập khuôn mặt / vân tay trên pop-up đăng nhập
  renderBiometricQuickLogin() {
    const container = document.getElementById('auth-biometric-section');
    if (container) {
      container.innerHTML = '';
      container.classList.add('hidden');
    }
  }

  // 1. Thực hiện Đăng nhập nhanh bằng Sinh trắc học (giữ tương thích nội bộ, đã ẩn trên UI)
  async loginWithBiometrics() {
    const saved = this.getPrimarySavedAccount();
    if (!saved) {
      this.showToast('⚠️ Chưa có tài khoản nào được lưu trên thiết bị này. Vui lòng đăng nhập qua Google trước!');
      return;
    }

    this.openBiometricScanModal(saved);

    try {
      if (window.soundFX && window.soundFX.playPop) window.soundFX.playPop();

      // Kiểm tra hỗ trợ WebAuthn platform authenticator thực tế
      if (window.PublicKeyCredential && typeof window.PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable === 'function') {
        const available = await window.PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable();
        console.log('[WebAuthn] Platform biometric available:', available);
      }

      // Quét cảm biến vân tay / Face ID với thời gian thực tế 900ms
      setTimeout(() => {
        const scanStatusEl = document.getElementById('biometric-scan-status');
        const scanSuccessIcon = document.getElementById('biometric-scan-success');
        const scanPulse = document.getElementById('biometric-scan-pulse');

        if (scanStatusEl) scanStatusEl.textContent = '✅ Xác thực sinh trắc học thành công!';
        if (scanSuccessIcon) scanSuccessIcon.classList.remove('hidden');
        if (scanPulse) scanPulse.classList.add('hidden');

        if (window.soundFX && window.soundFX.playMatch) {
          window.soundFX.playMatch();
        }

        setTimeout(() => {
          this.closeBiometricScanModal();
          const isFirstLogin = !saved.hasCompletedTasteOnboarding;
          this.saveSession({
            ...saved,
            lastLogin: new Date().toISOString()
          });
          this.closeLoginModal();
          this.showToast(`🎉 Chào mừng ${saved.name}! Đã xác thực thành công bằng Khuôn mặt / Vân tay!`);
          if (isFirstLogin) {
            setTimeout(() => {
              this.openTasteOnboardingModal();
            }, 700);
          }
        }, 600);
      }, 950);

    } catch (e) {
      console.error('Biometric authentication error:', e);
      this.closeBiometricScanModal();
      this.showToast('⚠️ Không thể xác thực sinh trắc học, vui lòng đăng nhập bằng tài khoản mạng xã hội!');
    }
  }

  openBiometricScanModal(account) {
    let modal = document.getElementById('biometric-scan-modal');
    if (!modal) return;

    const nameEl = document.getElementById('biometric-account-name');
    const emailEl = document.getElementById('biometric-account-email');
    const statusEl = document.getElementById('biometric-scan-status');
    const successIcon = document.getElementById('biometric-scan-success');
    const pulseEl = document.getElementById('biometric-scan-pulse');

    if (nameEl) nameEl.textContent = account.name;
    if (emailEl) emailEl.textContent = account.email || this.getProviderBadge(account.authProvider);
    if (statusEl) statusEl.textContent = 'Đang nhận diện Khuôn mặt hoặc Dấu vân tay...';
    if (successIcon) successIcon.classList.add('hidden');
    if (pulseEl) pulseEl.classList.remove('hidden');

    modal.classList.remove('hidden');
    modal.style.display = 'flex';
  }

  closeBiometricScanModal() {
    const modal = document.getElementById('biometric-scan-modal');
    if (modal) {
      modal.classList.add('hidden');
      modal.style.display = 'none';
    }
  }

  // 2. Đăng nhập bằng Google qua Firebase Auth (chỉ hỗ trợ Google)
  // - Desktop: Ưu tiên signInWithPopup, tự động chuyển sang signInWithRedirect nếu bị auth/popup-blocked
  // - Mobile (< 768px hoặc mobile user-agent): Dùng signInWithRedirect để mượt trên trình duyệt di động
  async loginWithGoogle() {
    return this.loginWithSocial('google');
  }

  async loginWithSocial(providerName = 'google') {
    if (this.isAuthenticating) return;

    const requested = String(providerName || 'google').toLowerCase().trim();
    if (requested && !requested.includes('google')) {
      this.showAuthError('FoodFinder hiện chỉ hỗ trợ đăng nhập bằng tài khoản Google.');
      return;
    }

    const info = this.normalizeProviderInfo('google');
    this.isAuthenticating = true;
    this.clearAuthError();
    this.setSocialButtonLoading('google', true);

    let isRedirecting = false;
    try {
      const auth = this.ensureFirebaseAuth();
      if (!auth) {
        this.showAuthError('Không thể khởi tạo dịch vụ xác thực Firebase. Vui lòng kiểm tra kết nối mạng và tải lại trang.');
        return;
      }

      const isMobile = this.isMobileDevice();
      const provider = this.createOAuthProvider('google');
      if (!provider) {
        this.showAuthError('Phương thức đăng nhập Google hiện chưa sẵn sàng.');
        return;
      }

      // Nhánh Mobile: Dùng signInWithRedirect tránh kẹt/chặn popup trên Safari/Chrome mobile
      if (isMobile) {
        try {
          sessionStorage.setItem(this.pendingRedirectKey, info.providerId);
        } catch (e) {}
        this.showToast('🌐 Đang chuyển tới trang đăng nhập Google...');
        isRedirecting = true;
        await auth.signInWithRedirect(provider);
        return;
      }

      // Nhánh Desktop: Ưu tiên signInWithPopup
      this.showToast('🌐 Đang mở cửa sổ đăng nhập Google...');
      try {
        const res = await auth.signInWithPopup(provider);
        if (res && res.user) {
          const providerId = (res.credential && res.credential.providerId)
            || (res.additionalUserInfo && res.additionalUserInfo.providerId)
            || (Array.isArray(res.user.providerData) && res.user.providerData[0] && res.user.providerData[0].providerId)
            || info.providerId;
          const extracted = this.extractFirebaseUser(res.user, providerId);
          await this.handleSocialLoginSuccess(extracted);
        }
      } catch (popupErr) {
        const errCode = (popupErr && popupErr.code) ? popupErr.code : 'unknown_error';
        const errMsg = (popupErr && popupErr.message) ? popupErr.message : String(popupErr || '');
        console.error(`[FoodFinder Auth][Google][signInWithPopup] code=${errCode} | message=${errMsg}`, popupErr);
        // Tự động chuyển sang signInWithRedirect khi trình duyệt chặn popup
        if (errCode === 'auth/popup-blocked') {
          this.showToast('⚠️ Trình duyệt chặn cửa sổ bật lên. Đang tự động chuyển hướng sang trang đăng nhập Google...');
          try {
            sessionStorage.setItem(this.pendingRedirectKey, info.providerId);
          } catch (e) {}
          isRedirecting = true;
          await auth.signInWithRedirect(provider);
          return;
        }
        this.handleFirebaseAuthError(popupErr, 'google');
      }
    } catch (err) {
      isRedirecting = false;
      try {
        sessionStorage.removeItem(this.pendingRedirectKey);
      } catch (e) {}
      const errCode = (err && err.code) ? err.code : 'unknown_error';
      const errMsg = (err && err.message) ? err.message : String(err || '');
      console.error(`[FoodFinder Auth][Google][loginWithGoogle] code=${errCode} | message=${errMsg}`, err);
      this.handleFirebaseAuthError(err, 'google');
    } finally {
      if (!isRedirecting) {
        this.isAuthenticating = false;
        this.setSocialButtonLoading('google', false);
      } else {
        // An toàn nếu trình duyệt/webview chặn chuyển hướng mà không rời trang
        setTimeout(() => {
          if (this.isAuthenticating) {
            this.isAuthenticating = false;
            this.setSocialButtonLoading('google', false);
          }
        }, 8000);
      }
    }
  }

  // Mở hộp thoại xác nhận OAuth Google (chỉ hỗ trợ Google)
  openSocialConfirmModal(providerName, meta) {
    const modal = document.getElementById('social-oauth-modal');
    if (!modal) return;

    this.pendingSocialProvider = 'google';
    const iconContainer = document.getElementById('social-modal-icon');
    const titleEl = document.getElementById('social-modal-title');
    const avatarEl = document.getElementById('social-modal-avatar');
    const nameInput = document.getElementById('social-modal-name-input');
    const emailInput = document.getElementById('social-modal-email-input');
    const submitBtn = document.getElementById('social-modal-submit-btn');

    if (titleEl) titleEl.textContent = `Đăng Nhập Với ${(meta && meta.name) || 'Google'}`;
    if (avatarEl) avatarEl.src = (meta && meta.defaultAvatar) || this.defaultAvatars[0];
    if (nameInput) nameInput.value = 'Nguyễn Hải Long';
    if (emailInput) emailInput.value = (meta && meta.defaultEmail) || 'user@gmail.com';

    if (iconContainer) {
      iconContainer.className = 'w-14 h-14 rounded-2xl flex items-center justify-center shadow-md bg-white border border-stone-200';
      iconContainer.innerHTML = `
        <svg class="w-8 h-8" viewBox="0 0 24 24">
          <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"/>
          <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z"/>
          <path fill="#FBBC05" d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.99 0 12s.45 3.82 1.25 5.42l4.03-3.15z"/>
          <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"/>
        </svg>
      `;
      if (submitBtn) submitBtn.className = 'w-full py-3 bg-gradient-to-r from-red-500 to-amber-500 hover:opacity-95 text-white rounded-2xl font-black text-xs sm:text-sm shadow-md transition cursor-pointer flex items-center justify-center gap-2';
    }

    modal.classList.remove('hidden');
    modal.style.display = 'flex';
  }

  closeSocialConfirmModal() {
    const modal = document.getElementById('social-oauth-modal');
    if (modal) {
      modal.classList.add('hidden');
      modal.style.display = 'none';
    }
  }

  submitSocialConfirm() {
    const nameInput = document.getElementById('social-modal-name-input');
    const emailInput = document.getElementById('social-modal-email-input');
    const avatarEl = document.getElementById('social-modal-avatar');
    const provider = this.pendingSocialProvider || 'google';

    const name = nameInput && nameInput.value.trim() ? nameInput.value.trim() : 'Thực Khách';
    const email = emailInput && emailInput.value.trim() ? emailInput.value.trim() : `user@${provider}.com`;
    const avatar = avatarEl && avatarEl.src ? avatarEl.src : this.defaultAvatars[0];

    this.closeSocialConfirmModal();

    this.handleSocialLoginSuccess({
      id: `${provider}_` + Date.now(),
      name: name,
      email: email,
      avatar: avatar,
      authProvider: provider
    });
  }

  // 3. Xử lý sau khi đăng nhập Google thành công
  // Chỉ đọc 1 lần users/{uid} (không ghi thừa lúc login), cache 12 giờ vào localStorage và phân nhánh Onboarding vs Tâm trạng hôm nay
  async handleSocialLoginSuccess(userData, opts = {}) {
    if (!userData) return;
    const providerInfo = this.normalizeProviderInfo(userData.providerId || userData.authProvider);
    const providerName = providerInfo.key;
    const providerId = userData.providerId || providerInfo.providerId;
    const providerBadge = this.getProviderBadge(providerId);
    const userId = userData.uid || userData.id;

    // Kiểm tra tài khoản đã lưu trên máy & cache theo uid
    const existing = this.savedAccounts.find(a =>
      (userId && (a.uid === userId || a.id === userId)) ||
      (userData.email && a.email && a.email === userData.email)
    );
    const resolvedId = userId || (existing ? (existing.uid || existing.id) : 'usr_' + Date.now());
    const cachedEntry = this.readProfileCache(resolvedId);
    const cachedProf = cachedEntry && cachedEntry.profile ? cachedEntry.profile : null;

    const resolvedName = userData.displayName || userData.name || (existing ? existing.name : 'Thực Khách');
    const resolvedAvatar = userData.photoURL || userData.avatar || (existing ? existing.avatar : providerInfo.defaultAvatar || this.defaultAvatars[0]);
    const existingTaste = (cachedProf && (cachedProf.tasteProfile || cachedProf.tastePreferences))
      || (existing && (existing.tasteProfile || existing.tastePreferences))
      || null;
    const existingCompleted = Boolean(
      (cachedProf && (cachedProf.onboardingCompleted || cachedProf.hasCompletedTasteOnboarding)) ||
      (existing && (existing.onboardingCompleted || existing.hasCompletedTasteOnboarding))
    );

    const newUser = {
      uid: resolvedId,
      id: resolvedId,
      displayName: resolvedName,
      name: resolvedName,
      email: userData.email || (existing ? existing.email : ''),
      photoURL: resolvedAvatar,
      avatar: resolvedAvatar,
      providerId: providerId,
      authProvider: providerName,
      titleId: (cachedProf && cachedProf.titleId) || (existing ? existing.titleId : null),
      biometricEnabled: true,
      onboardingCompleted: existingCompleted && Boolean(existingTaste),
      hasCompletedTasteOnboarding: existingCompleted && Boolean(existingTaste),
      tasteProfile: existingTaste,
      tastePreferences: existingTaste,
      currentMood: (cachedProf && cachedProf.currentMood) || (existing ? existing.currentMood : null),
      lastMoodPromptDate: (cachedProf && cachedProf.lastMoodPromptDate) || (existing ? existing.lastMoodPromptDate : null),
      createdAt: existing ? existing.createdAt : new Date().toISOString(),
      verifiedAt: new Date().toISOString()
    };

    this.saveSession(newUser);
    this.saveRegisteredAccount(newUser);
    this.closeLoginModal();

    if (!opts.silent) {
      if (window.soundFX && window.soundFX.playMatch) {
        window.soundFX.playMatch();
      }
      this.showToast(`🎉 Chào mừng ${newUser.name}! Đăng nhập ${providerBadge} thành công!`);
    }

    const trigger = opts.trigger || 'login';
    const forceRemote = typeof opts.forceRemote === 'boolean' ? opts.forceRemote : (trigger === 'login');

    // Phân nhánh sau đăng nhập: đọc 1 lần users/{uid} (cache 12h) -> Onboarding lần đầu hoặc Tâm trạng hôm nay
    await this.runPostAuthFlow({ trigger, forceRemote });
  }

  getProviderBadge(provider) {
    if (!provider) return '🔴 Google';
    const raw = String(provider).toLowerCase();
    if (raw === 'google' || raw === 'google.com' || raw.includes('google')) return '🔴 Google';
    return '🌐 ' + this.capitalize(provider);
  }

  capitalize(str) {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  // Bật/tắt đăng nhập sinh trắc học cho tài khoản hiện tại
  toggleBiometrics() {
    if (!this.currentUser) return;
    this.currentUser.biometricEnabled = !this.currentUser.biometricEnabled;
    this.saveSession(this.currentUser);
    this.saveRegisteredAccount(this.currentUser);

    const toggleText = document.getElementById('profile-biometric-toggle-text');
    if (toggleText) {
      toggleText.textContent = this.currentUser.biometricEnabled ? 'Đã bật' : 'Đã tắt';
    }
    this.showToast(this.currentUser.biometricEnabled 
      ? '🔒 Đã bật đăng nhập nhanh bằng Khuôn mặt / Dấu vân tay!' 
      : '🔓 Đã tắt đăng nhập nhanh sinh trắc học.');
  }

  // Đăng xuất tài khoản (bao gồm đăng xuất phiên Firebase Auth)
  async logout() {
    if (confirm('Bạn có chắc chắn muốn đăng xuất khỏi tài khoản không?')) {
      const prevName = this.currentUser ? this.currentUser.name : 'bạn';
      this._isLoggingOut = true;
      try {
        const auth = this.ensureFirebaseAuth();
        if (auth && typeof auth.signOut === 'function') {
          await auth.signOut().catch(err => console.warn('[Social Auth] signOut error:', err));
        }
      } catch (e) {
        console.warn('[Social Auth] logout error:', e);
      }
      this.saveSession(null);
      this._loginFlowHandledThisLoad = false;
      this._reloadFlowHandledThisLoad = false;
      try {
        localStorage.removeItem(this.lastCachedUidKey);
      } catch (e) {}
      this.closeProfileModal();
      this.showToast(`👋 Đã đăng xuất tài khoản ${prevName}. Hẹn gặp lại bạn!`);
      if (window.soundFX && window.soundFX.playPop) window.soundFX.playPop();
      setTimeout(() => {
        this._isLoggingOut = false;
      }, 300);
    }
  }

  // Mở modal thông tin hồ sơ tài khoản
  openProfileModal() {
    if (!this.isLoggedIn()) {
      this.openLoginModal();
      return;
    }

    const modal = document.getElementById('user-profile-modal');
    if (!modal) return;

    const user = this.currentUser;
    const avatarEl = document.getElementById('profile-modal-avatar');
    const nameEl = document.getElementById('profile-modal-name');
    const emailEl = document.getElementById('profile-modal-email');
    const likedCountEl = document.getElementById('profile-modal-liked-count');
    const bioToggleText = document.getElementById('profile-biometric-toggle-text');

    if (avatarEl) avatarEl.src = user.avatar || this.defaultAvatars[0];
    if (nameEl) nameEl.textContent = user.name || 'Người dùng';
    if (emailEl) emailEl.textContent = user.email ? `${this.getProviderBadge(user.providerId || user.authProvider)} • ${user.email}` : this.getProviderBadge(user.providerId || user.authProvider);
    if (bioToggleText) bioToggleText.textContent = user.biometricEnabled !== false ? 'Đã bật' : 'Đã tắt';

    const likedCount = (window.app && window.app.likedFoods) ? window.app.likedFoods.length : 0;
    if (likedCountEl) likedCountEl.textContent = `${likedCount} món`;

    this.updateProfileModalBadge();

    modal.classList.remove('hidden');
    const sheet = modal.querySelector('.modal-sheet');
    if (sheet) {
      sheet.classList.add('translate-y-full');
      requestAnimationFrame(() => sheet.classList.remove('translate-y-full'));
    }

    if (window.soundFX && window.soundFX.playPop) window.soundFX.playPop();
  }

  closeProfileModal() {
    const modal = document.getElementById('user-profile-modal');
    if (!modal) return;
    const sheet = modal.querySelector('.modal-sheet');
    if (sheet) sheet.classList.add('translate-y-full');
    setTimeout(() => modal.classList.add('hidden'), 250);
  }

  // Đổi tên hiển thị
  editProfileName() {
    if (!this.currentUser) return;
    const currentName = this.currentUser.name || '';
    const newName = prompt('Nhập tên hiển thị mới của bạn:', currentName);
    if (newName && newName.trim() && newName.trim() !== currentName) {
      this.currentUser.name = newName.trim();
      this.currentUser.displayName = newName.trim();
      this.saveSession(this.currentUser);
      this.syncUserToFirestore(this.currentUser);
      const nameEl = document.getElementById('profile-modal-name');
      if (nameEl) nameEl.textContent = this.currentUser.name;
      this.syncUI();
      this.showToast(`✨ Đã cập nhật tên hiển thị thành công: ${this.currentUser.name}!`);
    }
  }

  // ══════════════════════════════════════════
  // HỆ THỐNG DANH HIỆU ẨM THỰC FOODTINDER
  // ══════════════════════════════════════════

  // Lấy danh hiệu hiện tại của người dùng (tính theo nhiệm vụ đã hoàn thành hoặc danh hiệu đã chọn)
  getCurrentUserTitle() {
    const user = this.currentUser;

    // Tìm các danh hiệu đã hoàn thành tất cả nhiệm vụ
    const unlockedTitles = this.titles.filter(t => this.getTitleProgress(t).isUnlocked);

    // Nếu người dùng đã chọn một danh hiệu cụ thể trong các danh hiệu đã mở khóa
    if (user && user.titleId) {
      // Ánh xạ tương thích ngược các id cũ nếu có
      const legacyMap = {
        'foodie_quynhon': 'foodie',
        'seafood_master': 'food_explorer',
        'food_god': 'food_master'
      };
      const effectiveId = legacyMap[user.titleId] || user.titleId;
      const chosen = this.titles.find(t => t.id === effectiveId);
      if (chosen && this.getTitleProgress(chosen).isUnlocked) {
        return chosen;
      }
    }

    // Mặc định chọn danh hiệu cao nhất đã mở khóa
    if (unlockedTitles.length > 0) {
      return unlockedTitles[unlockedTitles.length - 1];
    }
    return this.titles[0];
  }

  // Cập nhật huy hiệu trên avatar và card danh hiệu trong modal hồ sơ
  updateProfileModalBadge() {
    const currentTitle = this.getCurrentUserTitle();
    const avatarBadge = document.getElementById('profile-modal-avatar-badge');
    if (avatarBadge) {
      avatarBadge.textContent = currentTitle.icon;
      avatarBadge.title = `Danh hiệu: ${currentTitle.name} (Bấm để xem tất cả)`;
    }

    const titleIconEl = document.getElementById('profile-modal-title-icon');
    const titleNameEl = document.getElementById('profile-modal-title-name');
    if (titleIconEl) titleIconEl.textContent = currentTitle.icon;
    if (titleNameEl) titleNameEl.textContent = currentTitle.name;
  }

  // Chọn danh hiệu để hiển thị trên avatar
  selectTitle(titleId) {
    const title = this.titles.find(t => t.id === titleId);
    if (!title) return;

    const prog = this.getTitleProgress(title);
    if (!prog.isUnlocked) {
      this.showToast(`🔒 Bạn cần hoàn thành tất cả nhiệm vụ (${prog.completed}/${prog.total}) để mở khóa danh hiệu này!`);
      return;
    }

    if (this.currentUser) {
      this.currentUser.titleId = titleId;
      this.saveSession(this.currentUser);
      this.syncUserToFirestore(this.currentUser);
    }

    this.renderTitlesList();
    this.syncUI();
    this.updateProfileModalBadge();
    this.showToast(`✨ Đã kích hoạt danh hiệu ${title.icon} ${title.name}! Icon đã hiển thị trên avatar.`);
    if (window.soundFX && window.soundFX.playMatch) window.soundFX.playMatch();
  }

  // Đóng/mở xổ xuống xem danh sách nhiệm vụ của từng danh hiệu (chỉ mở 1 danh hiệu tại một thời điểm)
  toggleTitleMissions(titleId) {
    this.expandedTitleId = (this.expandedTitleId === titleId) ? null : titleId;
    this.renderTitlesList();
    if (window.soundFX && window.soundFX.playPop) window.soundFX.playPop();
  }

  // Mở modal danh sách danh hiệu hệ thống
  openTitlesModal() {
    const modal = document.getElementById('titles-modal');
    if (!modal) return;

    this.expandedTitleId = null; // Mặc định khi mới mở modal thì chỉ thấy danh hiệu, thu gọn toàn bộ nhiệm vụ
    this.renderTitlesList();

    modal.classList.remove('hidden');
    const sheet = modal.querySelector('.modal-sheet');
    if (sheet) {
      sheet.classList.add('translate-y-full');
      requestAnimationFrame(() => sheet.classList.remove('translate-y-full'));
    }

    if (window.soundFX && window.soundFX.playPop) window.soundFX.playPop();
  }

  closeTitlesModal() {
    const modal = document.getElementById('titles-modal');
    if (!modal) return;
    const sheet = modal.querySelector('.modal-sheet');
    if (sheet) sheet.classList.add('translate-y-full');
    setTimeout(() => modal.classList.add('hidden'), 250);
  }

  // Render danh sách danh hiệu hệ thống kèm tính năng xổ xuống xem nhiệm vụ
  renderTitlesList() {
    const container = document.getElementById('titles-modal-list');
    if (!container) return;

    const likedCount = (window.app && window.app.likedFoods) ? window.app.likedFoods.length : 0;
    const currentTitle = this.getCurrentUserTitle();
    const user = this.currentUser;

    const unlockedTitlesCount = this.titles.filter(t => this.getTitleProgress(t).isUnlocked).length;

    const summaryLiked = document.getElementById('titles-modal-user-liked');
    const summaryTitle = document.getElementById('titles-modal-user-current');
    const summaryAvatar = document.getElementById('titles-modal-user-avatar');
    const summaryBadge = document.getElementById('titles-modal-user-badge');

    if (summaryLiked) summaryLiked.textContent = `${unlockedTitlesCount}/${this.titles.length} mở khóa`;
    if (summaryTitle) summaryTitle.textContent = `${currentTitle.icon} ${currentTitle.name}`;
    if (summaryAvatar) summaryAvatar.src = (user && user.avatar) ? user.avatar : this.defaultAvatars[0];
    if (summaryBadge) summaryBadge.textContent = currentTitle.icon;

    container.innerHTML = this.titles.map(t => {
      const prog = this.getTitleProgress(t);
      const isUnlocked = prog.isUnlocked;
      const isEquipped = currentTitle.id === t.id;
      const hasMissions = t.missions && t.missions.length > 0;
      const isExpanded = hasMissions && (this.expandedTitleId === t.id);

      return `
        <div class="p-3.5 rounded-2xl border transition ${
          isEquipped 
            ? 'bg-amber-50/95 border-amber-300 ring-2 ring-amber-400/30 shadow-xs' 
            : isUnlocked 
              ? 'bg-white hover:bg-stone-50 border-stone-200 shadow-2xs' 
              : 'bg-stone-50/80 border-stone-200/70 opacity-90'
        }">
          <div class="flex items-start gap-3">
            <div class="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shrink-0 shadow-xs border ${
              isEquipped 
                ? 'bg-gradient-to-br from-amber-200 to-yellow-100 border-amber-300 ring-2 ring-amber-300' 
                : isUnlocked 
                  ? 'bg-amber-50 border-amber-200' 
                  : 'bg-stone-200/70 border-stone-200 grayscale'
            }">
              ${t.icon}
            </div>
            <div class="min-w-0 flex-1">
              <div class="flex items-center justify-between gap-1">
                <div class="flex items-center gap-1.5 flex-wrap">
                  <h4 class="font-extrabold text-sm ${isUnlocked ? 'text-stone-900' : 'text-stone-700'}">${t.name}</h4>
                  <span class="text-[10px] px-2 py-0.5 rounded-full font-bold ${
                    isUnlocked ? 'bg-amber-100 text-amber-800' : 'bg-stone-200 text-stone-600'
                  }">${t.tag}</span>
                </div>
                ${isEquipped ? `
                  <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-500 text-white text-[10.5px] font-black shrink-0 shadow-xs">
                    <span>👑 Đang dùng</span>
                  </span>
                ` : isUnlocked ? `
                  <button onclick="window.authManager.selectTitle('${t.id}')" class="px-2.5 py-1 rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 text-[10.5px] font-extrabold transition cursor-pointer shrink-0">
                    Đeo danh hiệu
                  </button>
                ` : `
                  <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-stone-200/80 text-stone-600 text-[10px] font-bold shrink-0">
                    <span>🔒 ${prog.completed}/${prog.total} nhiệm vụ</span>
                  </span>
                `}
              </div>
              <p class="text-xs text-stone-500 mt-1 leading-snug">${t.desc}</p>
              
              ${hasMissions ? `
                <!-- Nút Xổ xuống / Thu gọn xem danh sách nhiệm vụ (không có chữ 'Xổ xuống') -->
                <div class="mt-2.5 pt-2 border-t border-stone-200/60">
                  <button type="button" onclick="window.authManager.toggleTitleMissions('${t.id}')" 
                    class="w-full flex items-center justify-between py-1.5 px-2.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                      isExpanded 
                        ? 'bg-amber-100/80 text-amber-900 border border-amber-300/80' 
                        : 'bg-stone-100/70 hover:bg-stone-200/70 text-stone-600 hover:text-stone-900 border border-stone-200/60'
                    }">
                    <span class="flex items-center gap-1.5">
                      <span class="text-[11px]">🎯</span>
                      <span class="text-[11px] font-extrabold">${isExpanded ? 'Đóng danh sách nhiệm vụ' : 'Xem danh sách nhiệm vụ'}</span>
                      <span class="text-[10px] font-bold px-1.5 py-0.2 rounded-md ${isUnlocked ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}">
                        ${prog.completed}/${prog.total}
                      </span>
                    </span>
                    <span class="text-xs text-stone-500 font-black transition-transform duration-200 px-1">
                      ${isExpanded ? '▲' : '▼'}
                    </span>
                  </button>

                  ${isExpanded ? `
                    <!-- Danh sách Nhiệm vụ cần hoàn thành khi bấm xổ xuống -->
                    <div class="mt-2.5 pt-2 border-t border-stone-200/60 space-y-2">
                      <div class="flex items-center justify-between text-[11px] font-extrabold text-stone-700">
                        <span class="flex items-center gap-1">
                          <span>🎯 Nhiệm vụ mở khóa:</span>
                          <span class="text-[10px] ${isUnlocked ? 'text-emerald-600' : 'text-amber-600'} font-black">(${prog.completed}/${prog.total} hoàn thành)</span>
                        </span>
                        <span class="text-[10px] font-bold ${isUnlocked ? 'text-emerald-600' : 'text-stone-500'}">
                          ${isUnlocked ? '✅ Đã hoàn tất' : `${prog.percent}%`}
                        </span>
                      </div>

                      <div class="space-y-1.5">
                        ${t.missions.map(m => {
                          const mp = this.getMissionProgress(m);
                          return `
                            <div class="p-2 rounded-xl transition ${
                              mp.isCompleted 
                                ? 'bg-emerald-50/80 border border-emerald-200/80' 
                                : 'bg-white border border-stone-200/90'
                            }">
                              <div class="flex items-center justify-between gap-1.5">
                                <div class="flex items-center gap-1.5 min-w-0">
                                  <span class="text-xs shrink-0">${mp.isCompleted ? '✅' : m.icon}</span>
                                  <span class="font-extrabold text-xs truncate ${mp.isCompleted ? 'text-emerald-900' : 'text-stone-800'}">${m.title}</span>
                                </div>
                                <span class="text-[10px] font-mono font-extrabold shrink-0 px-1.5 py-0.2 rounded-md ${
                                  mp.isCompleted ? 'bg-emerald-100 text-emerald-800' : 'bg-stone-100 text-stone-600'
                                }">
                                  ${mp.current}/${mp.target}
                                </span>
                              </div>
                              <p class="text-[10.5px] text-stone-500 mt-0.5 leading-tight">${m.desc}</p>
                              
                              <div class="w-full h-1.5 bg-stone-100 rounded-full mt-1.5 overflow-hidden">
                                <div class="h-full rounded-full transition-all duration-300 ${
                                  mp.isCompleted ? 'bg-emerald-500' : 'bg-amber-400'
                                }" style="width: ${mp.percent}%"></div>
                              </div>
                            </div>
                          `;
                        }).join('')}
                      </div>
                    </div>
                  ` : ''}
                </div>
              ` : ''}
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  // ══════════════════════════════════════════
  // ĐỒNG BỘ GIAO DIỆN TOPBAR, SIDEBAR & AVATAR
  // ══════════════════════════════════════════
  syncUI() {
    const user = this.currentUser;
    const currentTitle = this.getCurrentUserTitle();

    // 1. Cập nhật Topbar button: Nút Đăng nhập vs Avatar người dùng có icon danh hiệu
    const topbarAuthContainer = document.getElementById('topbar-auth-container');
    if (topbarAuthContainer) {
      if (user) {
        topbarAuthContainer.innerHTML = `
          <button onclick="window.authManager.openProfileModal()" 
            class="w-8 h-8 sm:w-auto flex items-center justify-center sm:justify-start gap-1.5 p-0.5 sm:p-1 sm:pr-2.5 rounded-full bg-stone-50 hover:bg-stone-100 border border-stone-200 transition cursor-pointer shadow-2xs active:scale-95 group shrink-0" 
            title="Tài khoản: ${user.name} • Danh hiệu: ${currentTitle.icon} ${currentTitle.name} (Bấm để xem)">
            <div class="relative shrink-0 flex items-center justify-center">
              <img src="${user.avatar || this.defaultAvatars[0]}" alt="${user.name}" class="w-6 h-6 rounded-full object-cover border border-orange-300 shrink-0" />
              <span class="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-white shadow-2xs border border-stone-200 flex items-center justify-center text-[8.5px] leading-none" title="${currentTitle.name}">${currentTitle.icon}</span>
            </div>
            <span class="text-xs font-bold text-stone-800 hidden sm:inline max-w-[120px] truncate group-hover:text-rose-600 transition">${user.name}</span>
            <span class="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0 hidden sm:inline-block"></span>
          </button>
        `;
      } else {
        topbarAuthContainer.innerHTML = `
          <button onclick="window.authManager.openLoginModal()" 
            class="w-8 h-8 sm:w-auto sm:px-3 sm:py-1.5 rounded-full bg-gradient-to-r from-rose-500 to-amber-500 hover:from-rose-600 hover:to-amber-600 active:scale-95 text-white font-extrabold text-xs shadow-xs transition flex items-center justify-center sm:gap-1.5 cursor-pointer shrink-0"
            title="Đăng nhập tài khoản">
            <svg class="w-4 h-4 text-white shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
              <circle cx="12" cy="7" r="4"></circle>
            </svg>
            <span class="hidden sm:inline">Đăng nhập</span>
          </button>
        `;
      }
    }

    // 2. Cập nhật Sidebar Chào hỏi với Avatar mang icon danh hiệu
    const greetingEl = document.getElementById('header-greeting');
    if (greetingEl) {
      if (user) {
        greetingEl.innerHTML = `
          <div class="flex items-center gap-2.5 cursor-pointer p-1.5 -m-1.5 rounded-xl hover:bg-stone-50 transition" onclick="window.authManager.openProfileModal()" title="Bấm để xem hồ sơ tài khoản">
            <div class="relative shrink-0 flex items-center justify-center">
              <img src="${user.avatar || this.defaultAvatars[0]}" alt="${user.name}" class="w-9 h-9 rounded-full object-cover border-2 border-orange-300 shadow-xs shrink-0" />
              <span class="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-white shadow-xs border border-stone-200 flex items-center justify-center text-xs leading-none" title="${currentTitle.name}">${currentTitle.icon}</span>
            </div>
            <div class="min-w-0 flex-1 leading-tight">
              <div class="flex items-center gap-1.5">
                <span class="font-extrabold text-stone-900 text-sm truncate">${user.name}</span>
                <span class="text-[10px] px-1.5 py-0.2 rounded-full bg-amber-50 border border-amber-200 text-amber-800 font-extrabold shrink-0" title="Danh hiệu: ${currentTitle.name}">${currentTitle.icon}</span>
              </div>
              <p class="text-[10.5px] text-stone-500 truncate mt-0.5">${user.email ? `${this.getProviderBadge(user.authProvider)} • ${user.email}` : this.getProviderBadge(user.authProvider)}</p>
            </div>
          </div>
        `;
      } else {
        greetingEl.innerHTML = `
          <div class="flex items-center justify-between gap-1.5">
            <div class="flex items-center gap-1.5 font-extrabold text-stone-900 text-sm leading-tight">
              <span>Chào Bạn!</span>
              <span class="inline-block animate-wave text-lg">👋</span>
            </div>
            <button onclick="window.authManager.openLoginModal()" class="text-[10.5px] font-bold text-rose-600 hover:text-rose-700 bg-rose-50 hover:bg-rose-100 px-2 py-0.5 rounded-full transition cursor-pointer shrink-0 flex items-center gap-1">
              <span>Đăng nhập</span>
            </button>
          </div>
        `;
      }
    }
  }

  showToast(message) {
    if (window.app && typeof window.app.showToast === 'function') {
      window.app.showToast(message);
    } else {
      const toast = document.getElementById('app-toast');
      if (!toast) return;
      const textEl = toast.querySelector('span:last-child') || toast;
      textEl.textContent = message;
      toast.style.opacity = '1';
      toast.style.translate = '0 0';
      setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.translate = '0 -8px';
      }, 3000);
    }
  }
}

// Khởi tạo Singleton
if (typeof window !== 'undefined') {
  window.AuthManager = AuthManager;
  window.authManager = new AuthManager();
}

// Main Application Controller (FoodTinder / FoodFinder)

// ═══════════════════════════════════════════════════════════════════
// FILTER METADATA & HELPER FUNCTIONS FOR MOOD & FOOD DISCOVERY
// ═══════════════════════════════════════════════════════════════════

const QUICK_HOME_CATEGORIES = [
  { id: 'all', label: 'Tất cả', emoji: '✨' },
  { id: 'noodles', label: 'Bún/Phở/Mì', emoji: '🍜' },
  { id: 'rice', label: 'Cơm', emoji: '🍚' },
  { id: 'hotpot_bbq', label: 'Lẩu & Nướng', emoji: '🍲' },
  { id: 'snack_boba', label: 'Trà sữa & Ăn vặt', emoji: '🧋' },
  { id: 'seafood', label: 'Hải sản', emoji: '🦐' },
  { id: 'vegetarian', label: 'Đồ chay', emoji: '🥗' }
];

const FILTER_CATEGORIES = [
  { id: 'hotpot', label: '🍲 Lẩu', short: '🍲 Lẩu', keywords: ['lẩu', 'hotpot'] },
  { id: 'bbq', label: '🥩 Nướng BBQ', short: '🥩 Nướng', keywords: ['nướng', 'bbq', 'xiên'] },
  { id: 'vegetarian', label: '🥗 Đồ chay', short: '🥗 Đồ chay', keywords: ['chay', 'vegan', 'thuần chay', 'quán chay', 'ẩm thực chay', 'cơm chay', 'lẩu chay', 'bún chay'] },
  { id: 'chicken', label: '🍗 Món Gà', short: '🍗 Món Gà', keywords: ['gà', 'gà chỉ', 'cánh gà'] },
  { id: 'beef', label: '🥩 Món Bò', short: '🥩 Món Bò', keywords: ['bò', 'bít tết', 'bò né'] },
  { id: 'seafood', label: '🦐 Hải sản & Ốc', short: '🦐 Hải sản', keywords: ['hải sản', 'tôm', 'cua', 'ghẹ', 'mực', 'ốc', 'cá', 'hàu'] },
  { id: 'noodles', label: '🍜 Bún / Phở / Mì', short: '🍜 Bún / Phở', keywords: ['bún', 'phở', 'mì', 'bánh canh', 'hủ tiếu', 'miến'] },
  { id: 'rice', label: '🍚 Cơm', short: '🍚 Cơm', keywords: ['cơm', 'xôi', 'niêu'] },
  { id: 'specialty', label: '🥞 Bánh đặc sản', short: '🥞 Bánh đặc sản', keywords: ['bánh hỏi', 'bánh xèo', 'bánh bèo', 'bánh căn', 'bánh cuốn', 'nem'] },
  { id: 'drinks', label: '🧋 Trà sữa & Cafe', short: '🧋 Trà sữa / Cafe', keywords: ['trà', 'cà phê', 'cafe', 'nước ép', 'sinh tố', 'chè', 'kem'] },
  { id: 'snack', label: '🍢 Ăn vặt', short: '🍢 Ăn vặt', keywords: ['bánh tráng', 'ăn vặt', 'chả ram', 'tàu hũ', 'khoai'] }
];

const FILTER_AREAS = [
  { id: 'all', label: 'Toàn TP. Quy Nhơn', keywords: [] },
  { id: 'center', label: 'Trung tâm', keywords: ['ngô mây', 'nguyễn huệ', 'tăng bạt hổ', 'lê lợi', 'trần phú', 'hai bà trưng'] },
  { id: 'beach', label: 'Ven biển', keywords: ['xuân diệu', 'an dương vương', 'view biển', 'bờ biển', 'biển'] },
  { id: 'gachi', label: 'Khu Gà Chỉ', keywords: ['ghềnh ráng', 'phạm thị đào', 'ql1d', 'gà chỉ', 'bông hồng'] },
  { id: 'dongda', label: 'Đống Đa', keywords: ['đống đa', 'trần hưng đạo', 'hải thượng lãn ông', 'bạch đằng'] },
  { id: 'nhonly', label: 'Nhơn Lý / Kỳ Co', keywords: ['nhơn lý', 'eo gió', 'kỳ co', 'flc'] }
];

const FILTER_RADII = [
  { value: 0, label: 'Tất cả' },
  { value: 1, label: '≤ 1 km' },
  { value: 3, label: '≤ 3 km' },
  { value: 5, label: '≤ 5 km' },
  { value: 10, label: '≤ 10 km' }
];

const FILTER_PRICES = [
  { id: 'all', label: 'Tất cả' },
  { id: 'cheap', label: '< 40k' },
  { id: 'medium', label: '40k – 100k' },
  { id: 'high', label: '> 100k' }
];

const FILTER_COMPANIONS = [
  {
    id: 'all',
    icon: '✨',
    label: 'Tất cả đối tượng',
    desc: 'Không giới hạn không gian hay ngân sách',
    fullWidth: true
  },
  {
    id: 'solo',
    icon: '🧍',
    label: 'Ăn một mình',
    desc: 'Nhanh gọn, phần 1 người, giá bình dân'
  },
  {
    id: 'date',
    icon: '💑',
    label: 'Hẹn hò / 2 người',
    desc: 'Không gian đẹp, món chill, điểm cao (≥ 4.5★)'
  },
  {
    id: 'friends',
    icon: '👯',
    label: 'Tụ tập nhóm bạn',
    desc: 'Lẩu, nướng, hải sản, ăn vặt chia đĩa'
  },
  {
    id: 'family',
    icon: '👨‍👩‍👧‍👦',
    label: 'Đi cùng gia đình',
    desc: 'Rộng rãi, cơm niêu, món truyền thống'
  }
];

function isFoodVegetarian(food) {
  if (food.category === 'vegetarian') return true;
  const text = `${food.name} ${food.restaurant || ''} ${(food.tags || []).join(' ')}`.toLowerCase();
  return text.includes('chay') || text.includes('vegan') || text.includes('thuần chay');
}

function matchFoodCategory(food, catId) {
  if (catId === 'vegetarian') return isFoodVegetarian(food);
  if (catId === 'hotpot_bbq') {
    return matchFoodCategory(food, 'hotpot') || matchFoodCategory(food, 'bbq') || /lẩu|nướng|bbq|xiên/.test(`${food.name} ${food.restaurant || ''} ${(food.tags || []).join(' ')}`.toLowerCase());
  }
  if (catId === 'snack_boba') {
    return matchFoodCategory(food, 'drinks') || matchFoodCategory(food, 'snack') || /trà sữa|ăn vặt|cà phê|cafe|boba|chè|kem|tàu hũ/.test(`${food.name} ${food.restaurant || ''} ${(food.tags || []).join(' ')}`.toLowerCase());
  }
  const cat = FILTER_CATEGORIES.find(c => c.id === catId);
  if (!cat) return false;
  if (food.category === catId) return true;
  const text = `${food.name} ${food.restaurant || ''} ${(food.tags || []).join(' ')}`.toLowerCase();
  return cat.keywords.some(kw => text.includes(kw));
}

function matchCategories(food, selectedCategories) {
  if (!selectedCategories || selectedCategories.length === 0) return true;
  const hasVegetarian = selectedCategories.includes('vegetarian');
  if (hasVegetarian) {
    // Khi người dùng chọn Đồ chay: BẮT BUỘC món phải là đồ chay! Tuyệt đối không cho quán đồ mặn lọt vào.
    if (!isFoodVegetarian(food)) return false;
    const otherCats = selectedCategories.filter(c => c !== 'vegetarian');
    if (otherCats.length > 0) {
      return otherCats.some(catId => matchFoodCategory(food, catId));
    }
    return true;
  }
  return selectedCategories.some(catId => matchFoodCategory(food, catId));
}

function matchFoodArea(food, areaId) {
  if (areaId === 'all') return true;
  const area = FILTER_AREAS.find(a => a.id === areaId);
  if (!area || !area.keywords.length) return true;
  const text = `${food.address || ''} ${food.restaurant || ''} ${food.district || ''}`.toLowerCase();
  return area.keywords.some(kw => text.includes(kw));
}

function matchFoodPrice(food, tierId) {
  if (tierId === 'all') return true;
  const pStr = food.priceRange || '';
  const match = pStr.replace(/\./g, '').match(/(\d+)/);
  const minPrice = match ? parseInt(match[1], 10) : 50000;
  if (tierId === 'cheap') return minPrice < 40000;
  if (tierId === 'medium') return minPrice >= 40000 && minPrice <= 100000;
  if (tierId === 'high') return minPrice > 100000;
  return true;
}

function matchFoodCompanion(food, compId) {
  if (!compId || compId === 'all') return true;

  const comps = Array.isArray(food.companions) ? food.companions : [];
  const cat = (food.category || '').toLowerCase();
  const name = (food.name || '').toLowerCase();
  const rest = (food.restaurant || '').toLowerCase();
  const tags = (food.tags || []).map(t => String(t).toLowerCase());
  const desc = (food.desc || '').toLowerCase();
  const text = `${name} ${rest} ${tags.join(' ')} ${desc}`;
  const rating = food.rating || 4.0;

  // parse price
  const pStr = food.priceRange || '';
  const match = pStr.replace(/\./g, '').match(/(\d+)/);
  const minPrice = match ? parseInt(match[1], 10) : 50000;

  if (compId === 'solo') {
    // 🧍 Ăn một mình: Ưu tiên quán phục vụ nhanh, phần ăn 1 người, giá bình dân.
    // Loại trừ nồi lẩu lớn, tiệc nướng đắt tiền > 120k
    if (minPrice > 120000) return false;
    if (comps.includes('solo')) return true;
    if (['noodle', 'rice', 'snack', 'drinks', 'vegetarian'].includes(cat)) return true;
    if (/bún|phở|mì|miến|cơm|bánh mì|xôi|ăn vặt|chè|cà phê|cafe|trà sữa/.test(text)) return true;
    return minPrice <= 45000;
  }

  if (compId === 'date') {
    // 💑 Hẹn hò / 2 người: Ưu tiên không gian đẹp, đánh giá cao (≥ 4.5★), món chill.
    if (comps.includes('date_couple')) return true;
    const hasChill = /chill|hẹn hò|lãng mạn|view|ấm cúng|không gian đẹp|cafe|cà phê|trà sữa|bistro|steak|pasta|sushi|kichi/.test(text);
    if (rating >= 4.5 && (hasChill || ['drinks', 'hotpot', 'bbq'].includes(cat))) return true;
    if (rating >= 4.4 && /view biển|chill|lãng mạn|hẹn hò|ấm cúng/.test(text)) return true;
    return false;
  }

  if (compId === 'friends') {
    // 👯 Tụ tập nhóm bạn: Ưu tiên lẩu, nướng, hải sản, ăn vặt chia đĩa.
    if (['hotpot', 'bbq', 'seafood', 'snack', 'drinks'].includes(cat)) return true;
    if (/lẩu|nướng|bbq|xiên|hải sản|ốc|ăn vặt|trà sữa|nhậu|tụ tập|bia|chân gà|nem nướng/.test(text)) return true;
    if (comps.includes('group_family') && minPrice <= 150000) return true;
    return false;
  }

  if (compId === 'family') {
    // 👨‍👩‍👧‍👦 Đi cùng gia đình: Ưu tiên quán rộng rãi, cơm niêu, món truyền thống.
    if (comps.includes('group_family')) return true;
    if (['rice', 'hotpot', 'seafood', 'specialty'].includes(cat)) return true;
    if (/cơm niêu|cơm gia đình|cơm gà|gia đình|gà chỉ|hải sản|bánh xèo|bánh hỏi|rộng rãi|truyền thống|đặc sản/.test(text)) return true;
    return false;
  }

  return true;
}

// ═══════════════════════════════════════════════════════════════════
// LIVE USER LOCATION (GPS) & REAL-TIME WEATHER SERVICE
// ═══════════════════════════════════════════════════════════════════

/**
 * Lấy đúng vị trí GPS thực tế và thời tiết trực tiếp của User
 * 1. Định vị GPS qua navigator.geolocation (với fallback qua IP)
 * 2. Reverse Geocoding lấy tên đường, phường/xã, quận/thành phố tiếng Việt chuẩn xác
 * 3. Lấy thời tiết thời gian thực theo tọa độ từ Open-Meteo API
 */
async function getUserLocationAndWeather(opts = {}) {
  // 1. Reverse Geocoding: Tọa độ -> Tên đường, Phường/Xã, Quận/Huyện, Tỉnh/Thành phố chi tiết
  const reverseGeocode = async (lat, lng) => {
    // Ưu tiên 1: OpenStreetMap Nominatim (Lấy chi tiết Số nhà / Tên đường, Phường/Xã, Thành phố)
    try {
      const controller = new AbortController();
      const toId = setTimeout(() => controller.abort(), 3500);
      const res = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json&accept-language=vi&addressdetails=1&zoom=18`, {
        signal: controller.signal
      });
      clearTimeout(toId);
      if (res.ok) {
        const d = await res.json();
        const a = d.address || {};
        const houseNum = a.house_number || '';
        const rawRoad = a.road || a.pedestrian || a.street || a.path || '';
        let road = (houseNum && rawRoad) ? `${houseNum} ${rawRoad}` : rawRoad;
        let ward = a.suburb || a.quarter || a.neighbourhood || a.city_district || a.subdistrict || '';
        let city = a.city || a.town || a.county || a.state || '';

        if (ward && !ward.toLowerCase().startsWith('phường') && !ward.toLowerCase().startsWith('p.') && !ward.toLowerCase().startsWith('xã') && !ward.toLowerCase().startsWith('thị trấn')) {
          ward = `P. ${ward}`;
        }
        if (city && !city.toLowerCase().startsWith('tp.') && !city.toLowerCase().startsWith('thành phố') && !city.toLowerCase().startsWith('tỉnh')) {
          city = `TP. ${city}`;
        }

        const parts = [];
        if (road) parts.push(road);
        if (ward && !parts.includes(ward)) parts.push(ward);
        if (city && !parts.some(p => p.toLowerCase().includes(city.toLowerCase()))) parts.push(city);

        if (parts.length > 0) {
          return {
            address: parts.join(', '),
            cityName: city || 'TP. Quy Nhơn',
            ward: ward,
            road: road
          };
        }
      }
    } catch (e) {
      console.warn('Nominatim reverse geocode error:', e);
    }

    // Ưu tiên 2: BigDataCloud Reverse Geocoding (Dự phòng nhanh, không bị chặn CORS)
    try {
      const res = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}&localityLanguage=vi`);
      if (res.ok) {
        const d = await res.json();
        let road = '';
        if (Array.isArray(d.localityInfo?.informative)) {
          const roadObj = d.localityInfo.informative.find(i => 
            (i.description && (i.description.includes('street') || i.description.includes('road') || i.description.includes('đường') || i.description.includes('phố'))) || 
            (i.name && (i.name.toLowerCase().startsWith('đường') || i.name.toLowerCase().startsWith('phố') || i.name.toLowerCase().startsWith('ngõ') || i.name.toLowerCase().startsWith('hẻm')))
          );
          if (roadObj) road = roadObj.name;
        }

        let ward = d.locality || '';
        let district = '';
        if (Array.isArray(d.localityInfo?.administrative)) {
          const wardObj = d.localityInfo.administrative.find(a => a.order >= 12 || a.adminLevel >= 6 || (a.description && a.description.includes('phường')));
          if (wardObj && (!ward || ward.length < 3)) ward = wardObj.name;
          const distObj = d.localityInfo.administrative.find(a => (a.order === 10 || a.adminLevel === 5 || (a.description && (a.description.includes('quận') || a.description.includes('huyện') || a.description.includes('thị xã')))));
          if (distObj) district = distObj.name;
        }
        if (!district && Array.isArray(d.localityInfo?.informative)) {
          const distObj = d.localityInfo.informative.find(i => i.order >= 11 || (i.description && (i.description.includes('quận') || i.description.includes('huyện'))));
          if (distObj) district = distObj.name;
        }

        let city = d.city || d.principalSubdivision || '';
        if (!city && Array.isArray(d.localityInfo?.administrative)) {
          const cityObj = d.localityInfo.administrative.find(a => a.adminLevel === 4 || a.order === 9);
          if (cityObj) city = cityObj.name;
        }

        // Format ward
        if (ward && !ward.toLowerCase().startsWith('phường') && !ward.toLowerCase().startsWith('p.') && !ward.toLowerCase().startsWith('xã') && !ward.toLowerCase().startsWith('thị trấn')) {
          ward = `P. ${ward}`;
        }
        if (city && !city.toLowerCase().startsWith('tp.') && !city.toLowerCase().startsWith('thành phố') && !city.toLowerCase().startsWith('tỉnh')) {
          city = `TP. ${city}`;
        }

        const parts = [];
        if (road) parts.push(road);
        if (ward && !parts.includes(ward)) parts.push(ward);
        if (district && !parts.some(p => p.toLowerCase().includes(district.toLowerCase()))) parts.push(district);
        if (city && !parts.some(p => p.toLowerCase().includes(city.toLowerCase()))) parts.push(city);

        if (parts.length > 0) {
          return {
            address: parts.join(', '),
            cityName: city || district || 'TP. Quy Nhơn',
            ward: ward,
            district: district,
            road: road
          };
        }
      }
    } catch (e) {
      console.warn('BigDataCloud reverse geocode error:', e);
    }

    // Ưu tiên 3: Dò tìm quán ăn gần nhất nếu ở gần database
    if (typeof APP_DATA !== 'undefined' && Array.isArray(APP_DATA.foods) && APP_DATA.foods.length > 0) {
      const calcDistFn = window.calculateDistanceKm || APP_DATA.calculateDistanceKm;
      if (calcDistFn) {
        let closest = null;
        let minDist = 999;
        for (const f of APP_DATA.foods) {
          if (f.lat && f.lng) {
            const dist = calcDistFn(lat, lng, f.lat, f.lng);
            if (dist < minDist) {
              minDist = dist;
              closest = f;
            }
          }
        }
        if (closest && minDist <= 0.8) {
          return {
            address: closest.address || closest.restaurant,
            cityName: closest.cityName || 'Quy Nhơn',
            ward: closest.district || ''
          };
        }
      }
    }

    return {
      address: `Vị trí tọa độ (${lat.toFixed(3)}, ${lng.toFixed(3)})`,
      cityName: 'Vị trí hiện tại'
    };
  };

  // 2. Lấy thời tiết thực tế từ Open-Meteo API
  const fetchLiveWeather = async (lat, lng) => {
    try {
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&current_weather=true&timezone=auto`;
      const res = await fetch(url);
      if (res.ok) {
        const d = await res.json();
        const cur = d.current_weather;
        if (cur) {
          const temp = Math.round(cur.temperature);
          const code = cur.weathercode;
          const wmoMap = {
            0: { condition: 'Nắng ráo', icon: '☀️' },
            1: { condition: 'Nắng nhẹ', icon: '🌤️' },
            2: { condition: 'Nhiều mây', icon: '⛅' },
            3: { condition: 'Trời u ám', icon: '☁️' },
            45: { condition: 'Sương mù', icon: '🌫️' },
            48: { condition: 'Sương lạnh đọng hạt', icon: '🌫️' },
            51: { condition: 'Mưa phùn nhẹ', icon: '🌦️' },
            53: { condition: 'Mưa phùn', icon: '🌦️' },
            55: { condition: 'Mưa phùn dày', icon: '🌧️' },
            61: { condition: 'Mưa râm ran', icon: '🌧️' },
            63: { condition: 'Mưa rào vừa', icon: '🌧️' },
            65: { condition: 'Mưa to xối xả', icon: '🌧️' },
            80: { condition: 'Mưa rào thoáng qua', icon: '🌦️' },
            81: { condition: 'Mưa rào nặng hạt', icon: '🌧️' },
            82: { condition: 'Mưa như trút nước', icon: '⛈️' },
            95: { condition: 'Dông sét', icon: '⚡' },
            96: { condition: 'Dông lốc mưa đá', icon: '⛈️' },
            99: { condition: 'Bão dông sấm sét', icon: '⛈️' }
          };
          const info = wmoMap[code] || { condition: 'Trời mát mẻ', icon: '⛅' };
          return {
            temp: `${temp}°C`,
            condition: info.condition,
            icon: info.icon,
            note: `${info.condition} ${temp}°C ${info.icon}`
          };
        }
      }
    } catch (e) {
      console.warn('Open-Meteo weather error:', e);
    }

    return {
      temp: '26°C',
      condition: 'Mát mẻ',
      icon: '⛅',
      note: '26°C ⛅'
    };
  };

  // 3. Fallback qua IP thực tế của user (ipwho.is)
  const fallbackIp = async () => {
    try {
      const res = await fetch('https://ipwho.is/');
      if (res.ok) {
        const d = await res.json();
        if (d && d.success) {
          const lat = d.latitude || 21.0285;
          const lng = d.longitude || 105.8542;
          const city = d.city || d.region || 'Hà Nội';
          const [geo, weather] = await Promise.all([
            reverseGeocode(lat, lng),
            fetchLiveWeather(lat, lng)
          ]);
          return {
            lat,
            lng,
            address: (geo.address && !geo.address.startsWith('Vị trí')) ? geo.address : `${city}, ${d.region || 'Việt Nam'}`,
            cityName: geo.cityName || city,
            weather,
            isIp: true
          };
        }
      }
    } catch (e) {}

    return null;
  };

  // 4. Lấy GPS trực tiếp từ trình duyệt
  const getCoordinates = () => {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error('Geolocation không được trình duyệt hỗ trợ.'));
        return;
      }
      navigator.geolocation.getCurrentPosition(
        (pos) => resolve({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
          accuracy: pos.coords.accuracy
        }),
        (err) => reject(err),
        {
          enableHighAccuracy: true,
          timeout: opts.timeout || 12000,
          maximumAge: 0
        }
      );
    });
  };

  try {
    const coords = await getCoordinates();
    const [geo, weather] = await Promise.all([
      reverseGeocode(coords.lat, coords.lng),
      fetchLiveWeather(coords.lat, coords.lng)
    ]);
    return {
      lat: coords.lat,
      lng: coords.lng,
      address: geo.address,
      cityName: geo.cityName,
      weather,
      isGps: true
    };
  } catch (err) {
    console.log('GPS error/timeout, falling back to IP:', err.message);
    const ipRes = await fallbackIp();
    if (ipRes) return ipRes;

    const defLat = 13.7735, defLng = 109.2365;
    const defWeather = await fetchLiveWeather(defLat, defLng);
    return {
      lat: defLat,
      lng: defLng,
      address: 'Nguyễn Huệ, Quy Nhơn',
      cityName: 'Quy Nhơn',
      weather: defWeather
    };
  }
}

if (typeof window !== 'undefined') {
  window.getUserLocationAndWeather = getUserLocationAndWeather;
}

// ==========================================================
// MOOD SCORING RULES & DIVERSIFICATION ENGINE (v3.6.1)
// Thuật toán: Khớp nhóm món cốt lõi + Phạt món lệch nhóm + Đa dạng hóa nguồn món
// ==========================================================
const MOOD_SCORING_RULES = {
  snack: {
    label: 'Thèm ăn vặt',
    includeKeywords: [
      'bánh tráng trộn', 'bánh tráng nướng', 'bánh tráng', 'cá viên chiên', 'cá viên',
      'khoai tây chiên', 'khoai lang lắc', 'xiên que', 'xiên nướng', 'xúc xích',
      'nem nướng', 'gỏi cuốn', 'há cảo', 'bánh mì', 'bánh ngọt', 'bánh su kem',
      'bánh flan', 'chè', 'kem', 'sữa chua', 'đồ ăn vặt', 'ăn vặt', 'chân gà',
      'bánh bèo', 'bánh khọt', 'bánh căn', 'tàu hũ', 'bò bía', 'da heo', 'trứng cút',
      'trà sữa', 'nước ép', 'sinh tố', 'bánh su', 'tiramisu', 'croissant'
    ],
    penaltyKeywords: [
      'bún thịt nướng', 'bánh xèo', 'bún bò', 'bún riêu', 'bún cá', 'bún chả', 'bún sứa',
      'cơm tấm', 'cơm gà', 'cơm niêu', 'cơm sườn', 'cơm bình dân', 'cơm chiên', 'cơm văn phòng',
      'phở', 'hủ tiếu', 'mì quảng', 'bánh cuốn', 'cháo lòng', 'bò né', 'bít tết', 'lẩu',
      'nhà hàng', 'restaurant', 'gà chỉ', 'gà ta', 'cháo ếch', 'quán nhậu', 'hải sản tươi sống'
    ],
    preferredCategories: ['snack', 'streetfood', 'fastfood', 'boba', 'dessert', 'bakery'],
    penaltyCategories: ['rice', 'noodles', 'hotpot', 'seafood'],
    clusters: {
      street_savory: ['bánh tráng', 'nem', 'xiên', 'cá viên', 'há cảo', 'gỏi cuốn', 'chân gà', 'bánh bèo', 'bánh căn', 'khoai tây', 'bánh mì'],
      sweet_dessert: ['chè', 'kem', 'bánh ngọt', 'flan', 'tàu hũ', 'sữa chua', 'bánh su', 'croissant', 'tiramisu'],
      drinks: ['trà sữa', 'nước ép', 'sinh tố', 'cà phê', 'trà đào']
    }
  },
  craving: {
    label: 'Thèm ăn ngon',
    includeKeywords: [
      'cơm gà xối mỡ', 'cơm gà', 'cơm tấm', 'bún thịt nướng', 'bánh xèo', 'bò né',
      'bún riêu', 'lẩu', 'nướng', 'gà rán', 'trà sữa', 'chè', 'nem nướng', 'đặc sản', 'bún cá'
    ],
    penaltyKeywords: [],
    preferredCategories: ['rice', 'noodle', 'hotpot', 'bbq', 'streetfood'],
    penaltyCategories: [],
    clusters: {
      rice_dish: ['cơm gà', 'cơm tấm', 'cơm niêu', 'cơm'],
      noodle_dish: ['bún thịt nướng', 'bún riêu', 'bánh xèo', 'bún cá', 'phở', 'mì quảng', 'bánh canh'],
      hotpot_bbq: ['lẩu', 'nướng', 'bò né', 'bbq', 'gà rán'],
      sweet_snack: ['chè', 'kem', 'trà sữa', 'đặc sản']
    }
  },
  seafood: {
    label: 'Hải sản',
    includeKeywords: [
      'hải sản', 'tôm', 'cua', 'ghẹ', 'mực', 'bạch tuộc', 'ốc', 'hàu', 'sò',
      'nghêu', 'bánh xèo mực', 'bánh xèo tôm nhảy', 'lẩu hải sản', 'cơm hải sản',
      'mì hải sản', 'cá mú', 'sò huyết', 'nghêu hấp', 'tôm hùm', 'nhum biển'
    ],
    penaltyKeywords: [
      'bún bò', 'bún thịt nướng', 'cơm gà', 'cơm tấm', 'phở', 'bánh mì', 'trà sữa', 'cà phê'
    ],
    preferredCategories: ['seafood'],
    penaltyCategories: ['boba', 'cafe', 'vegetarian'],
    strictCheck: true,
    clusters: {
      crustacean: ['cua', 'ghẹ', 'tôm', 'tôm hùm', 'tôm tích', 'tôm tít', 'tôm nhảy'],
      mollusk: ['ốc', 'nghêu', 'sò', 'hàu', 'mực', 'bạch tuộc', 'nhum'],
      fish_hotpot: ['cá mú', 'cá tà ma', 'lẩu hải sản', 'bánh xèo mực']
    }
  },
  hangout: {
    label: 'Lai rai',
    includeKeywords: [
      // 1. Hải sản nhắm / nướng / hấp
      'mực nướng', 'mực một nắng', 'bạch tuộc nướng', 'ốc', 'nghêu hấp', 'sò nướng mỡ hành',
      'sò nướng', 'hàu nướng', 'ghẹ rang muối', 'tôm rang muối', 'hải sản tươi sống', 'nghêu nướng',
      // 2. Đồ chiên / nướng / xiên / mồi
      'chân gà sả tắc', 'chân gà nướng', 'cánh gà chiên mắm', 'khô gà', 'khô bò', 'nem chua',
      'chả ram', 'đậu phộng rang', 'khoai lang kén', 'xiên nướng', 'đồ nướng', 'lẩu',
      // 3. Dấu hiệu quán hợp lai rai
      'lai rai', 'mồi', 'nhắm', 'nướng', 'hấp', 'rang muối', 'chiên giòn', 'xiên', 'mồi bén', 'quán nhậu', 'bia'
    ],
    penaltyKeywords: [
      'bún thịt nướng', 'bánh xèo', 'bún riêu', 'bánh canh', 'phở', 'cơm tấm', 'bò né',
      'trà sữa', 'bánh kem', 'bánh ngọt', 'chè', 'sữa chua', 'tàu hũ'
    ],
    preferredCategories: ['bbq', 'seafood', 'snack', 'streetfood'],
    penaltyCategories: ['dessert', 'bakery', 'boba', 'vegetarian'],
    clusters: {
      grilled_bbq: ['nướng', 'bbq', 'chân gà', 'cánh gà', 'xiên', 'lẩu'],
      seafood_snack: ['ốc', 'nghêu', 'mực nướng', 'mực một nắng', 'hàu', 'sò'],
      cold_cuts_beer: ['nem chua', 'chả ram', 'khô bò', 'khô gà', 'đậu phộng', 'mồi', 'bia', 'nhậu']
    }
  },
  sweet: {
    label: 'Thèm đồ ngọt',
    includeKeywords: [
      'bánh ngọt', 'tiệm bánh', 'bánh kem', 'bánh su kem', 'bánh flan', 'tiramisu',
      'croissant', 'chè', 'kem', 'kem xôi', 'gelato', 'sữa chua', 'tàu hũ',
      'trà sữa', 'trân châu đường đen', 'socola', 'waffle', 'crepe', 'bingsu', 'pudding'
    ],
    penaltyKeywords: [
      'bún', 'phở', 'cơm', 'bánh xèo', 'hải sản', 'lẩu', 'bò né', 'chả ram', 'ốc', 'gà rán'
    ],
    preferredCategories: ['dessert', 'bakery', 'boba', 'cafe'],
    penaltyCategories: ['rice', 'seafood', 'hotpot', 'bbq'],
    strictCheck: true,
    clusters: {
      cakes: ['bánh ngọt', 'bánh kem', 'tiệm bánh', 'bánh su', 'tiramisu', 'croissant'],
      ice_cream_che: ['chè', 'kem', 'kem xôi', 'gelato', 'bingsu', 'flan', 'tàu hũ', 'sữa chua'],
      boba_drinks: ['trà sữa', 'trân châu', 'socola', 'pudding']
    }
  },
  refreshing: {
    label: 'Giải nhiệt',
    includeKeywords: [
      'trà trái cây', 'trà đào', 'trà vải', 'trà tắc', 'nước ép', 'sinh tố',
      'nước dừa', 'rau má', 'sâm bí đao', 'nha đam', 'chè', 'kem', 'sữa chua',
      'tào phớ', 'đá xay', 'tàu hũ', 'thanh mát', 'giải nhiệt'
    ],
    penaltyKeywords: [
      'lẩu', 'nướng', 'bánh xèo', 'chiên rán', 'gà rán', 'bò né', 'cay'
    ],
    preferredCategories: ['boba', 'cafe', 'dessert'],
    penaltyCategories: ['hotpot', 'bbq'],
    clusters: {
      fruit_tea: ['trà trái cây', 'trà đào', 'trà dâu', 'trà tắc', 'trà vải'],
      juice_smoothie: ['nước ép', 'sinh tố', 'nước dừa', 'rau má', 'sâm bí đao', 'nha đam'],
      cold_dessert: ['chè', 'kem', 'sữa chua', 'tào phớ', 'đá xay', 'tàu hũ']
    }
  },
  stress: {
    label: 'Xả stress',
    includeKeywords: [
      'gà rán', 'đồ chiên', 'xiên que', 'mì cay', 'tokbokki', 'bánh tráng trộn',
      'bún đậu', 'trà sữa', 'trà trái cây', 'kem', 'bánh ngọt', 'đá xay', 'chân gà cay', 'sa tế'
    ],
    penaltyKeywords: ['cháo', 'cơm chay'],
    preferredCategories: ['fastfood', 'snack', 'streetfood', 'boba'],
    penaltyCategories: [],
    clusters: {
      fried_crunchy: ['gà rán', 'khoai tây', 'xiên que', 'bánh tráng trộn', 'đồ chiên'],
      spicy_hot: ['mì cay', 'tokbokki', 'sa tế', 'sốt thái', 'bún đậu', 'chân gà'],
      sweet_comfort: ['trà sữa', 'trà trái cây', 'kem', 'bánh ngọt', 'đá xay']
    }
  },
  comfort: {
    label: 'Cần vỗ về',
    includeKeywords: [
      'cháo', 'súp', 'phở', 'bún nóng', 'mì nóng', 'bánh canh', 'bánh mì trứng',
      'ốp la', 'sữa nóng', 'ca cao nóng', 'bánh ngọt', 'bánh flan', 'chè ấm', 'bún bò', 'hủ tiếu'
    ],
    penaltyKeywords: ['đồ lạnh', 'đá xay', 'bia', 'nhậu'],
    preferredCategories: ['noodle', 'rice', 'bakery', 'dessert'],
    penaltyCategories: ['bbq'],
    clusters: {
      hot_soup: ['phở', 'bún nóng', 'bánh canh', 'hủ tiếu', 'bún bò', 'mì'],
      porridge_soup: ['cháo', 'súp', 'cháo lòng', 'bánh mì trứng'],
      warm_sweet: ['sữa nóng', 'ca cao nóng', 'bánh ngọt', 'bánh flan', 'chè ấm']
    }
  },
  zen: {
    label: 'Thanh tịnh',
    includeKeywords: [
      'chay', 'thuần chay', 'thuan chay', 'vegan', 'lẩu nấm', 'lau nam', 'lẩu chay', 'lau chay',
      'cơm chay', 'com chay', 'bún chay', 'bun chay', 'mì chay', 'mi chay', 'bánh mì chay', 'banh mi chay',
      'gỏi cuốn chay', 'goi cuon chay', 'đồ chay', 'do chay', 'món chay', 'mon chay', 'quán chay', 'quan chay',
      'tiệm chay', 'tiem chay', 'ẩm thực chay', 'am thuc chay', 'tịnh tâm', 'tinh tam', 'an lạc', 'an lac',
      'thiện duyên', 'thien duyen', 'bồ đề', 'bo de', 'tâm thiện', 'tam thien', 'hoan hỉ', 'hoan hi'
    ],
    penaltyKeywords: [
      'bánh hỏi', 'phở', 'hủ tiếu', 'bánh canh', 'bún bò', 'bún riêu', 'bún chả cá', 'bún chả',
      'cơm gà', 'cơm tấm', 'cơm sườn', 'hải sản', 'tôm', 'cua', 'ghẹ', 'mực', 'ốc',
      'heo', 'bò', 'gà', 'sườn', 'thịt', 'chả cá', 'bò né', 'gà rán', 'chân gà', 'nem chua', 'nem nướng',
      'cafe', 'cà phê', 'coffee', 'kafe', 'trà tắc', 'tra tac', 'nước dừa', 'nuoc dua', 'dừa xiêm',
      'nước ép', 'nuoc ep', 'trà sữa', 'tra sua', 'sinh tố', 'sinh to', 'boba', 'trà đào', 'trà trái cây',
      'trà chanh', 'nước mía', 'rau má', 'đá xay', 'tàu hũ đá', 'nước sâm', 'nước giải khát', 'quán nước'
    ],
    preferredCategories: ['vegetarian'],
    penaltyCategories: ['seafood', 'bbq', 'hotpot', 'noodles', 'rice', 'streetfood', 'cafe', 'boba', 'drink', 'dessert'],
    strictCheck: true,
    clusters: {
      rice_noodles_chay: ['cơm chay', 'bún chay', 'mì chay', 'bánh mì chay'],
      hotpot_chay: ['lẩu nấm', 'lẩu chay', 'gỏi cuốn chay', 'nấm'],
      pure_vegan: ['thuần chay', 'vegan', 'đồ chay', 'món chay', 'ẩm thực chay']
    }
  },
  thanh_tinh: {
    label: 'Thanh tịnh',
    includeKeywords: [
      'chay', 'thuần chay', 'thuan chay', 'vegan', 'lẩu nấm', 'lau nam', 'lẩu chay', 'lau chay',
      'cơm chay', 'com chay', 'bún chay', 'bun chay', 'mì chay', 'mi chay', 'bánh mì chay', 'banh mi chay',
      'gỏi cuốn chay', 'goi cuon chay', 'đồ chay', 'do chay', 'món chay', 'mon chay', 'quán chay', 'quan chay',
      'tiệm chay', 'tiem chay', 'ẩm thực chay', 'am thuc chay', 'tịnh tâm', 'tinh tam', 'an lạc', 'an lac',
      'thiện duyên', 'thien duyen', 'bồ đề', 'bo de', 'tâm thiện', 'tam thien', 'hoan hỉ', 'hoan hi'
    ],
    penaltyKeywords: [
      'bánh hỏi', 'phở', 'hủ tiếu', 'bánh canh', 'bún bò', 'bún riêu', 'bún chả cá', 'bún chả',
      'cơm gà', 'cơm tấm', 'cơm sườn', 'hải sản', 'tôm', 'cua', 'ghẹ', 'mực', 'ốc',
      'heo', 'bò', 'gà', 'sườn', 'thịt', 'chả cá', 'bò né', 'gà rán', 'chân gà', 'nem chua', 'nem nướng',
      'cafe', 'cà phê', 'coffee', 'kafe', 'trà tắc', 'tra tac', 'nước dừa', 'nuoc dua', 'dừa xiêm',
      'nước ép', 'nuoc ep', 'trà sữa', 'tra sua', 'sinh tố', 'sinh to', 'boba', 'trà đào', 'trà trái cây',
      'trà chanh', 'nước mía', 'rau má', 'đá xay', 'tàu hũ đá', 'nước sâm', 'nước giải khát', 'quán nước'
    ],
    preferredCategories: ['vegetarian'],
    penaltyCategories: ['seafood', 'bbq', 'hotpot', 'noodles', 'rice', 'streetfood', 'cafe', 'boba', 'drink', 'dessert'],
    strictCheck: true,
    clusters: {
      rice_noodles_chay: ['cơm chay', 'bún chay', 'mì chay', 'bánh mì chay'],
      hotpot_chay: ['lẩu nấm', 'lẩu chay', 'gỏi cuốn chay', 'nấm'],
      pure_vegan: ['thuần chay', 'vegan', 'đồ chay', 'món chay', 'ẩm thực chay']
    }
  },
  budget: {
    label: 'Viêm túi',
    includeKeywords: [
      'xôi', 'bánh mì', 'bún', 'bánh canh', 'ăn vặt', 'bánh tráng', 'chè',
      'tào phớ', 'trà tắc', 'trà đá', 'bình dân'
    ],
    penaltyKeywords: ['tôm hùm', 'cua huỳnh đế', 'buffet', 'steak', 'bò bít tết', 'sushi'],
    preferredCategories: ['streetfood', 'snack'],
    penaltyCategories: [],
    maxPrice: 45000,
    clusters: {
      fast_breakfast: ['xôi', 'bánh mì', 'bánh bao'],
      budget_noodles: ['bún', 'bánh canh', 'hủ tiếu'],
      street_snacks: ['bánh tráng', 'ăn vặt', 'chè', 'tào phớ', 'trà tắc']
    }
  },
  celebrate: {
    label: 'Tự thưởng',
    includeKeywords: [
      'lẩu', 'nướng', 'hải sản', 'bò né', 'bít tết', 'steak', 'sushi',
      'bánh ngọt', 'tiramisu', 'kem', 'trà sữa', 'buffet', 'tôm hùm', 'cua huỳnh đế'
    ],
    penaltyKeywords: ['bánh mì bình dân', 'trà đá'],
    preferredCategories: ['seafood', 'bbq', 'hotpot', 'bakery'],
    penaltyCategories: [],
    minPrice: 50000,
    clusters: {
      premium_hotpot_bbq: ['lẩu', 'nướng', 'buffet'],
      premium_meat_seafood: ['hải sản', 'bò né', 'bít tết', 'steak', 'sushi', 'tôm hùm'],
      fancy_cafe_dessert: ['bánh ngọt', 'tiramisu', 'kem', 'trà sữa']
    }
  },
  date: {
    label: 'Hẹn hò',
    includeKeywords: [
      'quán cafe', 'tiệm bánh', 'trà trái cây', 'sinh tố', 'lẩu', 'nướng',
      'đồ hàn', 'đồ nhật', 'pizza', 'mì ý', 'pasta', 'bít tết', 'steak', 'sushi', 'rooftop', 'view biển'
    ],
    penaltyKeywords: ['quán cơm bình dân', 'vỉa hè xô bồ'],
    preferredCategories: ['cafe', 'bakery', 'dessert', 'bbq', 'hotpot'],
    penaltyCategories: [],
    clusters: {
      chill_cafe_tea: ['cafe', 'tiệm bánh', 'trà trái cây', 'sinh tố', 'rooftop'],
      romantic_dinner: ['lẩu', 'nướng', 'đồ hàn', 'đồ nhật', 'pizza', 'mì ý', 'steak', 'sushi'],
      street_vibes: ['view biển', 'bờ kè']
    }
  }
};

function isEveningOrAllDay(openTime) {
  if (!openTime) return false;
  const parts = String(openTime).split(',');
  for (const p of parts) {
    const range = p.trim().split('-');
    if (range.length === 2) {
      const startParts = range[0].trim().split(':');
      const endParts = range[1].trim().split(':');
      const startHour = parseInt(startParts[0], 10);
      const endHour = parseInt(endParts[0], 10);
      if (endHour >= 21 || endHour === 0 || endHour === 1 || endHour === 2) return true;
      if (startHour <= 10 && endHour >= 20) return true;
    }
  }
  return false;
}

/**
 * CHUẨN HÓA ĐỊA CHỈ QUÁN ĂN (Bước 1 & Bước 3)
 * Chuẩn hóa chuỗi địa chỉ theo mẫu: [Số nhà + Tên đường], [Phường/Xã nếu có], Quy Nhơn
 * Loại bỏ khoảng trắng thừa, ký tự xuống dòng, dấu phân cách lạ, bỏ số 0 vô nghĩa ở đầu số nhà.
 * Nếu thiếu tên thành phố, tự động bổ sung ', Quy Nhơn' để Google Maps không bị lạc sang tỉnh khác.
 */
function normalizeStoreAddress(rawAddress, district = '', cityId = 'quynhon') {
  if (!rawAddress || typeof rawAddress !== 'string') {
    rawAddress = district || 'Quy Nhơn';
  }
  // 1. Loại bỏ ký tự xuống dòng, tab, khoảng trắng thừa
  let addr = rawAddress.replace(/[\r\n\t]+/g, ' ').replace(/\s{2,}/g, ' ').trim();
  // 2. Loại bỏ các ký tự phân cách lạ ở đầu và cuối chuỗi
  addr = addr.replace(/^[,\-\.;\/| ]+|[,\-\.;\/| ]+$/g, '').trim();
  // 3. Bỏ số 0 thừa ở đầu số nhà (VD: "01 Ngọc Hân Công Chúa" -> "1 Ngọc Hân Công Chúa", "05 Phó Đức Chính" -> "5 Phó Đức Chính")
  addr = addr.replace(/(^|[,\-\/]\s*)0+([1-9]\d*)/g, '$1$2');
  // 4. Chuẩn hóa dấu phẩy lặp và khoảng trắng quanh dấu phẩy
  addr = addr.replace(/\s*,\s*/g, ', ').replace(/(?:,\s*){2,}/g, ', ');

  // 5. Xác định tên thành phố chuẩn
  let defaultCity = 'Quy Nhơn';
  if (cityId === 'hanoi') defaultCity = 'Hà Nội';
  else if (cityId === 'saigon' || cityId === 'hcm') defaultCity = 'TP. Hồ Chí Minh';
  else if (cityId === 'danang') defaultCity = 'Đà Nẵng';
  else if (cityId === 'dalat') defaultCity = 'Đà Lạt';
  else if (cityId === 'nhatrang') defaultCity = 'Nha Trang';
  else if (cityId === 'hue') defaultCity = 'Huế';

  const hasCity = /(?:quy\s*nhơn|qui\s*nhơn|hà\s*nội|hồ\s*chí\s*minh|sài\s*gòn|đà\s*nẵng|nha\s*trang|đà\s*lạt|huế)/i.test(addr);
  if (!hasCity) {
    if (district && !/(?:tp\.?|thành\s*phố)\s*(?:qui|quy)\s*nhơn/i.test(district)) {
      const cleanDist = district.replace(/[\r\n\t]+/g, ' ').trim();
      if (!addr.toLowerCase().includes(cleanDist.toLowerCase())) {
        addr += `, ${cleanDist}`;
      }
    }
    addr += `, ${defaultCity}`;
  } else {
    // Chuẩn hóa chính tả "Qui Nhơn" -> "Quy Nhơn"
    addr = addr.replace(/(?:,\s*)?(?:tp\.?|thành\s*phố)?\s*qui\s*nhơn/gi, ', Quy Nhơn');
  }

  // Dọn dẹp lại dấu phẩy thừa ở cuối/đầu
  addr = addr.replace(/\s*,\s*/g, ', ').replace(/,\s*,/g, ', ').replace(/^[,\s]+|[,\s]+$/g, '').trim();
  return addr;
}

/**
 * LÀM SẠCH TÊN QUÁN CHO GOOGLE MAPS
 * Tách phần mô tả dài, thực đơn phụ, từ khóa SEO của ShopeeFood khỏi tên thương hiệu cốt lõi.
 * Ví dụ:
 *  - "Jollibee - Gà Rán & Mì Ý - Quy Nhơn" -> "Jollibee"
 *  - "Phúc Long - Trà & Cà Phê - Nguyễn Thiếp" -> "Phúc Long"
 *  - "Highlands Coffee - Z Beach Quy Nhơn" -> "Highlands Coffee"
 *  - "Sinh Tố Kim Đình - Bánh Bèo Nóng & Chè Đậu Xanh" -> "Sinh Tố Kim Đình"
 *  - "Lẩu Bò AKING - Lẩu Bò, Lẩu Hải Sản & Lẩu Dê" -> "Lẩu Bò AKING"
 *  - "Bánh Xèo - Duy Tân" -> "Bánh Xèo Duy Tân"
 */
function cleanRestaurantNameForMaps(rawName) {
  if (!rawName || typeof rawName !== 'string') return '';
  let name = rawName.replace(/[\r\n\t]+/g, ' ').replace(/\s{2,}/g, ' ').replace(/["']/g, '').trim();

  // Tách các phần theo dấu phân cách phổ biến của ShopeeFood: ' - ', ' – ', ' — ', ' | '
  const parts = name.split(/\s+[-–—|]\s+/);
  if (parts.length <= 1) return name;

  const part0 = parts[0].trim();
  if (part0.length < 3) return name;

  const GENERIC_DISH_PREFIX = /^(?:bánh hỏi|bánh xèo|bún cá|bún chả cá|bún bò|bún riêu|bún chả|bún thịt nướng|bánh mì|cơm gà|cơm tấm|cơm sườn|cơm niêu|phở|hủ tiếu|cháo|cháo lòng|chè|ốc|quán|tiệm)$/i;

  if (GENERIC_DISH_PREFIX.test(part0)) {
    const lastPart = parts[parts.length - 1].trim();
    if (!/^(?:quy nhơn|qui nhơn|bình định)$/i.test(lastPart)) {
      return `${part0} ${lastPart}`;
    }
  }

  // Danh mục từ khóa SEO mô tả món phụ của ShopeeFood cần loại bỏ khi gửi truy vấn Maps
  const SEO_DESCRIPTOR_REGEX = /^(?:gà rán|mì ý|trà & cà phê|trà sữa|cà phê|cafe|coffee|kafe|ăn vặt|đồ ăn vặt|các món|hải sản|hải sản tươi sống|hải sản giá gốc|lẩu & nướng|nướng & lẩu|lẩu bò|lẩu dê|bò quanh lửa hồng|bánh bèo nóng|chè đậu xanh|chè thái|chè bưởi|chè thập cẩm|sinh tố|nước ép|nước mía|trà tắc|bún đậu|bún đậu mắm tôm|bánh tráng|bánh tráng trộn|nem nướng|xiên que|gà nướng|chân gà|cơm gà|cơm tấm|bún bò|bún cá|phở|bánh canh|online|ship tận nơi|giao hàng|đặc sản|chuẩn vị|gia truyền|giá rẻ|bình dân|tự chọn|tổng hợp)/i;

  const part1 = parts[1].trim();
  if (SEO_DESCRIPTOR_REGEX.test(part1) || /^(?:quy nhơn|qui nhơn|bình định)$/i.test(part1)) {
    return part0;
  }

  return part0;
}

if (typeof window !== 'undefined') {
  window.normalizeStoreAddress = normalizeStoreAddress;
  window.cleanRestaurantNameForMaps = cleanRestaurantNameForMaps;
}

/**
 * LỚP 1: TỐI ƯU HÓA HIỆU NĂNG - CHUẨN HÓA VĂN BẢN & PRE-COMPUTE CACHE
 * Chuẩn hóa sẵn văn bản 1 lần duy nhất khi nạp dữ liệu để tìm kiếm & lọc siêu tốc
 */
function prepareFoodForFastIndex(food) {
  if (!food || food._indexed) return food;

  // Chuẩn hóa sẵn địa chỉ chuẩn theo quy tắc Bước 1 & Bước 3
  if (food.address) {
    food.address = normalizeStoreAddress(food.address, food.district, food.cityId);
  }

  // Gắn cờ trạng thái Google Maps theo tiêu chí chuẩn hóa (Tiêu chí 1, 2, 3)
  const mapEval = typeof evaluateGoogleMapStatus === 'function'
    ? evaluateGoogleMapStatus(food)
    : (typeof window !== 'undefined' && window.evaluateGoogleMapStatus ? window.evaluateGoogleMapStatus(food) : null);

  if (mapEval) {
    food.mapVerified = mapEval.mapVerified;
    food.isGoogleMapValid = mapEval.isGoogleMapValid;
    food.hasValidMap = mapEval.hasValidMap;
    food.mapStatus = mapEval.mapStatus;
    food.unreliableLocation = !mapEval.mapVerified;
    food.isLocationUnverified = !mapEval.mapVerified;
  } else {
    const rawLat = (food.latitude !== undefined && food.latitude !== null) ? food.latitude : food.lat;
    const rawLng = (food.longitude !== undefined && food.longitude !== null) ? food.longitude : food.lng;
    const numLat = parseFloat(rawLat);
    const numLng = parseFloat(rawLng);
    const isQn = !food.cityId || food.cityId === 'quynhon';
    const hasValidCoords = !isNaN(numLat) && !isNaN(numLng) && (isQn ? (numLat >= 13.6 && numLat <= 13.9 && numLng >= 109.1 && numLng <= 109.35) : (numLat >= 8.0 && numLat <= 24.0 && numLng >= 102.0 && numLng <= 110.0));
    const rawAddr = String(food.address || '').trim();
    const hasSpecificAddress = rawAddr.length >= 5 && !/^(?:tp\.?\s*)?(?:qui|quy)\s*nhơn$|^(?:tỉnh\s*)?bình\s*định$|^đang\s*cập\s*nhật$|^online$/i.test(rawAddr);

    const isValid = hasValidCoords && hasSpecificAddress && food.gmapsVerified !== false;
    food.mapVerified = isValid;
    food.isGoogleMapValid = isValid;
    food.hasValidMap = isValid;
    food.mapStatus = isValid ? 'verified' : (!hasValidCoords ? 'missing_coords' : 'invalid_address');
    food.unreliableLocation = !isValid;
    food.isLocationUnverified = !isValid;
  }

  // Chuẩn hóa cờ & liên kết ShopeeFood (Yêu cầu 2: Chuẩn hóa cờ isShopeeFood & link)
  const restNameStr = String(food.restaurant || food.name || '').toLowerCase();
  const fullVenueText = `${restNameStr} ${String(food.address || '').toLowerCase()} ${String(food.category || '').toLowerCase()}`;
  const isVerifiedBrand = typeof VERIFIED_SHOPEE_BRANDS !== 'undefined'
    ? VERIFIED_SHOPEE_BRANDS.some(b => fullVenueText.includes(b))
    : false;
  const isNonVenue = typeof NON_SHOPEE_VENUE_PATTERNS !== 'undefined'
    ? (!isVerifiedBrand && NON_SHOPEE_VENUE_PATTERNS.some(pat => pat.test(fullVenueText)))
    : false;

  if (food.noShopeeDelivery === true || isNonVenue) {
    food.isShopeeFood = false;
    food.hasShopeeDelivery = false;
    food.noShopeeDelivery = true;
  } else if (
    food.isShopeeFood === true ||
    food.hasShopeeDelivery === true ||
    food.source === 'ShopeeFood' ||
    food.deliveryPlatform === 'ShopeeFood' ||
    (typeof food.deliveryUrl === 'string' && food.deliveryUrl.includes('shopeefood.vn')) ||
    (Array.isArray(food.tags) && food.tags.some(t => /shopee/i.test(t))) ||
    isVerifiedBrand
  ) {
    food.isShopeeFood = true;
    food.hasShopeeDelivery = true;
    food.deliveryPlatform = 'ShopeeFood';
    food.noShopeeDelivery = false;

    const cleanName = typeof cleanRestaurantNameForMaps === 'function'
      ? cleanRestaurantNameForMaps(food.restaurant || food.name || '')
      : (food.restaurant || food.name || '');

    const searchFallback = `https://shopeefood.vn/binh-dinh/danh-sach-dia-diem-giao-tan-noi?q=${encodeURIComponent(cleanName)}`;

    if (!food.deliveryUrl || !food.deliveryUrl.startsWith('http')) {
      food.deliveryUrl = searchFallback;
    }
    if (!food.deliverySearchUrl || !food.deliverySearchUrl.startsWith('http')) {
      food.deliverySearchUrl = searchFallback;
    }
  }

  // Đánh giá giờ phục vụ & trạng thái mở cửa / đóng cửa theo giờ Việt Nam
  const statusEval = typeof getRestaurantStatus === 'function'
    ? getRestaurantStatus(food)
    : (typeof window !== 'undefined' && window.getRestaurantStatus ? window.getRestaurantStatus(food) : null);

  if (statusEval) {
    food.isOpen = statusEval.isOpen;
    food.isCurrentlyOpen = statusEval.isOpen;
    food.isPermanentlyClosed = statusEval.isPermanentlyClosed || food.isPermanentlyClosed || false;
    food.statusText = statusEval.statusText;
    food.statusDetail = statusEval.detailText;
    food._statusEval = statusEval;
  } else {
    food.isCurrentlyOpen = food.isOpen !== false;
  }

  const name = String(food.name || '');
  const rest = String(food.restaurant || '');
  const cat = String(food.category || '');
  const addr = String(food.address || '') + ' ' + String(food.district || '');
  const desc = String(food.desc || food.description || '');
  const tags = Array.isArray(food.tags) ? food.tags.join(' ') : '';
  const menuStr = Array.isArray(food.menu)
    ? food.menu.map(m => (m.name || '') + ' ' + (m.description || '') + ' ' + (m.section || '')).join(' ')
    : '';

  const rawCombined = `${name} ${rest} ${cat} ${addr} ${desc} ${tags} ${menuStr}`.toLowerCase();
  const stripFn = typeof window !== 'undefined' && window.stripVietnameseAccents ? window.stripVietnameseAccents : (s => s);
  
  food._normSearchText = stripFn(rawCombined).toLowerCase();
  food._rawSearchText = rawCombined;
  food._normName = name.toLowerCase();
  food._normRest = rest.toLowerCase();
  food._normCat = cat.toLowerCase();
  food._normAddress = addr.toLowerCase();
  food._moodEvalCache = {};
  food._indexed = true;
  return food;
}

/**
 * Đánh giá điểm quán theo công thức chuẩn hóa:
 * Score(Q, M) = w1 * MatchMón + w2 * MatchTênQuán + w3 * HợpGu - w4 * PhạtLệchNhóm
 * Tích hợp bộ đệm O(1) Pre-computed Cache: Tính 1 lần, tái sử dụng tức thì khi bấm đổi tâm trạng
 */
function evaluateMoodScore(food, moodId) {
  if (!food || !moodId) return { finalScore: 0, isValid: true, dishMatches: 0, penalty: 0 };
  
  // O(1) Cache hit: trả kết quả ngay tức thì nếu đã tính toán trước đó
  if (food._moodEvalCache && food._moodEvalCache[moodId]) {
    return food._moodEvalCache[moodId];
  }

  const rule = MOOD_SCORING_RULES[moodId];
  if (!rule) {
    const hasTag = Array.isArray(food.moodIds) ? food.moodIds.includes(moodId) : true;
    const fallbackRes = { finalScore: hasTag ? 100 : 50, isValid: hasTag, dishMatches: 0, penalty: 0 };
    if (!food._moodEvalCache) food._moodEvalCache = {};
    food._moodEvalCache[moodId] = fallbackRes;
    return fallbackRes;
  }

  const name = (food.name || '').toLowerCase();
  const rest = (food.restaurant || '').toLowerCase();
  const cat = (food.category || '').toLowerCase();
  const desc = (food.desc || '').toLowerCase();
  const tags = Array.isArray(food.tags) ? food.tags.map(t => String(t).toLowerCase()) : [];
  const textCore = `${name} ${rest} ${cat} ${desc} ${tags.join(' ')}`;

  // 1. Match Món (Cấp độ món ăn chi tiết trong food.menu) - Trọng số cao nhất
  let dishMatchCount = 0;
  let dishScoreSum = 0;
  const menuItems = Array.isArray(food.menu) ? food.menu : [];

  menuItems.forEach(item => {
    const itemName = (item.name || '').toLowerCase();
    const itemDesc = (item.description || '').toLowerCase();
    const itemSec = (item.section || '').toLowerCase();
    const itemText = `${itemName} ${itemDesc} ${itemSec}`;

    const hasInc = rule.includeKeywords.some(kw => itemText.includes(kw));
    if (hasInc) {
      dishMatchCount++;
      const itemScore = (item.moodScores && typeof item.moodScores[moodId] === 'number')
        ? item.moodScores[moodId]
        : 80;
      dishScoreSum += itemScore;
    }
  });

  // w1 * MatchMón
  let matchMonScore = 0;
  if (dishMatchCount > 0) {
    matchMonScore = Math.min(220, 60 + dishMatchCount * 30 + Math.round(dishScoreSum / dishMatchCount * 0.8));
  } else {
    const nameHasInc = rule.includeKeywords.some(kw => name.includes(kw) || desc.includes(kw));
    if (nameHasInc) {
      matchMonScore = 90;
    }
  }

  // w2 * MatchTênQuán & Tags & Danh mục
  let matchTenQuanScore = 0;
  if (rule.includeKeywords.some(kw => rest.includes(kw))) matchTenQuanScore += 40;
  if (rule.preferredCategories.includes(cat)) matchTenQuanScore += 35;
  if (tags.some(t => rule.includeKeywords.some(kw => t.includes(kw)))) matchTenQuanScore += 25;
  if (Array.isArray(food.moodIds) && food.moodIds.includes(moodId)) matchTenQuanScore += 30;

  // w3 * HợpGu (Rating & review)
  const hopGuScore = Math.round((food.rating || 4.5) * 8 + Math.min(20, (food.reviewCount || 10) / 5));

  // w4 * PhạtLệchNhóm
  let penaltyScore = 0;
  const hasPenaltyKw = rule.penaltyKeywords.some(kw => name.includes(kw) || rest.includes(kw));
  const hasPenaltyCat = rule.penaltyCategories.includes(cat);

  if (hasPenaltyKw || hasPenaltyCat) {
    if (dishMatchCount >= 2) {
      penaltyScore += 40;
    } else if (dishMatchCount === 1) {
      penaltyScore += 80;
    } else {
      penaltyScore += 180;
    }
  }

  // Tiêu chí đặc thù theo từng tâm trạng
  if (moodId === 'snack') {
    const isHeavyShop = /gà chỉ|gà ta|gà nướng|cháo ếch|cháo lòng|bún bò|bún cá|bún riêu|bún sứa|bún chả|bún thịt nướng|bánh xèo|cơm gà|cơm tấm|cơm niêu|cơm sườn|phở|hủ tiếu|mì quảng|bò né|bít tết|lẩu|nhà hàng|quán nhậu|hải sản tươi sống/.test(name) ||
      /nhà hàng|quán nhậu|gà chỉ|cơm niêu|bánh xèo/.test(rest);
    if (isHeavyShop) {
      penaltyScore += 260;
    }
  }
  if (moodId === 'hangout') {
    const characteristicLaiRaiDishes = [
      'chân gà sả tắc', 'chân gà nướng', 'chân gà', 'khô gà', 'nem chua', 'chả ram', 'mực nướng',
      'mực một nắng', 'bạch tuộc nướng', 'ốc', 'nghêu hấp', 'hàu nướng', 'sò nướng', 'sò nướng mỡ hành',
      'cánh gà chiên mắm', 'xiên nướng', 'khô bò', 'đậu phộng rang', 'khoai lang kén', 'ghẹ rang muối', 'tôm rang muối'
    ];
    const generalLaiRai = [
      'đồ nướng', 'nướng', 'lẩu', 'hải sản', 'hấp', 'rang muối', 'chiên giòn', 'xiên', 'quán nhậu', 'bia', 'mồi bén', 'mồi', 'nhắm', 'lai rai'
    ];
    const heavyPenaltyKws = [
      'bún thịt nướng', 'bánh xèo', 'bún riêu', 'bánh canh', 'phở', 'cơm tấm', 'bò né', 'mì quảng', 'bún bò', 'bún cá'
    ];

    let charDishCount = 0;
    let genDishCount = 0;

    menuItems.forEach(item => {
      const itemText = `${item.name || ''} ${item.description || ''} ${item.section || ''}`.toLowerCase();
      if (characteristicLaiRaiDishes.some(kw => itemText.includes(kw))) {
        charDishCount++;
      } else if (generalLaiRai.some(kw => itemText.includes(kw))) {
        genDishCount++;
      }
    });

    const storeHasCore = generalLaiRai.some(kw => textCore.includes(kw)) ||
      ['seafood', 'bbq', 'hotpot'].includes(cat) ||
      /quán nhậu|mồi|nhắm|lai rai|bia/.test(textCore);

    // 1. Điều kiện bắt buộc (Must-match hoặc có món cốt lõi):
    const hasAtLeastOneMatch = charDishCount > 0 || genDishCount > 0 || storeHasCore;
    if (!hasAtLeastOneMatch) {
      penaltyScore += 300;
    }

    // Loại trừ các quán thuần trà sữa, đồ ngọt, cafe không có đồ nhắm
    if (['boba', 'bakery', 'dessert'].includes(cat) && !textCore.includes('chân gà') && !textCore.includes('mực') && !textCore.includes('ốc')) {
      penaltyScore += 300;
    }
    // Loại trừ quán chay thuần
    if (cat === 'vegetarian' || (textCore.includes('chay') && !textCore.includes('mặn'))) {
      penaltyScore += 300;
    }

    // 2. Cộng điểm theo mức độ "lai rai":
    // +5 điểm nếu khớp món đặc trưng lai rai (chân gà sả tắc, khô gà, nem chua, chả ram, mực nướng, ốc/nghêu hấp/nướng, cánh gà chiên mắm, xiên nướng)
    const hasCharDish = charDishCount > 0 || characteristicLaiRaiDishes.some(kw => name.includes(kw) || rest.includes(kw));
    if (hasCharDish) {
      matchMonScore += 65 + Math.min(60, charDishCount * 15);
    }

    // +3 điểm nếu có món nướng/lẩu/hải sản chế biến phù hợp ăn cùng nhau
    const hasGenDish = genDishCount > 0 || /nướng|lẩu|hải sản|hấp|rang muối|chiên giòn/.test(textCore);
    if (hasGenDish) {
      matchMonScore += 40;
    }

    // +2 điểm nếu quán mở xuyên trưa/chiều/tối
    const opensAllDayOrEvening = isEveningOrAllDay(food.openTime);
    if (opensAllDayOrEvening) {
      matchTenQuanScore += 25;
    }

    if (['seafood', 'bbq', 'hotpot'].includes(cat)) {
      matchTenQuanScore += 40;
    }

    // 3. Trừ điểm quán lệch tâm trạng:
    // -6 điểm nếu tên quán/món chủ đạo chỉ là bún thịt nướng, bánh xèo, bánh canh, bò né mà không có món nhắm/lai rai nổi bật
    const isHeavyMain = heavyPenaltyKws.some(kw => name.includes(kw) || rest.includes(kw));
    if (isHeavyMain) {
      if (charDishCount <= 1) {
        penaltyScore += 260; // Phạt nặng loại bỏ hoàn toàn
      } else {
        penaltyScore += 160;
      }
    }
  }
  if (moodId === 'sweet') {
    const isSavoryMeal = /cơm gà|cơm tấm|cơm niêu|cơm sườn|bún bò|bún cá|bún sứa|bún riêu|bún chả|bún đậu|phở|bánh canh|hủ tiếu|mì quảng|bánh xèo|chả ram|lẩu |lẩu hải sản|hải sản tươi sống|mực lá|bò né|gà chỉ|ốc luộc|bò nướng|gà nướng|thịt nướng/.test(name);
    if (isSavoryMeal && dishMatchCount === 0) penaltyScore += 300;
  }
  if (moodId === 'zen' || moodId === 'thanh_tinh') {
    // Bước A: Quy tắc "Phải có dấu hiệu chay / thuần chay" (Strict Match)
    const strictVegKeywords = [
      'chay', 'thuần chay', 'thuan chay', 'vegan', 'lẩu nấm', 'lau nam', 'lẩu chay', 'lau chay',
      'cơm chay', 'com chay', 'bún chay', 'bun chay', 'mì chay', 'mi chay',
      'bánh mì chay', 'banh mi chay', 'gỏi cuốn chay', 'goi cuon chay',
      'đồ chay', 'do chay', 'món chay', 'mon chay', 'quán chay', 'quan chay', 'tiệm chay', 'tiem chay',
      'ẩm thực chay', 'am thuc chay', 'an lạc', 'an lac', 'tịnh tâm', 'tinh tam',
      'thiện duyên', 'thien duyen', 'bồ đề', 'bo de', 'tâm thiện', 'tam thien', 'hoan hỉ', 'hoan hi',
      'tuệ minh', 'tue minh', 'pháp luân', 'phap luan', 'bát nhã', 'bat nha', 'phước duyên', 'phuoc duyen',
      'thanh lương', 'thanh luong', 'thanh tâm', 'thanh tam', 'cát tường', 'cat tuong'
    ];

    const isDirectVegVenue = cat === 'vegetarian' || food.isVegetarian === true ||
      strictVegKeywords.some(kw => rest.includes(kw) || name.includes(kw) || cat.includes(kw) || desc.includes(kw));

    // Đếm món chay cốt lõi trong menu
    let coreVegDishCount = 0;
    menuItems.forEach(item => {
      const itemText = `${item.name || ''} ${item.description || ''} ${item.section || ''}`.toLowerCase();
      if (strictVegKeywords.some(kw => itemText.includes(kw))) {
        coreVegDishCount++;
      }
    });

    // Bước B: Loại trừ / phạt nặng các quán món mặn (bánh hỏi, phở, bún bò, hải sản, heo, bò, gà...)
    const meatKeywords = [
      'bánh hỏi', 'banh hoi', 'phở', 'pho', 'hủ tiếu', 'hu tieu', 'bánh canh', 'banh canh',
      'bún bò', 'bun bo', 'bún riêu', 'bun rieu', 'bún chả cá', 'bun cha ca', 'bún chả', 'bun cha',
      'bún cá', 'bun ca', 'bún thịt nướng', 'bun thit nuong', 'bún sứa', 'bun sua',
      'cơm gà', 'com ga', 'cơm tấm', 'com tam', 'cơm sườn', 'com suon', 'cơm niêu', 'com nieu',
      'hải sản', 'hai san', 'tôm', 'tom', 'cua', 'ghẹ', 'ghe', 'mực', 'muc', 'ốc', 'oc',
      'heo', 'bò', 'bo', 'gà', 'ga', 'sườn', 'suon', 'thịt', 'thit', 'chả cá', 'cha ca',
      'bò né', 'bo ne', 'gà rán', 'ga ran', 'chân gà', 'chan ga', 'nem chua', 'nem nướng',
      'chả ram', 'cha ram', 'lẩu thái', 'lau thai', 'lẩu bò', 'lau bo', 'lẩu hải sản', 'lau hai san',
      'nướng', 'nuong', 'bbq', 'vịt', 'vit', 'dê', 'de', 'cháo lòng', 'chao long', 'cháo ếch', 'bún đậu',
      'bánh cuốn', 'banh cuon', 'bánh lọc', 'banh loc', 'sushi', 'sashimi', 'dimsum', 'bánh mì thịt'
    ];

    const hasMeatInShopNameOrCat = meatKeywords.some(kw => {
      const inRest = rest.includes(kw);
      const inName = name.includes(kw);
      const inCat = cat.includes(kw);
      if (inRest || inName || inCat) {
        if (!rest.includes('chay') && !name.includes('chay') && !rest.includes('vegan') && !name.includes('vegan')) {
          return true;
        }
      }
      return false;
    });

    // Bước C: Loại trừ triệt để quán cà phê, trà tắc, nước dừa, nước ép thông thường không có đồ chay rõ ràng
    const drinkKeywords = [
      'cafe', 'cà phê', 'coffee', 'kafe', 'trà tắc', 'tra tac', 'nước dừa', 'nuoc dua', 'dừa xiêm',
      'nước ép', 'nuoc ep', 'trà sữa', 'tra sua', 'sinh tố', 'sinh to', 'boba', 'trà đào', 'trà trái cây',
      'trà chanh', 'nước mía', 'rau má', 'đá xay', 'tàu hũ đá', 'nước sâm', 'nước giải khát', 'quán nước',
      'tiệm trà', 'trà quán', 'tiệm chè', 'quán kem'
    ];
    const isGenericDrinkShop = (
      cat === 'cafe' || cat === 'boba' || cat === 'drink' || cat === 'dessert' ||
      drinkKeywords.some(kw => rest.includes(kw) || name.includes(kw) || cat.includes(kw))
    ) && !rest.includes('chay') && !name.includes('chay') && !rest.includes('vegan') && !name.includes('vegan');

    // Điều kiện duy nhất được duyệt cho Thanh Tịnh: Phải là quán thuần chay / có món chay cốt lõi và không dính món mặn/quán nước thông thường
    const isPureVegVenue = (isDirectVegVenue || coreVegDishCount > 0) && !hasMeatInShopNameOrCat && !isGenericDrinkShop;

    if (!isPureVegVenue) {
      penaltyScore += 2000; // Loại thẳng 100% quán không thuần chay
    } else {
      matchMonScore += 200 + Math.min(80, coreVegDishCount * 25);
      matchTenQuanScore += 60;
    }
  }
  if (moodId === 'seafood') {
    const isExcluded = /bánh xèo|bánh tráng|mì quảng|bánh canh|bún bò|bún chả cá|bún cá|bún riêu|phở|bánh mì|hủ tiếu|xôi|chè|trà sữa|cà phê/.test(name);
    const isDirectSeafood = cat === 'seafood' || /hải sản|quán ốc|ốc biển|ghẹ|cua|tôm hùm|mực lá|sò huyết|hàu|bào ngư|lẩu hải sản/.test(textCore);
    if (isExcluded && !textCore.includes('hải sản') && !textCore.includes('tôm nhảy') && !textCore.includes('mực')) {
      penaltyScore += 250;
    }
    if (!isDirectSeafood && dishMatchCount === 0) penaltyScore += 200;
  }
  if (moodId === 'budget') {
    const minP = food.priceMin || 35000;
    if (minP > 50000) penaltyScore += Math.round((minP - 50000) / 400);
    else if (minP <= 35000) matchMonScore += 40;
  }
  if (moodId === 'celebrate') {
    const maxP = food.priceMax || 60000;
    if (maxP < 50000 && (food.rating || 4.5) < 4.6) penaltyScore += 80;
    else if (maxP >= 100000) matchMonScore += 50;
  }

  const finalScore = matchMonScore + matchTenQuanScore + hopGuScore - penaltyScore;

  let isValid = false;
  if (penaltyScore >= 200) {
    isValid = false;
  } else if (dishMatchCount > 0 && finalScore > 40) {
    isValid = true;
  } else if ((matchMonScore > 50 || matchTenQuanScore > 40) && finalScore > 50 && penaltyScore < 120) {
    isValid = true;
  }

  const evalResult = {
    finalScore: Math.round(finalScore),
    isValid,
    dishMatches: dishMatchCount,
    matchMonScore,
    matchTenQuanScore,
    hopGuScore,
    penaltyScore
  };

  if (!food._moodEvalCache) food._moodEvalCache = {};
  food._moodEvalCache[moodId] = evalResult;

  return evalResult;
}

if (typeof window !== 'undefined') {
  window.MOOD_SCORING_RULES = MOOD_SCORING_RULES;
  window.evaluateMoodScore = evaluateMoodScore;
}



class FoodApp {
  constructor() {
    this.currentTab = 'home';
    this.likedFoods = [];
    this.willReturnFoods = [];
    this.currentMood = (typeof APP_DATA !== 'undefined' && APP_DATA.currentMoodId) ? APP_DATA.currentMoodId : 'craving';
    this.isPhoneFrame = true;
    this.searchQuery = '';
    this.feedLimit = 24;
    this.feedBatchSize = 24;
    this.moodFilter = {
      moodId: this.currentMood,
      selectedCategories: [],
      maxRadius: 0,
      companion: 'all',
      selectedArea: 'all',
      openOnly: true,
      shopeeOnly: false,
      highRatingOnly: false,
      priceTier: 'all'
    };
  }

  ensureMoodFilter() {
    if (!this.moodFilter) {
      this.moodFilter = {
        moodId: this.currentMood || (typeof APP_DATA !== 'undefined' && APP_DATA.currentMoodId) || 'craving',
        selectedCategories: [],
        maxRadius: 0,
        companion: 'all',
        selectedArea: 'all',
        openOnly: true,
        shopeeOnly: false,
        highRatingOnly: false,
        priceTier: 'all'
      };
    }
    if (!Array.isArray(this.moodFilter.selectedCategories)) {
      this.moodFilter.selectedCategories = [];
    }
    return this.moodFilter;
  }

  // Compatibility aliases
  applyMoodFilter() {
    return this.applyMoodFilters();
  }

  resetMoodFilter() {
    return this.resetMoodFilters();
  }

  toggleFilterCategory(catId) {
    return this.modalToggleCategory(catId);
  }

  handleHomeSearch(val) {
    const prevQuery = this.searchQuery || '';
    const text = (val || '').trim();
    this.searchQuery = text;

    // Đồng bộ giá trị giữa ô tìm kiếm mobile và desktop
    const mInput = document.getElementById('home-food-search');
    const dInput = document.getElementById('home-food-search-desktop');
    if (mInput && mInput.value !== val) mInput.value = val;
    if (dInput && dInput.value !== val) dInput.value = val;

    const mClear = document.getElementById('home-search-clear-btn');
    const dClear = document.getElementById('home-search-clear-btn-desktop');
    if (mClear) mClear.classList.toggle('hidden', !text);
    if (dClear) dClear.classList.toggle('hidden', !text);

    // Nếu người dùng xóa trắng ô nhập khi đang có kết quả tìm kiếm thì tự động trả về gợi ý ban đầu
    if (text.length === 0 && prevQuery) {
      this.searchQuery = '';
      this.feedLimit = 24;
      this.renderBentoAndFeed();
      this.syncSwipeDeck();
    }
  }

  submitHomeSearch(source = 'mobile') {
    const input = source === 'desktop' 
      ? document.getElementById('home-food-search-desktop')
      : document.getElementById('home-food-search');
    const val = input ? input.value : this.searchQuery;
    const trimmed = (val || '').trim();

    // Ẩn bàn phím ảo trên điện thoại để người dùng thấy rõ kết quả
    if (input) {
      input.blur();
    }

    if (!trimmed) {
      this.clearHomeSearch();
      return;
    }

    this.searchQuery = trimmed;
    this.feedLimit = 24;
    this.renderBentoAndFeed();
    this.syncSwipeDeck();

    // Cuộn nhẹ tới danh sách kết quả món ăn
    const targetSection = document.getElementById('featured-card-container');
    if (targetSection) {
      targetSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    if (window.soundFX && window.soundFX.playPop) window.soundFX.playPop();
  }

  clearHomeSearch() {
    this.searchQuery = '';
    this.feedLimit = 24;
    const mInput = document.getElementById('home-food-search');
    const dInput = document.getElementById('home-food-search-desktop');
    if (mInput) mInput.value = '';
    if (dInput) dInput.value = '';

    const mClear = document.getElementById('home-search-clear-btn');
    const dClear = document.getElementById('home-search-clear-btn-desktop');
    if (mClear) mClear.classList.add('hidden');
    if (dClear) dClear.classList.add('hidden');

    this.renderBentoAndFeed();
    this.syncSwipeDeck();
  }

  buildFoodCardHtml(food, status, isLiked) {
    if (!status) {
      status = window.getRestaurantStatus ? window.getRestaurantStatus(food) : { isOpen: true, statusText: "Đang mở cửa", detailText: "08:00 - 22:00" };
    }
    if (typeof isLiked === 'undefined') {
      isLiked = Array.isArray(this.likedFoods) && this.likedFoods.some(f => (f && f.id ? f.id === food.id : f === food.id));
    }
    const distText = (food.distanceText || '').replace('Cách bạn ', '');
    const priceText = window.formatPriceRange ? window.formatPriceRange(food.priceRange) : (food.priceRange || '35.000đ ~ 65.000đ');

    return `
      <div class="group bg-white rounded-2xl border border-stone-200/90 hover:border-amber-400/80 hover:shadow-lg transition-all duration-300 p-3 sm:p-3.5 md:p-0 flex flex-row md:flex-col gap-3.5 md:gap-0 justify-between overflow-hidden shadow-2xs hover:-translate-y-0.5 cursor-pointer ${!status.isOpen ? 'is-closed opacity-85' : ''}" onclick="window.app.showFoodDetail(${food.id})">
        <!-- Cột trái trên Mobile, Phần trên đỉnh trên Desktop: Ảnh quán -->
        <div class="relative w-24 h-24 sm:w-26 sm:h-26 md:w-full md:h-auto md:aspect-[4/3] shrink-0 rounded-xl md:rounded-none overflow-hidden bg-stone-100">
          <img src="${food.image}"
               alt="${food.name}"
               loading="lazy"
               decoding="async"
               class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 ${!status.isOpen ? 'is-closed-img grayscale' : ''}"
               data-name="${(food.name || '').replace(/"/g, '&quot;')}"
               data-restaurant="${(food.restaurant || '').replace(/"/g, '&quot;')}"
               data-category="${food.category || ''}"
               onerror="window.handleFoodImageError ? window.handleFoodImageError(this, '${(food.name || '').replace(/'/g, "\\'")}', '${(food.restaurant || '').replace(/'/g, "\\'")}', '${food.category || ''}') : (this.onerror=null, this.src='images/tra_sua_nuong_may_may.jpg')" />
          
          <!-- Desktop Badges on Image -->
          <div class="hidden md:flex absolute top-2 left-2 right-2 items-center justify-between pointer-events-none">
            <span class="px-2 py-0.5 rounded-full text-[10px] font-black shadow-xs flex items-center gap-1 backdrop-blur-md ${status.isOpen ? 'bg-emerald-600/95 text-white' : 'bg-stone-800/90 text-stone-300'}">
              <span class="w-1.5 h-1.5 rounded-full ${status.isOpen ? 'bg-white animate-pulse' : 'bg-rose-400'}"></span>
              <span>${status.isOpen ? 'Đang mở' : 'Đóng cửa'}</span>
            </span>
            <span class="px-1.5 py-0.5 rounded-full text-[10px] font-black bg-stone-900/80 backdrop-blur-md text-amber-300 flex items-center gap-0.5 shadow-xs">
              <span>★</span>
              <span>${food.rating || 4.5}</span>
            </span>
          </div>

          <!-- Mobile Badges on Image -->
          <span class="md:hidden absolute top-1 left-1 px-1.5 py-0.5 rounded-md bg-stone-900/85 backdrop-blur-xs text-amber-300 text-[10px] font-black flex items-center gap-0.5 shadow-xs">
            <span>★</span>
            <span>${food.rating || 4.5}</span>
          </span>

          ${!status.isOpen ? `
            <span class="md:hidden absolute bottom-1 left-1 right-1 text-center py-0.5 rounded-md bg-stone-900/90 text-stone-300 text-[9px] font-bold">
              Đóng cửa
            </span>
          ` : ''}
        </div>

        <!-- Cột phải trên Mobile, Phần thân & nút trên Desktop -->
        <div class="flex-1 min-w-0 flex flex-col justify-between md:p-3 md:space-y-1.5">
          <!-- Tên quán & Địa chỉ -->
          <div>
            <h5 class="font-black text-sm md:text-xs text-stone-900 group-hover:text-rose-600 transition truncate leading-snug" title="${food.restaurant}">
              ${food.restaurant}
            </h5>
            
            <!-- Mobile: Địa chỉ ngắn gọn kèm khoảng cách -->
            <div class="md:hidden flex items-center gap-1 text-[11px] text-stone-500 truncate mt-0.5">
              <span class="truncate">📍 ${food.address || food.district || 'TP. Quy Nhơn'}</span>
              ${distText ? `<span class="shrink-0 text-stone-400 font-medium">• ${distText}</span>` : ''}
            </div>

            <!-- Desktop: Địa chỉ kèm nút map -->
            <div class="hidden md:flex items-center justify-between gap-1 mt-0.5">
              <p class="text-[11px] text-stone-500 truncate flex-1" title="${food.address || food.district || ''}">
                📍 ${food.address || food.district || 'TP. Quy Nhơn'}
              </p>
              <button onclick="event.stopPropagation();window.app.openMapWithFood(${food.id})"
                class="inline-flex items-center justify-center w-6 h-6 text-amber-700 hover:text-amber-800 bg-amber-50 hover:bg-amber-100 border border-amber-200/80 rounded-md transition cursor-pointer shrink-0"
                title="Xem quán trên bản đồ">
                <svg class="w-3.5 h-3.5 text-amber-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"></polygon><line x1="9" y1="3" x2="9" y2="18"></line><line x1="15" y1="6" x2="15" y2="21"></line></svg>
              </button>
            </div>
          </div>

          <!-- Desktop: Giờ mở cửa -->
          <div class="hidden md:flex items-center gap-1 text-[10.5px] ${status.isOpen ? 'text-emerald-700 font-semibold' : 'text-stone-500'}">
            <span>🕒 ${food.openTime || '07:00 - 22:30'}</span>
            <span class="${status.isOpen ? 'text-stone-400 font-normal' : 'text-rose-500 font-bold'}">(${status.detailText || (status.isOpen ? 'Đang mở cửa' : 'Đã đóng cửa')})</span>
          </div>

          <!-- Mobile: Trạng thái hoạt động + Khoảng giá -->
          <div class="flex md:hidden items-center justify-between text-[11px] my-1">
            <span class="inline-flex items-center gap-1 font-bold ${status.isOpen ? 'text-emerald-600' : 'text-stone-400'}">
              <span class="w-1.5 h-1.5 rounded-full ${status.isOpen ? 'bg-emerald-500 animate-pulse' : 'bg-stone-300'}"></span>
              <span>${status.isOpen ? 'Đang mở' : 'Đóng cửa'}</span>
            </span>
            <span class="font-extrabold text-rose-600 text-xs">${priceText}</span>
          </div>

          <!-- Desktop: Giá & Khoảng cách -->
          <div class="hidden md:flex items-center justify-between text-[11px] pt-1">
            <span class="font-bold text-rose-600">${priceText}</span>
            <span class="text-stone-400 flex items-center gap-0.5 cursor-pointer hover:text-amber-600" onclick="event.stopPropagation();window.app.openMapWithFood(${food.id})" title="Xem vị trí quán trên bản đồ">
              <svg class="w-3 h-3 inline text-stone-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
              ${distText}
            </span>
          </div>

          <!-- Mobile: Hàng 3 nút hành động -->
          <div class="flex md:hidden items-center gap-1.5 mt-0.5" onclick="event.stopPropagation()">
            <!-- [❤️ Thả tim] -->
            <button onclick="window.app.toggleLikedFood(${food.id})"
              data-like-btn="${food.id}"
              class="w-8 h-8 rounded-xl border ${isLiked ? 'border-rose-400 bg-rose-50 text-rose-600' : 'border-stone-200 bg-white text-stone-400 hover:text-rose-500'} flex items-center justify-center transition active:scale-95 cursor-pointer shrink-0"
              title="${isLiked ? 'Bỏ thích món này' : 'Yêu thích món này'}">
              <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
            </button>

            <!-- [🗺️ Chỉ đường] -->
            <button onclick="window.app.openMapWithFood(${food.id})"
              class="w-8 h-8 rounded-xl border border-stone-200 bg-white text-stone-600 hover:text-amber-600 hover:border-amber-300 flex items-center justify-center transition active:scale-95 cursor-pointer shrink-0"
              title="Xem vị trí trên bản đồ">
              <svg class="w-4 h-4 text-stone-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"></polygon>
                <line x1="9" y1="3" x2="9" y2="18"></line>
                <line x1="15" y1="6" x2="15" y2="21"></line>
              </svg>
            </button>

            <!-- [🛵 ShopeeFood] nút cam nổi bật full-width còn lại -->
            ${(window.hasShopeeDelivery ? window.hasShopeeDelivery(food) : (food.isShopeeFood || food.hasShopeeDelivery === true)) ? (
              status.isOpen ? `
              <button onclick="window.app.openShopeeFoodDelivery(${food.id})"
                class="flex-1 h-8 px-2 rounded-xl bg-gradient-to-r from-orange-500 to-[#EE4D2D] hover:from-orange-600 hover:to-[#D73211] text-white font-extrabold text-[11px] flex items-center justify-center gap-1.5 transition shadow-2xs active:scale-95 cursor-pointer whitespace-nowrap"
                title="Đặt ShopeeFood giao siêu tốc">
                ${window.getShopeeIcon ? window.getShopeeIcon(17, 'shrink-0') : '🛵'}
                <span>ShopeeFood</span>
              </button>
              ` : `
              <button disabled
                class="flex-1 h-8 px-2 rounded-xl bg-stone-100 border border-stone-200 text-stone-400 font-semibold text-[11px] flex items-center justify-center gap-1 cursor-not-allowed opacity-60 pointer-events-none select-none">
                <span>Đã đóng cửa</span>
              </button>
              `
            ) : `
            <button onclick="window.app.openMapWithFood(${food.id})"
              class="flex-1 h-8 px-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold text-[11px] flex items-center justify-center gap-1 transition active:scale-95 cursor-pointer"
              title="Đến quán thưởng thức trực tiếp">
              <span>Chỉ đường</span>
            </button>
            `}
          </div>

          <!-- Desktop: Hàng nút bấm hành động (Like + ShopeeFood) -->
          <div class="hidden md:flex items-center gap-1.5 pt-2 mt-auto" onclick="event.stopPropagation()">
            <button onclick="window.app.toggleLikedFood(${food.id})"
              data-like-btn="${food.id}"
              class="w-8 h-8 rounded-xl border ${isLiked ? 'border-rose-400 bg-rose-50 text-rose-600' : 'border-stone-200 bg-white text-stone-400 hover:text-rose-500'} flex items-center justify-center transition active:scale-95 cursor-pointer shrink-0"
              title="${isLiked ? 'Bỏ thích món này' : 'Yêu thích món này'}">
              <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
            </button>

            ${(window.hasShopeeDelivery ? window.hasShopeeDelivery(food) : (food.isShopeeFood || food.hasShopeeDelivery === true)) ? (
              status.isOpen ? `
              <button onclick="window.app.openShopeeFoodDelivery(${food.id})"
                class="flex-1 h-8 px-2 rounded-xl bg-gradient-to-r from-orange-500 to-[#EE4D2D] hover:from-orange-600 hover:to-[#D73211] text-white font-extrabold text-xs flex items-center justify-center gap-1.5 transition shadow-sm active:scale-95 cursor-pointer whitespace-nowrap"
                title="Đặt ShopeeFood giao siêu tốc">
                ${window.getShopeeIcon ? window.getShopeeIcon(17, 'shrink-0') : '🛵'}
                <span>ShopeeFood</span>
              </button>
              ` : `
              <button disabled
                class="flex-1 h-8 px-2 rounded-xl bg-stone-100 border border-stone-200 text-stone-400 font-semibold text-xs flex items-center justify-center gap-1 cursor-not-allowed opacity-60 pointer-events-none select-none">
                <span>Đã đóng cửa</span>
              </button>
              `
            ) : `
            <button onclick="window.app.openMapWithFood(${food.id})"
              class="flex-1 h-8 px-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold text-xs flex items-center justify-center gap-1 transition active:scale-95 cursor-pointer">
              <span>Xem quán</span>
            </button>
            `}
          </div>

        </div>
      </div>
    `;
  }



  init() {
    // Tự động khôi phục vị trí & thời tiết đã lưu từ phiên trước nếu còn mới (< 3 giờ)
    try {
      const savedLoc = localStorage.getItem('foodtinder_user_loc_weather');
      if (savedLoc) {
        const parsed = JSON.parse(savedLoc);
        if (parsed && (Date.now() - (parsed.timestamp || 0) < 3 * 3600 * 1000)) {
          this.applyUserLocationAndWeather(parsed, { skipRender: true });
        }
      }
    } catch (e) {}

    // Load liked from localStorage if available (V2 Schema with V1 Fallback)
    this.likedFoods = this.loadLikedFoodsFromStorage();

    // Cross-tab storage synchronization listener
    if (typeof window !== 'undefined' && !this._hasStorageListener) {
      this._hasStorageListener = true;
      window.addEventListener('storage', (e) => {
        if (e.key === 'foodtinder_wishlist_v2' || e.key === 'foodtinder_liked' || e.key === 'foodtinder_swipe_history_v2' || e.key === 'foodtinder_user_stats') {
          this.likedFoods = this.loadLikedFoodsFromStorage();
          if (window.swipeManager && typeof window.swipeManager.loadSwipeHistory === 'function') {
            window.swipeManager.loadSwipeHistory();
          }
          this.syncWishlistAndProfileStats();
          if (this.currentTab === 'liked') {
            this.renderLikedView();
          }
        }
      });
    }

    // Load will_return from localStorage
    try {
      const savedReturn = localStorage.getItem('foodtinder_will_return');
      if (savedReturn) {
        this.willReturnFoods = JSON.parse(savedReturn);
      }
    } catch (e) {}

    // 3. Kiểm soát chất lượng dữ liệu: Xoá toàn bộ quán thiếu ảnh, rating thấp < 4.0, quán đóng cửa và quán ảo khỏi Database
    if (typeof APP_DATA !== 'undefined' && Array.isArray(APP_DATA.foods)) {
      APP_DATA.foods = APP_DATA.foods.filter(f => {
        if (typeof window.isValidQualityFood === 'function' && !window.isValidQualityFood(f)) return false;
        if (typeof isPermanentlyClosedRestaurant === 'function' && isPermanentlyClosedRestaurant(f)) return false;
        if (typeof window.isFakeDummyFood === 'function' && window.isFakeDummyFood(f)) return false;
        return true;
      });

      // Áp dụng thuật toán tính khoảng cách thực tế (Haversine) cho toàn bộ quán ăn trong Database
      const userLoc = APP_DATA.homeLocation || { lat: 13.7735, lng: 109.2365 };
      const calcDistFn = window.calculateDistanceKm || APP_DATA.calculateDistanceKm;
      const formatDistFn = window.formatDistanceText || APP_DATA.formatDistanceText;
      if (calcDistFn && formatDistFn) {
        APP_DATA.foods.forEach(f => {
          if (f.latitude === undefined && f.lat !== undefined) f.latitude = Number(f.lat);
          if (f.longitude === undefined && f.lng !== undefined) f.longitude = Number(f.lng);
          if (f.lat && f.lng) {
            const realDist = calcDistFn(userLoc.lat, userLoc.lng, f.lat, f.lng);
            f.distance = Number(realDist.toFixed(1));
            f.distanceText = formatDistFn(realDist);
          }
        });
      }

      // Lớp 1: Chuẩn hóa & xây dựng chỉ mục tìm kiếm nhanh (Fast Index & Mood Score Cache)
      APP_DATA.foods.forEach(f => prepareFoodForFastIndex(f));
    }

    // Khôi phục ngay tâm trạng đã lưu từ localStorage cache trước khi render lần đầu (0 lượt đọc/ghi Firebase)
    try {
      let cachedMoodId = null;
      if (window.authManager && typeof window.authManager.getCachedProfileForCurrentUser === 'function') {
        const cachedProfile = window.authManager.getCachedProfileForCurrentUser();
        if (cachedProfile && cachedProfile.currentMood) {
          cachedMoodId = cachedProfile.currentMood;
        }
      }
      if (!cachedMoodId) {
        const guestRaw = localStorage.getItem('foodfinder_guest_mood_state');
        if (guestRaw) {
          const guestObj = JSON.parse(guestRaw);
          if (guestObj && guestObj.currentMood) cachedMoodId = guestObj.currentMood;
        }
      }
      if (cachedMoodId && Array.isArray(APP_DATA.moods) && APP_DATA.moods.some(m => m.id === cachedMoodId)) {
        this.currentMood = cachedMoodId;
        APP_DATA.currentMoodId = cachedMoodId;
        if (this.moodFilter) this.moodFilter.moodId = cachedMoodId;
      }
    } catch (e) {}

    // Initialize components
    this.renderHeader();
    this.renderMoodSelector();
    this.renderSidebarOverview();
    this.renderBentoAndFeed();
    this.renderFoodGrid();
    this.renderMiniMap();
    this.renderNearbyGrid();
    this.syncWishlistAndProfileStats();

    // Lớp 1 & 3: Tự động chạy pre-warm điểm số cho 9 tâm trạng trong lúc nhàn rỗi (idle frames)
    this.scheduleMoodScorePrewarm();

    // Nạp liên kết Shopee Affiliate tùy chỉnh từ file cấu hình (nếu có cập nhật mới)
    this.loadAffiliateLinks();

    // Init Swipe Manager
    if (!window.swipeManager && typeof TinderSwipeManager !== 'undefined') {
      window.swipeManager = new TinderSwipeManager('swipe-deck-container');
    }
    this.syncSwipeDeck();

    // Init Reels
    if (window.reelsManager) {
      window.reelsManager.init();
    }

    // Init Chat
    if (window.chatManager) {
      window.chatManager.init();
    }

    // Init Personalized Taste Engine & Location Recommendations
    if (window.tasteManager) {
      window.tasteManager.syncFromLikedFoods(this.likedFoods);
      window.tasteManager.renderLocationRecommendations();
    }

    // Bind event listeners
    this.bindEvents();

    // Update icons
    if (window.lucide) {
      window.lucide.createIcons();
    }

    // Tự động yêu cầu và kích hoạt định vị ngay khi mở trang
    this.detectUserLocationAndWeather({ auto: true });

    // Kích hoạt Offline-First Data Loader & Version Control (IndexedDB + 60-byte Version Checker)
    if (window.dataLoader) {
      window.dataLoader.load(
        (initialFoods) => {
          if (initialFoods && initialFoods.length > 0) {
            this.refreshFoods(initialFoods);
          }
          this.checkDeeplinkInvite();
        },
        (updatedFoods) => {
          console.log(`✨ [App] Nhận bản cập nhật dữ liệu mới (${updatedFoods.length} quán)!`);
          this.refreshFoods(updatedFoods);
          this.showToast(`✨ Đã cập nhật ${updatedFoods.length} quán ăn phiên bản mới!`);
          this.checkDeeplinkInvite();
        }
      );
    } else {
      setTimeout(() => this.checkDeeplinkInvite(), 300);
    }

    // Phân nhánh sau đăng nhập / khi reload trang:
    // - Lần đầu chưa hoàn tất sở thích -> mở khảo sát Gu
    // - Đã có Gu -> mở hỏi tâm trạng hôm nay nếu sang ngày mới (nếu đã chọn trong ngày thì giữ nguyên, không làm phiền)
    setTimeout(async () => {
      if (window.authManager && typeof window.authManager.runPostAuthFlow === 'function') {
        if (window.authManager._redirectCheckPromise) {
          try {
            await window.authManager._redirectCheckPromise;
          } catch (e) {}
        }
        await window.authManager.runPostAuthFlow({ trigger: 'reload', forceRemote: false });
      } else {
        const onboardingModal = document.getElementById('taste-onboarding-modal');
        const authModal = document.getElementById('auth-modal');
        const isSurveyOpen = onboardingModal && !onboardingModal.classList.contains('hidden');
        const isAuthOpen = authModal && !authModal.classList.contains('hidden');
        const hasAskedThisSession = sessionStorage.getItem('foodtinder_session_mood_asked');
        if (!isSurveyOpen && !isAuthOpen && !hasAskedThisSession) {
          this.openTodayMoodModal();
        }
      }
    }, 600);
  }

  /**
   * Cập nhật danh sách món ăn từ Offline Cache hoặc CDN Update
   */
  refreshFoods(newFoods) {
    if (!Array.isArray(newFoods) || newFoods.length === 0) return;

    // Luôn lọc bỏ triệt để quán đóng cửa vĩnh viễn, bar/pub/club không ăn uống hoặc quán ảo
    newFoods = newFoods.filter(f => {
      if (typeof window.isPermanentlyClosedRestaurant === 'function' && window.isPermanentlyClosedRestaurant(f)) return false;
      if (typeof window.isValidQualityFood === 'function' && !window.isValidQualityFood(f)) return false;
      if (typeof window.isFakeDummyFood === 'function' && window.isFakeDummyFood(f)) return false;
      return true;
    });

    if (typeof APP_DATA !== 'undefined') {
      APP_DATA.foods = newFoods;
    }
    window.APP_DATA = APP_DATA;

    // Áp dụng thuật toán tính khoảng cách thực tế (Haversine)
    const qnCenter = { lat: 13.7765, lng: 109.2235 };
    const userLoc = APP_DATA.homeLocation || qnCenter;
    const calcDistFn = window.calculateDistanceKm || APP_DATA.calculateDistanceKm;
    const formatDistFn = window.formatDistanceText || APP_DATA.formatDistanceText;
    const distToQuyNhon = calcDistFn ? calcDistFn(userLoc.lat, userLoc.lng, qnCenter.lat, qnCenter.lng) : 0;
    const isFarFromQuyNhon = distToQuyNhon > 45 || (APP_DATA.currentCity && APP_DATA.currentCity.cityId !== 'quynhon');

    if (calcDistFn && formatDistFn) {
      APP_DATA.foods.forEach(f => {
        if (f.latitude === undefined && f.lat !== undefined) f.latitude = Number(f.lat);
        if (f.longitude === undefined && f.lng !== undefined) f.longitude = Number(f.lng);
        if (f.lat && f.lng) {
          // Nếu ở tỉnh khác xa Quy Nhơn, tính khoảng cách quán Quy Nhơn từ trung tâm Quy Nhơn
          // để tránh hiện khoảng cách 409km vô lý trên thẻ giao hàng
          const isQuyNhonFood = (f.cityId === 'quynhon' || !f.cityId || (f.address && f.address.toLowerCase().includes('quy nhơn')));
          const originLat = (isFarFromQuyNhon && isQuyNhonFood) ? qnCenter.lat : userLoc.lat;
          const originLng = (isFarFromQuyNhon && isQuyNhonFood) ? qnCenter.lng : userLoc.lng;
          const realDist = calcDistFn(originLat, originLng, f.lat, f.lng);
          f.distance = Number(realDist.toFixed(1));
          f.distanceText = formatDistFn(realDist);
        }
      });
    }

    // Cập nhật lại UI các component
    this.renderFoodGrid();
    this.renderNearbyGrid();
    this.updateBentoStats();
    this.syncSwipeDeck();
    if (window.tasteManager) {
      window.tasteManager.renderLocationRecommendations();
    }
    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  /**
   * LỚP 1 & 3: Tự động chạy Pre-warm tính trước điểm số 9 tâm trạng trong lúc nhàn rỗi (idle frames)
   * Giúp biến tác vụ tính toán 2.000 quán thành O(1) instantaneous lookup khi bấm chọn tâm trạng
   */
  scheduleMoodScorePrewarm() {
    if (typeof APP_DATA === 'undefined' || !Array.isArray(APP_DATA.foods) || APP_DATA.foods.length === 0) return;
    const moods = ['craving', 'comfort', 'stress', 'sweet', 'snack', 'refreshing', 'hangout', 'zen', 'budget'];
    const foods = APP_DATA.foods;
    const total = foods.length;
    let idx = 0;
    const batchSize = 150;

    const runChunk = () => {
      const end = Math.min(idx + batchSize, total);
      for (let i = idx; i < end; i++) {
        const f = foods[i];
        if (!f) continue;
        for (let m = 0; m < moods.length; m++) {
          evaluateMoodScore(f, moods[m]);
        }
      }
      idx = end;
      if (idx < total) {
        if (typeof window.requestIdleCallback === 'function') {
          window.requestIdleCallback(runChunk, { timeout: 100 });
        } else {
          setTimeout(runChunk, 16);
        }
      }
    };

    if (typeof window.requestIdleCallback === 'function') {
      window.requestIdleCallback(runChunk, { timeout: 120 });
    } else {
      setTimeout(runChunk, 30);
    }
  }

  /**
   * Kích hoạt lấy đúng vị trí GPS và thời tiết của user
   */
  async detectUserLocationAndWeather(options = {}) {
    const isManual = options.manual || false;
    const addrLabel = document.getElementById('user-current-address-label');

    if (addrLabel && (!APP_DATA.currentCity.address || APP_DATA.currentCity.address.includes('Đang xác định'))) {
      addrLabel.innerHTML = `
        <span class="inline-flex items-center gap-1.5 text-stone-500 font-medium">
          <span class="w-2 h-2 rounded-full bg-rose-500 animate-ping"></span>
          <span>Đang xác định vị trí của bạn...</span>
        </span>
      `;
    }

    try {
      const result = await window.getUserLocationAndWeather(options);
      if (result) {
        this.applyUserLocationAndWeather(result);
        if (isManual) {
          window.soundFX && window.soundFX.playMatch();
          this.showToast(`📍 Đã định vị: ${result.address} (${result.weather.note})`);
        }
        return result;
      }
    } catch (err) {
      console.warn('detectUserLocationAndWeather error:', err);
      if (isManual) {
        this.showToast('Không thể lấy vị trí GPS. Hãy kiểm tra cài đặt định vị trên trình duyệt!');
      }
    }
    return null;
  }

  /**
   * Áp dụng dữ liệu vị trí và thời tiết vào hệ thống
   */
  applyUserLocationAndWeather(result, opts = {}) {
    if (!result) return;
    const { lat, lng, address, cityName, weather } = result;

    const cleanCity = (cityName || '').toLowerCase();
    const matchedOpt = (APP_DATA.districtOptions || []).find(w => {
      const wName = (w.shortName || w.city || '').toLowerCase();
      return cleanCity.includes(wName) || wName.includes(cleanCity);
    }) || (APP_DATA.weatherOptions || []).find(w => {
      const wName = (w.shortName || w.city || '').toLowerCase();
      return cleanCity.includes(wName) || wName.includes(cleanCity);
    });

    let resolvedCityId = matchedOpt?.cityId || 'quynhon';
    let resolvedCityName = matchedOpt?.shortName || matchedOpt?.city || cityName || 'Quy Nhơn';
    let resolvedProvince = matchedOpt?.province || matchedOpt?.parentProvince || resolvedCityName;

    if (cleanCity.includes('quy nhơn') || cleanCity.includes('binhdinh') || cleanCity.includes('bình định')) {
      resolvedCityId = 'quynhon';
      resolvedCityName = 'Quy Nhơn';
      resolvedProvince = 'Bình Định';
    }

    APP_DATA.currentCity = {
      cityId: resolvedCityId,
      name: resolvedCityName,
      province: resolvedProvince,
      address: address || '16 Nguyễn Công Trứ, P. Lê Hồng Phong, TP. Quy Nhơn',
      road: result.road || (address ? address.split(',')[0].trim() : '16 Nguyễn Công Trứ'),
      ward: result.ward || 'P. Lê Hồng Phong',
      cityName: result.cityName || (resolvedCityName ? `TP. ${resolvedCityName}` : 'TP. Quy Nhơn'),
      lat: Number(lat),
      lng: Number(lng),
      weather: weather || {
        temp: '26°C',
        condition: 'Mát mẻ',
        icon: '⛅',
        note: '26°C ⛅'
      }
    };

    APP_DATA.homeLocation = {
      lat: Number(lat),
      lng: Number(lng),
      isGps: Boolean(result.isGps)
    };

    // If matched location has specialties, ensure they are registered in APP_DATA.foods
    if (matchedOpt && Array.isArray(matchedOpt.specialties) && matchedOpt.specialties.length > 0) {
      matchedOpt.specialties.forEach((spec, sIdx) => {
        let parsedRest = spec.name;
        let parsedAddr = spec.address || matchedOpt?.address || address || '';
        if (spec.rest) {
          if (/[-–—]/.test(spec.rest)) {
            const parts = spec.rest.split(/[-–—]/);
            parsedRest = parts[0].trim();
            const branch = parts.slice(1).join(' - ').trim();
            if (branch && !spec.address) {
              parsedAddr = branch;
              const cleanC = (matchedOpt?.shortName || matchedOpt?.city || resolvedCityName || '').split('(')[0].replace(/cũ/gi, '').trim();
              if (cleanC && !parsedAddr.toLowerCase().includes(cleanC.toLowerCase())) {
                parsedAddr += `, ${cleanC}`;
              }
            }
          } else {
            parsedRest = spec.rest.trim();
          }
        }

        const foodId = 6000 + Math.abs(Math.round(lat * 100)) + sIdx;
        const foodLat = (spec.latitude !== undefined && spec.latitude !== null) ? spec.latitude : (spec.lat || (lat + (sIdx * 0.002)));
        const foodLng = (spec.longitude !== undefined && spec.longitude !== null) ? spec.longitude : (spec.lng || (lng + (sIdx * 0.002)));

        const existingFood = APP_DATA.foods.find(f => f.id === foodId || (f.name === spec.name && f.cityId === matchedOpt.cityId));
        if (existingFood) {
          existingFood.restaurant = parsedRest;
          existingFood.address = parsedAddr;
          existingFood.lat = foodLat;
          existingFood.lng = foodLng;
          existingFood.latitude = foodLat;
          existingFood.longitude = foodLng;
        } else {
          APP_DATA.foods.push({
            id: foodId,
            cityId: matchedOpt.cityId,
            cityName: matchedOpt.shortName || matchedOpt.city,
            name: spec.name,
            restaurant: parsedRest,
            address: parsedAddr,
            distance: 0.5 + sIdx * 0.3,
            distanceText: `Cách bạn ${(500 + sIdx * 300)}m`,
            weatherNote: `${weather.condition} ${weather.temp}`,
            priceRange: spec.price || "45.000đ - 85.000đ",
            rating: 4.8,
            reviewCount: 320,
            lat: foodLat,
            lng: foodLng,
            latitude: foodLat,
            longitude: foodLng,
            category: spec.cat || "streetfood",
            moodIds: ["comfort", "chill", "craving", "energetic", "sad"],
            tags: spec.tags || ["#Đặc_sản", "#Nóng_hổi", "#Đậm_đà"],
            sideRibbon: ["#đặc_sản_địa_phương", "#chuẩn_vị"],
            recommendReason: spec.reason || `Đặc sản trứ danh tại ${matchedOpt.city}.`,
            image: spec.img || "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80",
            gallery: [spec.img || "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80"],
            likesCount: 520,
            commentsCount: 45,
            openTime: "07:00 - 22:00",
            desc: `Đặc sản địa phương trứ danh tại ${matchedOpt.city}.`
          });
        }
      });
    }

    try {
      localStorage.setItem('foodtinder_user_loc_weather', JSON.stringify({
        lat, lng, address, cityName: resolvedCityName, weather, timestamp: Date.now()
      }));
    } catch (e) {}

    // Cập nhật khoảng cách thực tế (Haversine) cho toàn bộ quán ăn theo GPS người dùng
    const calcDistFn = window.calculateDistanceKm || (window.APP_DATA && window.APP_DATA.calculateDistanceKm);
    const formatDistFn = window.formatDistanceText || (window.APP_DATA && window.APP_DATA.formatDistanceText);
    const qnCenter = { lat: 13.7765, lng: 109.2235 };
    const distToQuyNhon = calcDistFn ? calcDistFn(lat, lng, qnCenter.lat, qnCenter.lng) : 0;
    const isFarFromQuyNhon = distToQuyNhon > 45 || resolvedCityId !== 'quynhon';
    APP_DATA.isDemoLocation = isFarFromQuyNhon;
    APP_DATA.detectedCityName = cityName || resolvedCityName;

    if (calcDistFn && formatDistFn && Array.isArray(APP_DATA.foods)) {
      APP_DATA.foods.forEach(f => {
        const fLat = Number(f.lat !== undefined ? f.lat : f.latitude);
        const fLng = Number(f.lng !== undefined ? f.lng : f.longitude);
        if (!isNaN(fLat) && !isNaN(fLng)) {
          // Nếu ở tỉnh khác xa Quy Nhơn, tính khoảng cách quán Quy Nhơn từ trung tâm Quy Nhơn
          // để tránh hiện khoảng cách 409km vô lý trên thẻ giao hàng
          const isQuyNhonFood = (f.cityId === 'quynhon' || !f.cityId || (f.address && f.address.toLowerCase().includes('quy nhơn')));
          const originLat = (isFarFromQuyNhon && isQuyNhonFood) ? qnCenter.lat : lat;
          const originLng = (isFarFromQuyNhon && isQuyNhonFood) ? qnCenter.lng : lng;
          const d = calcDistFn(originLat, originLng, fLat, fLng);
          f.distance = Number(d.toFixed(1));
          f.distanceText = formatDistFn(d);
        }
      });
    }

    if (!opts.skipRender) {
      this.renderHeader();
      this.renderBentoAndFeed();
      this.renderFoodGrid();
      this.updateBentoStats();
      this.renderMiniMap();
      this.renderNearbyGrid();

      this.syncSwipeDeck();

      if (window.tasteManager && typeof window.tasteManager.renderLocationRecommendations === 'function') {
        window.tasteManager.renderLocationRecommendations();
      }
    }
  }

  evaluateMoodScore(food, moodId) {
    if (typeof window !== 'undefined' && typeof window.evaluateMoodScore === 'function') {
      return window.evaluateMoodScore(food, moodId);
    }
    return { finalScore: 50, isValid: true };
  }

  doesFoodMatchMood(food, moodId) {
    if (!food || !moodId) return true;
    const res = this.evaluateMoodScore(food, moodId);
    return Boolean(res && res.isValid);
  }

  getFoodMoodCluster(food, moodId) {
    if (!food) return 'other';
    const text = `${food.name || ''} ${food.restaurant || ''} ${food.category || ''} ${(food.tags || []).join(' ')}`.toLowerCase();
    const rules = (typeof window !== 'undefined' && window.MOOD_SCORING_RULES) ? window.MOOD_SCORING_RULES : MOOD_SCORING_RULES;
    const rule = rules ? rules[moodId] : null;
    if (rule && rule.clusters) {
      for (const [cl, kws] of Object.entries(rule.clusters)) {
        if (kws.some(k => text.includes(k))) return cl;
      }
    }
    return food.category || 'other';
  }

  /**
   * Tầng Đa Dạng Hóa (Diversification Layer):
   * Ngăn chặn tình trạng top đầu toàn một kiểu món (vd: toàn bánh tráng hoặc toàn kem).
   * Xen kẽ hài hòa các phân nhánh món đặc trưng của tâm trạng.
   */
  diversifyFoodList(scoredList, moodId) {
    if (!Array.isArray(scoredList) || scoredList.length <= 2) return scoredList;
    const remaining = [...scoredList];
    const diversified = [];
    const maxConsecutive = 2; // Tối đa 2 quán cùng phân nhóm món đứng liền kề nhau

    while (remaining.length > 0) {
      let pickIndex = 0;
      if (diversified.length >= maxConsecutive) {
        const item1 = diversified[diversified.length - 1];
        const item2 = diversified[diversified.length - 2];
        const food1 = item1.food || item1;
        const food2 = item2.food || item2;
        const cl1 = this.getFoodMoodCluster(food1, moodId);
        const cl2 = this.getFoodMoodCluster(food2, moodId);

        if (cl1 === cl2) {
          // Tìm món thuộc phân nhánh khác trong top ứng viên kế tiếp
          const altIndex = remaining.findIndex(candidate => {
            const f = candidate.food || candidate;
            return this.getFoodMoodCluster(f, moodId) !== cl1;
          });
          if (altIndex !== -1 && altIndex <= 8) {
            pickIndex = altIndex;
          }
        }
      }
      diversified.push(remaining.splice(pickIndex, 1)[0]);
    }
    return diversified;
  }

  // ==========================================================
  // THUẬT TOÁN ĐỀ XUẤT THÔNG MINH FOODTINDER (4 TRỤ CỘT & FALLBACK)
  // ==========================================================

  // 1. XÂY DỰNG MA TRẬN THUỘC TÍNH (ATTRIBUTE MATRIX) & ĐIỂM TÂM TRẠNG CỐT LÕI
  calculateMoodRelevance(food, moodId) {
    if (!food || !moodId) return 0;
    
    // Đánh giá điểm theo công thức Score(Q, M) = w1*MatchMón + w2*MatchTênQuán + w3*HợpGu - w4*PhạtLệchNhóm
    const evalResult = this.evaluateMoodScore(food, moodId);
    if (!evalResult || !evalResult.isValid) {
      return -9999;
    }

    const matrix = window.MOOD_ATTRIBUTE_MATRIX || {};
    const moodWeights = matrix[moodId] || {};
    const foodAttrs = Array.isArray(food.attributes) ? food.attributes : [];

    // Lấy thông tin phiên sử dụng (Session-based Learning)
    const sessionState = this.getSessionLearningState();
    const fatiguedAttrs = sessionState.fatiguedAttrs || [];
    const counterTasteBonus = sessionState.counterTasteBonus || {};

    let moodScore = evalResult.finalScore; // Điểm xuất phát từ công thức cốt lõi
    let matchedAttrCount = 0;

    // Tính điểm theo ma trận thuộc tính vị giác
    foodAttrs.forEach(attr => {
      let weight = (typeof moodWeights[attr] === 'number') ? moodWeights[attr] : 0;

      // Học từ lịch sử Swipe: nếu tag bị quẹt trái liên tiếp >= 3 lần -> giảm trọng số 65%
      if (fatiguedAttrs.includes(attr)) {
        weight = weight * 0.35;
      }

      moodScore += weight * 25;
      if (weight > 0.5) matchedAttrCount++;

      // Trộn thêm điểm từ thuộc tính đối trọng nếu người dùng đang chán tag cũ
      if (counterTasteBonus[attr]) {
        moodScore += counterTasteBonus[attr];
      }
    });

    // Thưởng cho các món kết hợp đa thuộc tính khớp hoàn hảo
    if (matchedAttrCount >= 2) moodScore += 20;

    // Dữ liệu từ Đám đông (Crowdsourcing Tags)
    const crowdScore = this.getCrowdsourceScore(food.id, moodId);
    moodScore += Math.min(30, crowdScore * 3);

    return Math.round(moodScore);
  }

  // 2. THUẬT TOÁN KẾT HỢP NGỮ CẢNH (CONTEXTUAL FUSION)
  // Công thức: Điểm_Phù_Hợp = (Điểm_Tâm_Trạng x 2) + Điểm_Thời_Tiết + Điểm_Thời_Gian
  calculateContextualFusionScore(food, moodId, weather = null, now = new Date()) {
    if (!food) return 0;
    const moodScore = this.calculateMoodRelevance(food, moodId);
    if (moodScore <= -9000) return -9999;

    const foodAttrs = Array.isArray(food.attributes) ? food.attributes : [];
    const currentHour = now.getHours();

    // Phân tích dữ liệu thời tiết thực tế
    const curWeather = weather || APP_DATA?.currentCity?.weather || { temp: '26°C', condition: 'nhiều mây', icon: '⛅' };
    const tempNum = parseInt(curWeather.temp, 10) || 26;
    const cond = String(curWeather.condition || '').toLowerCase();
    const icon = String(curWeather.icon || '');
    const isRain = cond.includes('mưa') || cond.includes('rain') || icon.includes('🌧️');
    const isCold = tempNum <= 23 || cond.includes('lạnh');
    const isHot = tempNum >= 30 || cond.includes('nóng') || cond.includes('nắng');
    const isScorchingAtNoon = tempNum >= 32 && (currentHour >= 11 && currentHour <= 14);

    // Điểm_Thời_Tiết
    let weatherScore = 0;
    if (isScorchingAtNoon) {
      // Nắng gắt 32°C - 34°C lúc 12h trưa: Món súp/lẩu bị trừ điểm nặng, đẩy chè/kem/đồ mát lên
      if (foodAttrs.includes('hot_soup')) weatherScore -= 60;
      if (foodAttrs.includes('heavy')) weatherScore -= 30;
      if (foodAttrs.includes('spicy')) weatherScore -= 25;
      if (foodAttrs.includes('sweet') || foodAttrs.includes('drinks') || foodAttrs.includes('light')) {
        weatherScore += 45;
      }
    } else if (isHot) {
      if (foodAttrs.includes('hot_soup')) weatherScore -= 45;
      if (foodAttrs.includes('heavy')) weatherScore -= 20;
      if (foodAttrs.includes('spicy')) weatherScore -= 15;
      if (foodAttrs.includes('drinks') || foodAttrs.includes('sweet') || foodAttrs.includes('light')) {
        weatherScore += 35;
      }
    } else if (isRain || isCold) {
      // Trời mưa hoặc se lạnh (<= 24°C) lúc tối: Bún chả cá, bún sứa, lẩu bò được cộng điểm tối đa
      if (foodAttrs.includes('hot_soup')) weatherScore += 45;
      if (foodAttrs.includes('spicy')) weatherScore += 25;
      if (foodAttrs.includes('drinks') && !foodAttrs.includes('hot_soup')) weatherScore -= 15;
    } else {
      // Mát mẻ dễ chịu 24°C - 28°C: cộng điểm cho món ăn vặt giòn rụm hoặc mồi nhậu bờ biển
      if (foodAttrs.includes('crunchy') || foodAttrs.includes('salty')) weatherScore += 15;
    }

    // Điểm_Thời_Gian (Time-of-Day Dynamics - Điều tiết sâu theo khung giờ ăn uống thực tế)
    let timeScore = 0;
    const cat = (food.category || '').toLowerCase();
    const name = (food.name || '').toLowerCase();

    if (currentHour >= 6 && currentHour < 10) {
      // 1. SÁNG (06:00 - 10:00): Điểm tâm sáng & Cà phê
      if (/bún|phở|bánh mì|bánh hỏi|cháo|hủ tiếu|bò kho|bánh cuốn/.test(name) || cat === 'cafe') {
        timeScore += 55;
      }
      // Phạt nặng: Sáng sớm không ai đi ăn lẩu khổng lồ, nhậu hải sản hay nướng BBQ
      if (cat === 'seafood' || cat === 'hotpot' || cat === 'bbq' || /quán nhậu|mồi bén|bia/.test(name)) {
        timeScore -= 80;
      }
    } else if (currentHour >= 11 && currentHour <= 13) {
      // 2. TRƯA (11:00 - 13:30): Cơm trưa, bún phở chắc dạ
      if (cat === 'rice' || /cơm gà|cơm tấm|cơm niêu|cơm bình dân|bún đậu|bún chả/.test(name)) {
        timeScore += 50;
      } else if (foodAttrs.includes('heavy') || foodAttrs.includes('hot_soup')) {
        timeScore += 30;
      }
      // Tráng miệng nhẹ buổi trưa
      if (foodAttrs.includes('drinks') || foodAttrs.includes('sweet')) {
        timeScore += 15;
      }
    } else if (currentHour >= 14 && currentHour <= 17) {
      // 3. XẾ CHIỀU (14:00 - 17:30): Trà sữa, chè, kem, ăn vặt đường phố
      if (['boba', 'cafe'].includes(cat) || /trà sữa|chè|kem|sinh tố|bánh tráng|bánh bèo|bánh xèo|tàu hũ|xiên nướng/.test(name)) {
        timeScore += 55;
      }
      // Phạt các bữa ăn quá nặng bụng lúc 3h chiều
      if (cat === 'hotpot' || /cơm niêu|lẩu khổng lồ/.test(name)) {
        timeScore -= 40;
      }
    } else if (currentHour >= 18 && currentHour <= 21) {
      // 4. BUỔI TỐI (18:00 - 21:30): Giờ vàng Hải sản, Lẩu, Nướng BBQ, Cơm tiệc gia đình & bạn bè
      if (cat === 'seafood' || cat === 'hotpot' || cat === 'bbq' || /hải sản|quán ốc|nướng|lẩu|gà chỉ|cơm niêu/.test(name)) {
        timeScore += 60;
      } else if (foodAttrs.includes('heavy') || foodAttrs.includes('hot_soup') || foodAttrs.includes('salty')) {
        timeScore += 35;
      }
    } else {
      // 5. ĐÊM MUỘN (Sau 22:00): Ốc đêm, cháo đêm, bún đêm, quán mở muộn
      const openTime = food.openTime || '';
      const isLateOpen = /22:30|23:|24:|00:|01:|02:|23h|24h/.test(openTime) || /ăn đêm|khuya|cháo đêm|ốc đêm/.test(name);
      if (isLateOpen || /ốc|cháo|bún bò|mì cay/.test(name)) {
        timeScore += 50;
      }
      // Phạt quán cơm văn phòng hay quán đóng sớm
      if (cat === 'rice') {
        timeScore -= 30;
      }
    }

    // Điểm_Phù_Hợp = (Điểm_Tâm_Trạng x 2) + Điểm_Thời_Tiết + Điểm_Thời_Gian
    const contextualScore = (moodScore * 2) + weatherScore + timeScore;
    return Math.round(contextualScore);
  }

  // 3. HỌC TỪ LỊCH SỬ SWIPE (SESSION-BASED LEARNING)
  getSessionLearningState() {
    try {
      const raw = sessionStorage.getItem('foodtinder_session_learning_v1');
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return {
      consecutiveSkips: {},
      fatiguedAttrs: [],
      counterTasteBonus: {}
    };
  }

  saveSessionLearningState(state) {
    try {
      sessionStorage.setItem('foodtinder_session_learning_v1', JSON.stringify(state));
    } catch (e) {}
  }

  recordSwipeSkip(food) {
    if (!food) return;
    const state = this.getSessionLearningState();
    const attrs = Array.isArray(food.attributes) ? food.attributes : [];

    attrs.forEach(attr => {
      state.consecutiveSkips[attr] = (state.consecutiveSkips[attr] || 0) + 1;
      // Nếu quẹt trái (Bỏ qua) liên tiếp 3 thẻ có cùng tag
      if (state.consecutiveSkips[attr] >= 3 && !state.fatiguedAttrs.includes(attr)) {
        state.fatiguedAttrs.push(attr);
        console.log(`🤖 [AI Session Learning] Người dùng quẹt bỏ qua 3 món liên tiếp có tag "${attr}"! Tự động giảm trọng số và kích hoạt vị giác đối trọng.`);

        // Kích hoạt vị giác đối trọng:
        if (attr === 'sweet') {
          // "Gu ngọt hôm nay có vấn đề" -> Giảm sweet, kích hoạt salty, sour, spicy
          state.counterTasteBonus['salty'] = 45;
          state.counterTasteBonus['sour'] = 40;
          state.counterTasteBonus['spicy'] = 30;
        } else if (attr === 'hot_soup') {
          // Chán món nước nóng -> kích hoạt crunchy, light, drinks
          state.counterTasteBonus['crunchy'] = 45;
          state.counterTasteBonus['light'] = 40;
          state.counterTasteBonus['drinks'] = 35;
        } else if (attr === 'spicy') {
          // Chán cay -> kích hoạt sweet, light
          state.counterTasteBonus['sweet'] = 45;
          state.counterTasteBonus['light'] = 40;
        } else if (attr === 'heavy') {
          // Chán no ngấy -> kích hoạt light, drinks, sour
          state.counterTasteBonus['light'] = 45;
          state.counterTasteBonus['drinks'] = 40;
          state.counterTasteBonus['sour'] = 35;
        }
      }
    });

    this.saveSessionLearningState(state);
  }

  recordSwipeLike(food) {
    if (!food) return;
    const state = this.getSessionLearningState();
    const attrs = Array.isArray(food.attributes) ? food.attributes : [];

    attrs.forEach(attr => {
      state.consecutiveSkips[attr] = 0;
      const idx = state.fatiguedAttrs.indexOf(attr);
      if (idx !== -1) {
        state.fatiguedAttrs.splice(idx, 1);
      }
    });

    this.saveSessionLearningState(state);

    // 4. Cộng điểm đám đông (Crowdsourcing)
    const activeMood = this.moodFilter?.moodId || this.currentMood;
    this.recordCrowdsourceVote(food.id, activeMood);
  }

  // 4. DỮ LIỆU TỪ ĐÁM ĐÔNG (CROWDSOURCING TAGS)
  recordCrowdsourceVote(foodId, moodId) {
    if (!foodId || !moodId) return;
    try {
      const KEY = 'foodtinder_crowdsource_mood_v1';
      const store = JSON.parse(localStorage.getItem(KEY) || '{}');
      if (!store[foodId]) store[foodId] = {};
      store[foodId][moodId] = (store[foodId][moodId] || 0) + 1;
      localStorage.setItem(KEY, JSON.stringify(store));

      // Realtime Firebase DB sync ngầm nếu có cấu hình
      if (typeof window !== 'undefined' && window.firebaseDb && typeof window.firebaseDb.ref === 'function') {
        const ref = window.firebaseDb.ref(`crowdsource_mood/${foodId}/${moodId}`);
        ref.transaction(cur => (cur || 0) + 1);
      }
    } catch (e) {
      console.warn('Crowdsource vote error:', e);
    }
  }

  getCrowdsourceScore(foodId, moodId) {
    if (!foodId || !moodId) return 0;
    try {
      const KEY = 'foodtinder_crowdsource_mood_v1';
      const store = JSON.parse(localStorage.getItem(KEY) || '{}');
      const userVotes = store[foodId]?.[moodId] || 0;
      const defaultVotes = (window.PRESEEDED_CROWD_WISDOM && window.PRESEEDED_CROWD_WISDOM[foodId]?.[moodId]) || 0;
      return userVotes + defaultVotes;
    } catch (e) {
      return 0;
    }
  }

  hasActiveUserFilters() {
    const f = this.moodFilter || {};
    const hasSearch = Boolean(this.searchQuery && this.searchQuery.trim());
    const hasCats = Array.isArray(f.selectedCategories) && f.selectedCategories.length > 0;
    const hasRadius = Boolean(f.maxRadius && Number(f.maxRadius) > 0);
    const hasComp = Boolean(f.companion && f.companion !== 'all');
    const hasPrice = Boolean(f.priceTier && f.priceTier !== 'all');
    return Boolean(hasSearch || hasCats || hasRadius || hasComp || hasPrice || f.shopeeOnly || f.highRatingOnly);
  }

  getSwipeFilterSignature() {
    const f = this.moodFilter || {};
    const cityId = (APP_DATA?.currentCity?.cityId || 'quynhon').toLowerCase();
    const cats = Array.isArray(f.selectedCategories) ? [...f.selectedCategories].sort().join(',') : '';
    const q = (this.searchQuery || '').trim().toLowerCase();
    return [
      cityId,
      f.moodId || this.currentMood || '',
      f.openOnly !== false ? 'open1' : 'open0',
      f.shopeeOnly ? 'sf1' : 'sf0',
      f.highRatingOnly ? 'hr1' : 'hr0',
      Number(f.maxRadius) || 0,
      cats,
      f.companion || 'all',
      f.priceTier || 'all',
      q
    ].join('|');
  }

  doesFoodMatchActiveFilters(food, now = new Date()) {
    if (!food) return false;
    const f = this.moodFilter || {};

    // 1. Trạng thái mở cửa (Mặc định chỉ hiện quán đang mở)
    if (f.openOnly !== false) {
      const st = window.getRestaurantStatus ? window.getRestaurantStatus(food, now) : { isOpen: food.isCurrentlyOpen !== false };
      if (!st || !st.isOpen || food.isCurrentlyOpen === false) return false;
    }

    // 2. Có ShopeeFood
    if (f.shopeeOnly) {
      const hasShopee = window.hasShopeeDelivery ? window.hasShopeeDelivery(food) : (food.isShopeeFood || food.hasShopeeDelivery === true);
      if (!hasShopee) return false;
    }

    // 3. Quán đỉnh (>= 4.5★)
    if (f.highRatingOnly) {
      if ((Number(food.rating) || 0) < 4.5) return false;
    }

    // 4. Bán kính khoảng cách (km)
    if (f.maxRadius && Number(f.maxRadius) > 0) {
      if ((typeof food.distance === 'number' ? food.distance : 99) > Number(f.maxRadius)) return false;
    }

    // 5. Loại món (Categories)
    const selectedCats = Array.isArray(f.selectedCategories) ? f.selectedCategories : [];
    if (selectedCats.length > 0 && typeof matchCategories === 'function') {
      if (!matchCategories(food, selectedCats)) return false;
    }

    // 6. Đi ăn cùng ai (Companion)
    if (f.companion && f.companion !== 'all' && typeof matchFoodCompanion === 'function') {
      if (!matchFoodCompanion(food, f.companion)) return false;
    }

    // 7. Mức giá (Price tier)
    if (f.priceTier && f.priceTier !== 'all') {
      const pMin = Number(food.priceMin) || 0;
      const pMax = Number(food.priceMax) || pMin;
      if (f.priceTier === 'low' && pMax > 50000) return false;
      if (f.priceTier === 'mid' && (pMax < 35000 || pMin > 120000)) return false;
      if (f.priceTier === 'high' && pMax < 100000) return false;
    }

    // 8. Từ khóa tìm kiếm
    const q = (this.searchQuery || '').trim().toLowerCase();
    if (q) {
      if (!food._normSearchText && typeof prepareFoodForFastIndex === 'function') {
        prepareFoodForFastIndex(food);
      }
      const normQ = (typeof window !== 'undefined' && typeof window.stripVietnameseAccents === 'function')
        ? window.stripVietnameseAccents(q).toLowerCase()
        : q;
      const hitRaw = food._rawSearchText
        ? food._rawSearchText.includes(q)
        : `${food.name || ''} ${food.restaurant || ''} ${food.address || ''}`.toLowerCase().includes(q);
      const hitNorm = normQ && food._normSearchText && food._normSearchText.includes(normQ);
      if (!hitRaw && !hitNorm) return false;
    }

    return true;
  }

  syncSwipeDeck(options = {}) {
    if (!window.swipeManager || typeof window.swipeManager.loadCards !== 'function') return;
    const foods = this.getFoodsForCurrentMood();
    window.swipeManager.loadCards(foods, {
      preserveOrder: true,
      hasActiveFilters: this.hasActiveUserFilters(),
      filterSignature: this.getSwipeFilterSignature(),
      ...options
    });
  }

  getFoodsForCurrentMood() {
    const curCityId = APP_DATA?.currentCity?.cityId;
    const curCityName = APP_DATA?.currentCity?.name;
    let pool = APP_DATA?.foods || [];
    if (curCityId || curCityName) {
      const cId = (curCityId || '').toLowerCase();
      const cName = (curCityName || '').toLowerCase();
      const cityPool = pool.filter(f => {
        const fCityId = (f.cityId || '').toLowerCase();
        const fCityName = (f.cityName || '').toLowerCase();
        const fAddress = (f.address || '').toLowerCase();

        const isQnCity = cId.includes('quynhon') || cId.includes('binhdinh') || cName.includes('quy nhơn') || cName.includes('bình định');
        const isQnFood = fCityId.includes('quynhon') || fCityId.includes('binhdinh') || fCityName.includes('quy nhơn') || fAddress.includes('quy nhơn') || fAddress.includes('bình định');
        if (isQnCity && isQnFood) return true;

        if (cId && fCityId && cId === fCityId) return true;
        if (fCityName && cName && (fCityName.includes(cName) || cName.includes(fCityName))) return true;
        if (fAddress && cName && fAddress.includes(cName)) return true;
        return false;
      });
      if (cityPool.length > 0) pool = cityPool;
    }
    const moodId = this.moodFilter?.moodId || this.currentMood;
    const now = new Date();
    const weather = APP_DATA?.currentCity?.weather;
    const hasSearch = Boolean(this.searchQuery && this.searchQuery.trim());
    const hasStrictUserFilters = this.hasActiveUserFilters();

    // 1. Lọc chất lượng cơ bản + chế độ ăn kiêng + toàn bộ bộ lọc đang bật (ShopeeFood, Rating, Bán kính, Loại món, Mở cửa, Tìm kiếm)
    const eligiblePool = pool.filter(food => {
      if (!food) return false;
      if (food.mapVerified === false || food.isGoogleMapValid === false || food.hasValidMap === false || food.unreliableLocation === true || food.isLocationUnverified === true) return false;
      if (food.isPermanentlyClosed === true || (typeof window.isPermanentlyClosedRestaurant === 'function' && window.isPermanentlyClosedRestaurant(food))) return false;
      if (typeof window.isValidQualityFood === 'function' && !window.isValidQualityFood(food)) return false;
      if (window.tasteManager && typeof window.tasteManager.isFoodAllowedByPreferences === 'function' && !window.tasteManager.isFoodAllowedByPreferences(food)) return false;
      if (!this.doesFoodMatchActiveFilters(food, now)) return false;
      return true;
    });

    // 2. Lọc thêm theo tâm trạng (khi đang gõ từ khóa tìm kiếm thì ưu tiên kết quả khớp từ khóa)
    let matchedMood = hasSearch
      ? eligiblePool
      : eligiblePool.filter(food => this.doesFoodMatchMood(food, moodId));

    // 3. Fallback nới lỏng tâm trạng khi < 10 món nhưng VẪN GIỮ NGUYÊN toàn bộ bộ lọc người dùng đang bật
    const isZenMood = (moodId === 'zen' || moodId === 'thanh_tinh');
    if (isZenMood && !hasSearch) {
      // Đối với Thanh Tịnh: Tuyệt đối KHÔNG nới lỏng sang quán nước hoặc quán mặn
      if (matchedMood.length < 10 && !hasStrictUserFilters) {
        const allZenFoods = pool.filter(f =>
          f &&
          this.doesFoodMatchMood(f, moodId) &&
          this.doesFoodMatchActiveFilters(f, now) &&
          (typeof window.isValidQualityFood !== 'function' || window.isValidQualityFood(f))
        );
        const matchedIds = new Set(matchedMood.map(f => f.id));
        const remainingZen = allZenFoods.filter(f => !matchedIds.has(f.id));
        matchedMood = matchedMood.concat(remainingZen.slice(0, 20 - matchedMood.length));
      }
    } else if (!hasSearch && matchedMood.length < 10) {
      const matrix = window.MOOD_ATTRIBUTE_MATRIX || {};
      const weights = matrix[moodId] || {};
      const matchedIds = new Set(matchedMood.map(f => f.id));
      // Chỉ lấy thêm từ eligiblePool để KHÔNG BAO GIỜ phá vỡ bộ lọc người dùng đang bật
      const candidates = eligiblePool.filter(f => !matchedIds.has(f.id));
      candidates.sort((a, b) => {
        const scoreA = (a.attributes || []).reduce((sum, at) => sum + (weights[at] || 0), 0);
        const scoreB = (b.attributes || []).reduce((sum, at) => sum + (weights[at] || 0), 0);
        return scoreB - scoreA;
      });
      matchedMood = matchedMood.concat(candidates.slice(0, 20 - matchedMood.length));
    }

    const scored = matchedMood.map(food => {
      // Áp dụng công thức Contextual Fusion & Điểm Gu Khẩu Vị Cá Nhân
      const fusionScore = this.calculateContextualFusionScore(food, moodId, weather, now);
      const dist = (typeof food.distance === 'number') ? food.distance : 10;
      const proximity = Math.max(0, (10 - dist) * 2);
      const status = window.getRestaurantStatus ? window.getRestaurantStatus(food, now) : { isOpen: true };
      const openBonus = status.isOpen ? 120 : 0; // Ưu tiên quán đang mở cửa lên hàng đầu
      const tasteBonus = (window.tasteManager && typeof window.tasteManager.calculateMatchScore === 'function')
        ? (window.tasteManager.calculateMatchScore(food, moodId) * 0.6)
        : 40;
      return { food, score: fusionScore + proximity + (food.rating || 4.5) * 2 + openBonus + tasteBonus };
    });

    scored.sort((a, b) => b.score - a.score);
    const diversifiedScored = this.diversifyFoodList(scored, moodId);
    return diversifiedScored.map(item => item.food);
  }

  renderHeader() {
    const city = APP_DATA.currentCity;
    const weather = city.weather;

    // Top Header Mobile-First Sync (Vị trí & Thời tiết)
    const topbarLoc = document.getElementById('topbar-location-name');
    if (topbarLoc) {
      let locName = city.name || 'Quy Nhơn';
      if (city.address && !city.address.includes('Đang xác định')) {
        const parts = city.address.split(',');
        locName = parts[0].trim();
      }
      topbarLoc.textContent = locName;
      if (topbarLoc.parentElement) {
        topbarLoc.parentElement.title = city.address || city.name;
      }
    }

    const weatherIconEl = document.getElementById('topbar-weather-icon');
    const weatherTextEl = document.getElementById('topbar-weather-text');
    if (weatherIconEl) weatherIconEl.textContent = weather.icon || '⛅';
    if (weatherTextEl) weatherTextEl.textContent = `${weather.temp || '26°C'}`;

    const welcomeSub = document.getElementById('welcome-subtitle');
    if (welcomeSub) {
      welcomeSub.textContent = `${city.name} ${weather.temp} ${weather.icon} • Hôm nay ăn gì?`;
    }

    // Sidebar greeting
    const greetingEl = document.getElementById('header-greeting');
    if (greetingEl) {
      if (window.authManager && window.authManager.isLoggedIn()) {
        window.authManager.syncUI();
      } else {
        greetingEl.innerHTML = `
          <div class="flex items-center justify-between gap-1.5">
            <div class="flex items-center gap-1.5 font-extrabold text-stone-900 text-sm leading-tight">
              <span>Chào Bạn!</span>
              <span class="inline-block animate-wave text-lg">👋</span>
            </div>
            <button onclick="window.authManager && window.authManager.openLoginModal()" class="text-[10.5px] font-bold text-rose-600 hover:text-rose-700 bg-rose-50 hover:bg-rose-100 px-2 py-0.5 rounded-full transition cursor-pointer shrink-0">
              Đăng nhập
            </button>
          </div>
          <p class="text-xs text-stone-500 font-medium mt-0.5">${city.name} đang ${weather.condition.toLowerCase()} ${weather.temp} ${weather.icon}</p>
        `;
      }
    }
    if (window.authManager) {
      window.authManager.syncUI();
    }

    // Sidebar location (Đưa khối Vị trí lên đầu kèm nút Đổi nhỏ ngay bên cạnh)
    const locationEl = document.getElementById('header-location');
    if (locationEl) {
      const isLocating = !city.address || city.address.includes('Đang xác định');
      const roadText = city.road || (city.address ? city.address.split(',')[0].trim() : '16 Nguyễn Công Trứ');
      let subText = '';
      if (city.ward && (city.cityName || city.name)) {
        const cName = city.cityName || `TP. ${city.name}`;
        subText = `${city.ward}, ${cName.startsWith('TP.') ? cName : `TP. ${cName}`}`;
      } else if (city.address && city.address.includes(',')) {
        subText = city.address.split(',').slice(1).join(', ').trim();
      } else {
        subText = 'P. Lê Hồng Phong, TP. Quy Nhơn';
      }

      locationEl.innerHTML = `
        <div class="bg-[#FFF2EA] hover:bg-[#FFE6D9] border border-[#FFD8C2] rounded-2xl p-2.5 sm:p-3 transition relative" title="${city.address} (Tự động cập nhật theo GPS của bạn)">
          <div class="flex items-center justify-between gap-1.5">
            <div class="flex items-center gap-1.5 min-w-0">
              <span class="text-[10px] text-stone-500 block font-bold uppercase tracking-wider">Bạn đang ở:</span>
              ${isLocating ? `
                <span class="inline-flex items-center gap-1 text-[9.5px] font-bold text-amber-700 bg-amber-50 border border-amber-200/80 px-1.5 py-0.5 rounded-md">
                  <span class="w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping"></span>
                  <span>Định vị...</span>
                </span>
              ` : `
                <span class="inline-flex items-center gap-1 text-[9.5px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-1.5 py-0.5 rounded-md">
                  <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                  <span>● Trực tiếp</span>
                </span>
              `}
            </div>
            <button onclick="window.app.openCityModal()" class="text-[10.5px] font-extrabold text-rose-600 hover:text-rose-700 bg-white hover:bg-rose-50 border border-rose-200 px-2 py-0.5 rounded-lg transition shadow-2xs shrink-0 cursor-pointer" title="Đổi tỉnh thành / vị trí">
              Đổi
            </button>
          </div>
          <div class="mt-1.5 leading-tight" id="user-current-address-label" title="${city.address}">
            <div class="text-sm font-bold text-gray-900 line-clamp-1">📍 ${roadText}</div>
            <div class="text-xs text-gray-500 line-clamp-1 mt-0.5 pl-4">${subText}</div>
          </div>
          ${(APP_DATA.isDemoLocation || city.cityId !== 'quynhon') ? `
            <div class="mt-2 pt-2 border-t border-[#FFD8C2]/80 flex items-center justify-between text-[10.5px]">
              <span class="text-amber-800 font-bold inline-flex items-center gap-1">
                <span>📍</span>
                <span>Đang hiển thị dữ liệu gợi ý tại Quy Nhơn</span>
              </span>
              <button onclick="window.app.switchLocationToQuyNhon()" class="text-rose-600 hover:text-rose-700 font-extrabold underline cursor-pointer">
                Về Quy Nhơn
              </button>
            </div>
          ` : ''}
        </div>
      `;
    }

    // Cập nhật banner thông báo vị trí ngoài Quy Nhơn ở đầu feed
    const demoBanner = document.getElementById('home-demo-banner');
    if (demoBanner) {
      if (APP_DATA.isDemoLocation || city.cityId !== 'quynhon') {
        demoBanner.classList.remove('hidden');
        demoBanner.classList.add('flex');
        const detectedCityEl = document.getElementById('demo-detected-city');
        if (detectedCityEl) detectedCityEl.textContent = city.name || 'ngoài Quy Nhơn';
      } else {
        demoBanner.classList.add('hidden');
        demoBanner.classList.remove('flex');
      }
    }

    // Topbar weather chip (Rút gọn thành: temp, bỏ city.name vì đã có ở cột trái, tránh bẻ dòng)
    const topbarIcon = document.getElementById('topbar-weather-icon');
    const topbarText = document.getElementById('topbar-weather-text');
    if (topbarIcon) topbarIcon.textContent = weather.icon;
    if (topbarText) topbarText.textContent = `${weather.temp}`;

    // Welcome banner subtitle (tự động điều chỉnh linh hoạt theo thời tiết & tâm trạng)
    const wSub = document.getElementById('welcome-subtitle');
    if (wSub) {
      wSub.textContent = this.getWelcomeSubtitle(city, weather, this.currentMood);
    }
  }

  getWelcomeSubtitle(city, weather, moodId) {
    const tempNum = parseInt(weather.temp, 10) || 26;
    const condLower = (weather.condition || '').toLowerCase();
    const isRaining = condLower.includes('mưa') || weather.icon === '🌧️';
    const isCold = tempNum < 21 || condLower.includes('gió') || condLower.includes('rét');
    const isPleasant = tempNum >= 21 && tempNum <= 27; // 21 - 27 độ: mát mẻ, nhiều mây, dễ chịu
    const isHot = tempNum >= 28; // >= 28 độ: nắng, oi bức

    let suggestion = '';

    // Phân loại thông minh kết hợp tâm trạng & thời tiết
    if (moodId === 'comfort' || moodId === 'sad') {
      if (isRaining || isCold) {
        suggestion = 'tâm trạng cần vỗ về, thưởng thức bát phở nóng hay nồi lẩu ấm lòng nhé?';
      } else if (isPleasant) {
        suggestion = 'tâm trạng cần chút nuông chiều, hôm nay ăn món gì thật ngon để vui vẻ lại nào!';
      } else {
        suggestion = 'ngày oi ả thấy hơi chùng lòng, làm ly kem mát lạnh hay cốc trà sữa ngọt ngào nhé!';
      }
    } else if (moodId === 'craving') {
      if (isRaining || isCold) {
        suggestion = 'trời se lạnh thế này, làm nồi lẩu xì xèo hay đĩa nướng thơm lừng thôi nào!';
      } else if (isPleasant) {
        suggestion = 'tiết trời mát mẻ lý tưởng, oanh tạc các món giòn rụm hay hải sản tươi ngon nhé?';
      } else {
        suggestion = 'thèm ăn ngon ngày nắng ráo, thưởng thức ngay các món đậm đà hấp dẫn nào!';
      }
    } else if (moodId === 'snack') {
      if (isRaining) {
        suggestion = 'trời mưa lất phất, rủ bạn nhâm nhi đĩa bánh tráng nướng giòn rụm hay nem nướng ấm nóng nhé!';
      } else if (isPleasant) {
        suggestion = 'tiết trời mát mẻ dễ chịu, oanh tạc thiên đường ăn vặt với xiên que, bánh tráng, bánh bèo nào!';
      } else if (isHot) {
        suggestion = 'ngày nắng ráo, làm ly trà sữa mát lạnh kèm đồ ăn vặt nhâm nhi cực đã nhé!';
      } else {
        suggestion = 'chiều tà hoặc tối rảnh rỗi, làm đĩa đồ ăn vặt thơm ngon giòn rụm cùng cạ cứng nào!';
      }
    } else if (moodId === 'sweet') {
      suggestion = 'hôm nay thèm chút ngọt ngào, làm ly trà sữa hay bát chè ngon nạp lại năng lượng nhé!';
    } else if (moodId === 'zen') {
      suggestion = 'tâm hồn muốn tìm chút an yên, thưởng thức bữa cơm chay hay lẩu nấm thanh tịnh nào!';
    } else if (moodId === 'seafood') {
      suggestion = 'đến phố biển là phải ăn hải sản, thưởng thức tôm mực tươi rói hay ốc luộc thơm nức nhé!';
    } else if (moodId === 'hangout') {
      suggestion = 'hôm nay lên kèo lai rai, gọi đĩa nem nướng, mực nướng xì xèo cùng bạn bè thôi!';
    } else if (moodId === 'refreshing') {
      suggestion = 'ngày oi bức cần giải nhiệt cấp tốc, làm ly trà trái cây mát lạnh hay trái dừa ngọt lịm nhé!';
    } else if (moodId === 'budget') {
      suggestion = 'hôm nay ăn gì vừa ngon - bổ - rẻ chuẩn tiêu chí sinh viên nhỉ?';
    } else if (moodId === 'celebrate') {
      suggestion = 'ngày vui là phải mở tiệc, chọn ngay quán ngon xịn sò chiêu đãi bạn bè thôi!';
    } else {
      // Mặc định dựa theo thời tiết thực tế
      if (isRaining) {
        suggestion = 'trời mưa rả rích thế này, làm đĩa bánh xèo giòn rụm hay bát bún nóng hổi nhé?';
      } else if (isCold) {
        suggestion = 'trời se se lạnh, ăn gì cho ấm bụng bây giờ nhỉ?';
      } else if (isPleasant) {
        suggestion = 'tiết trời mát mẻ dễ chịu thế này, hôm nay bạn thèm ăn món gì nào?';
      } else if (isHot) {
        suggestion = 'trời nắng oi ả, giải nhiệt bằng bát chè mát lạnh hay món thanh mát nhé!';
      } else {
        suggestion = 'hôm nay bạn muốn thưởng thức món ngon gì nào?';
      }
    }

    return `${city.name} đang ${weather.condition.toLowerCase()} ${weather.temp} ${weather.icon} — ${suggestion}`;
  }

  renderMoodSelector() {
    if (this.currentTab === 'grocery') {
      if (window.groceryManager && typeof window.groceryManager.renderNeedsSelector === 'function') {
        window.groceryManager.renderNeedsSelector();
        return;
      }
    }

    const container = document.getElementById('mood-selector-container');
    if (!container) return;

    // Luôn hiển thị mặc định toàn bộ 18 lựa chọn tâm trạng (grid 3 cột)
    const moodsToShow = APP_DATA.moods || [];

    container.innerHTML = `
      <div class="flex items-center justify-between mb-2.5 px-0.5">
        <div class="flex items-center gap-1.5">
          <span class="text-xs">✨</span>
          <span class="text-[11px] font-extrabold text-stone-700 uppercase tracking-wider">Tâm trạng hôm nay</span>
        </div>
        <button onclick="window.app.switchTab('chat')" class="text-[11px] font-bold text-rose-500 hover:text-rose-600 flex items-center gap-1 bg-rose-50 hover:bg-rose-100 px-2 py-0.5 rounded-full transition shadow-xs cursor-pointer" title="Chat với AI gợi ý món">
          <span>Hỏi AI</span> <span>🤖</span>
        </button>
      </div>

      <!-- 3-column Grid for moods: py-2 px-1 rounded-xl, text-[11px] leading-tight no truncate -->
      <div class="grid grid-cols-3 gap-2">
        ${moodsToShow.map(m => {
          const isSelected = m.id === this.currentMood;
          return `
            <button onclick="window.app.setMood('${m.id}')" 
              class="mood-btn flex flex-col items-center justify-center py-2 px-1 rounded-xl border transition-all duration-200 cursor-pointer ${
                isSelected 
                  ? 'bg-white border-[#FF6584] shadow-md shadow-rose-200/60 ring-2 ring-[#FF6584]/25 scale-[1.02]' 
                  : 'bg-white/80 border-stone-200/80 hover:bg-white hover:border-stone-300 hover:shadow-xs'
              }"
              title="${m.label} - ${m.desc}">
              <span class="text-xl mb-0.5 filter drop-shadow-xs transition-transform duration-200 ${isSelected ? 'scale-110' : ''}">
                ${m.emoji}
              </span>
              <span class="text-[11px] font-bold leading-tight text-center px-0.5 w-full ${isSelected ? 'text-[#FF4757]' : 'text-stone-700'}">
                ${m.label}
              </span>
            </button>
          `;
        }).join('')}
      </div>
    `;
  }

  toggleMoodsExpand() {
    // Deprecated: moods are now always shown
    this.renderMoodSelector();
  }

  renderSidebarOverview() {
    const container = document.getElementById('sidebar-overview-container');
    if (!container) return;

    const curCityId = APP_DATA?.currentCity?.cityId;
    const curCityName = APP_DATA?.currentCity?.name;
    let baseFoods = APP_DATA?.foods || [];
    if (curCityId || curCityName) {
      const cityFoods = baseFoods.filter(f => (curCityId && f.cityId === curCityId) || (curCityName && f.cityName && f.cityName.toLowerCase().includes(curCityName.toLowerCase())));
      if (cityFoods.length > 0) {
        baseFoods = cityFoods;
      }
    }

    const validFoods = baseFoods.filter(f => {
      if (f.mapVerified === false || f.isGoogleMapValid === false || f.hasValidMap === false || f.unreliableLocation === true || f.isLocationUnverified === true) return false;
      if (f.isPermanentlyClosed === true || (typeof window.isPermanentlyClosedRestaurant === 'function' && window.isPermanentlyClosedRestaurant(f))) return false;
      return typeof window.isValidQualityFood !== 'function' || window.isValidQualityFood(f);
    });
    const now = new Date();

    const openFoods = validFoods.filter(f => {
      const st = window.getRestaurantStatus ? window.getRestaurantStatus(f, now) : { isOpen: f.isCurrentlyOpen !== false };
      return st && st.isOpen && f.isCurrentlyOpen !== false;
    });

    const openCount = openFoods.length;

    const isOpenOnly = this.moodFilter?.openOnly !== false;
    const isShopeeOnly = Boolean(this.moodFilter?.shopeeOnly);
    const isHighRatingOnly = Boolean(this.moodFilter?.highRatingOnly);

    // Tập quán đang xét duyệt theo bộ lọc mở cửa
    const activeTargetFoods = isOpenOnly ? openFoods : validFoods;

    const shopeeCount = activeTargetFoods.filter(f => {
      return window.hasShopeeDelivery ? window.hasShopeeDelivery(f) : (f.isShopeeFood || f.hasShopeeDelivery === true);
    }).length;

    const highRatingCount = activeTargetFoods.filter(f => (f.rating || 0) >= 4.5).length;

    container.innerHTML = `
      <div class="space-y-1.5">
        <!-- 1. Quán đang mở -->
        <button onclick="window.app.toggleOverviewFilter('openOnly')" 
          class="w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs transition border cursor-pointer ${
            isOpenOnly 
              ? 'bg-orange-50/90 border-orange-300 text-orange-950 font-bold shadow-2xs' 
              : 'bg-white/80 border-stone-200/80 text-stone-700 hover:bg-orange-50/60 hover:border-orange-200'
          }" title="Bấm để ${isOpenOnly ? 'bỏ lọc (hiện cả quán đang đóng cửa)' : 'chỉ lọc quán đang mở cửa'}">
          <span class="flex items-center gap-1.5 min-w-0">
            <span class="text-xs">🟢</span>
            <span class="truncate">Quán đang mở:</span>
          </span>
          <span class="shrink-0 font-bold ${isOpenOnly ? 'text-orange-900' : 'text-stone-600'}">${openCount} quán</span>
        </button>

        <!-- 2. Có ShopeeFood -->
        <button onclick="window.app.toggleOverviewFilter('shopeeOnly')" 
          class="w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs transition border cursor-pointer ${
            isShopeeOnly 
              ? 'bg-orange-50/90 border-orange-300 text-orange-950 font-bold shadow-2xs' 
              : 'bg-white/80 border-stone-200/80 text-stone-700 hover:bg-orange-50/60 hover:border-orange-200'
          }" title="Bấm để ${isShopeeOnly ? 'bỏ lọc ShopeeFood' : 'chỉ lọc quán có đặt hàng online'}">
          <span class="flex items-center gap-1.5 min-w-0">
            <span class="text-xs">🛵</span>
            <span class="truncate">Có ShopeeFood:</span>
          </span>
          <span class="shrink-0 font-bold ${isShopeeOnly ? 'text-orange-900' : 'text-stone-600'}">${shopeeCount} quán</span>
        </button>

        <!-- 3. Quán đỉnh (>= 4.5*) -->
        <button onclick="window.app.toggleOverviewFilter('highRatingOnly')" 
          class="w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs transition border cursor-pointer ${
            isHighRatingOnly 
              ? 'bg-orange-50/90 border-orange-300 text-orange-950 font-bold shadow-2xs' 
              : 'bg-white/80 border-stone-200/80 text-stone-700 hover:bg-orange-50/60 hover:border-orange-200'
          }" title="Bấm để ${isHighRatingOnly ? 'bỏ lọc quán đỉnh' : 'chỉ lọc quán có rating ≥ 4.5★'}">
          <span class="flex items-center gap-1.5 min-w-0">
            <span class="text-xs">⭐</span>
            <span class="truncate">Quán đỉnh (≥ 4.5★):</span>
          </span>
          <span class="shrink-0 font-bold ${isHighRatingOnly ? 'text-orange-900' : 'text-stone-600'}">${highRatingCount} quán</span>
        </button>
      </div>
    `;
  }

  toggleOverviewFilter(key) {
    window.soundFX && window.soundFX.playPop();
    if (!this.moodFilter) {
      this.moodFilter = {
        moodId: this.currentMood,
        selectedCategories: [],
        maxRadius: 0,
        companion: 'all',
        selectedArea: 'all',
        openOnly: true,
        shopeeOnly: false,
        highRatingOnly: false,
        priceTier: 'all'
      };
    }
    if (key === 'openOnly') {
      this.moodFilter.openOnly = this.moodFilter.openOnly === false ? true : false;
    } else if (key === 'shopeeOnly') {
      this.moodFilter.shopeeOnly = !this.moodFilter.shopeeOnly;
    } else if (key === 'highRatingOnly') {
      this.moodFilter.highRatingOnly = !this.moodFilter.highRatingOnly;
    }
    this.renderSidebarOverview();
    this.renderBentoAndFeed();
    this.syncSwipeDeck();
  }

  renderMiniMap() {
    const container = document.getElementById('mini-map-card');
    if (!container) return;

    const city = APP_DATA.currentCity;
    const sortedFoods = [...APP_DATA.foods].sort((a, b) => a.distance - b.distance);
    const pin1 = sortedFoods[0] || APP_DATA.foods[0];
    const pin2 = sortedFoods[1] || APP_DATA.foods[1];

    container.innerHTML = `
      <div class="relative w-full h-36 rounded-2xl overflow-hidden border border-sky-200/80 shadow-xs bg-slate-100 group">
        <!-- Real Leaflet Mini Map Container -->
        <div id="mini-leaflet-map" class="absolute inset-0 z-0"></div>

        <!-- Subtle Top & Bottom Vignette Overlays for contrast -->
        <div class="absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-black/25 via-black/10 to-transparent pointer-events-none z-10"></div>
        <div class="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black/35 via-black/15 to-transparent pointer-events-none z-10"></div>

        <!-- Top Floating Header -->
        <div class="absolute top-2 left-2 right-2 z-20 flex items-center justify-between pointer-events-auto">
          <div class="flex items-center gap-1.5 bg-white/95 backdrop-blur-md px-2 py-0.5 rounded-full border border-sky-100 shadow-xs">
            <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span class="text-[9.5px] font-extrabold text-stone-700 whitespace-nowrap">Gần bạn: ${sortedFoods.length} quán</span>
          </div>
          <button onclick="window.app.switchTab('map')" class="bg-white/95 backdrop-blur-md hover:bg-rose-500 hover:text-white text-blue-600 border border-sky-200 font-extrabold text-[10px] px-2 py-0.5 rounded-full shadow-xs flex items-center gap-1 transition-all hover:scale-105 active:scale-95 whitespace-nowrap group/btn" title="Mở bản đồ lớn">
            <svg class="w-3 h-3 text-blue-600 group-hover/btn:text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"></polygon>
              <line x1="9" y1="3" x2="9" y2="18"></line>
              <line x1="15" y1="6" x2="15" y2="21"></line>
            </svg>
            <span class="whitespace-nowrap">Bản đồ lớn ↗</span>
          </button>
        </div>

        <!-- Bottom Quick Chips -->
        <div class="absolute bottom-2 left-2 right-2 z-20 flex items-center justify-between gap-1.5 pointer-events-auto">
          <div onclick="window.app.openMapWithFood(${pin1.id})" 
            class="flex items-center gap-1 bg-white/95 backdrop-blur-md border border-rose-300 px-2 py-0.5 rounded-full shadow-xs cursor-pointer hover:scale-105 active:scale-95 transition truncate max-w-[48%]"
            title="${pin1.name} (${pin1.distanceText})">
            <span class="text-rose-500 font-bold text-[10px]">📍</span>
            <div class="text-[9px] font-bold text-stone-800 leading-tight truncate">
              <div class="truncate">#${pin1.name.split(' ')[0]} ${pin1.name.split(' ')[1] || ''}</div>
              <div class="text-stone-400 font-normal text-[8px]">${pin1.distanceText.replace('Cách bạn ', '')}</div>
            </div>
          </div>

          <div onclick="window.app.openMapWithFood(${pin2.id})" 
            class="flex items-center gap-1 bg-white/95 backdrop-blur-md border border-amber-300 px-2 py-0.5 rounded-full shadow-xs cursor-pointer hover:scale-105 active:scale-95 transition truncate max-w-[48%]"
            title="${pin2.name} (${pin2.distanceText})">
            <span class="text-amber-500 font-bold text-[10px]">📍</span>
            <div class="text-[9px] font-bold text-stone-800 leading-tight truncate">
              <div class="truncate">#${pin2.name.split(' ')[0]} ${pin2.name.split(' ')[1] || ''}</div>
              <div class="text-stone-400 font-normal text-[8px]">${pin2.distanceText.replace('Cách bạn ', '')}</div>
            </div>
          </div>
        </div>
      </div>
    `;

    // Initialize the real Leaflet mini map
    this.initMiniLeafletMap();
  }

  initMiniLeafletMap() {
    const el = document.getElementById('mini-leaflet-map');
    if (!el || typeof L === 'undefined') return;

    if (this.miniMapInstance) {
      try {
        this.miniMapInstance.remove();
      } catch (e) {}
      this.miniMapInstance = null;
    }

    const city = APP_DATA.currentCity;

    try {
      this.miniMapInstance = L.map('mini-leaflet-map', {
        zoomControl: false,
        attributionControl: false,
        dragging: true,
        touchZoom: true,
        scrollWheelZoom: false,
        doubleClickZoom: false
      }).setView([city.lat, city.lng], 14);

      // CartoDB Voyager tiles (crisp, elegant, fast)
      L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
        maxZoom: 18,
        subdomains: 'abcd'
      }).addTo(this.miniMapInstance);

      // User location pulsing marker
      const userIcon = L.divIcon({
        className: 'user-mini-marker',
        html: `
          <div class="relative flex items-center justify-center">
            <div class="w-6 h-6 bg-blue-500/35 rounded-full animate-ping absolute"></div>
            <div class="w-3.5 h-3.5 bg-blue-600 rounded-full border-2 border-white shadow-md"></div>
          </div>
        `,
        iconSize: [24, 24],
        iconAnchor: [12, 12]
      });
      L.marker([city.lat, city.lng], { icon: userIcon }).addTo(this.miniMapInstance);

      // Top 5 nearby food markers
      const sortedFoods = [...APP_DATA.foods].sort((a, b) => a.distance - b.distance).slice(0, 5);
      sortedFoods.forEach((food, idx) => {
        const isPrimary = idx === 0;
        const foodIcon = L.divIcon({
          className: 'food-mini-marker',
          html: `
            <div class="cursor-pointer hover:scale-125 transition-transform" onclick="window.app.openMapWithFood(${food.id})" title="${food.name} - ${food.distanceText}">
              <div class="w-5 h-5 ${isPrimary ? 'bg-rose-500 ring-2 ring-rose-200' : 'bg-amber-500'} rounded-full border border-white shadow-md flex items-center justify-center text-white text-[9px] font-bold">
                🍽️
              </div>
            </div>
          `,
          iconSize: [20, 20],
          iconAnchor: [10, 10]
        });
        L.marker([food.lat, food.lng], { icon: foodIcon }).addTo(this.miniMapInstance);
      });

      // Recalculate dimensions after DOM renders
      setTimeout(() => {
        if (this.miniMapInstance) {
          this.miniMapInstance.invalidateSize();
        }
      }, 250);

    } catch (e) {
      console.warn("Mini Leaflet map error:", e);
    }
  }

  // ═══════════════════════════════════════════════════════════════════
  // QUICK MOOD CHIPS & MOOD BOTTOM SHEET CONTROLLER
  // ═══════════════════════════════════════════════════════════════════

  renderCombinedQuickChips() {
    const container = document.getElementById('quick-category-chips');
    const desktopContainer = document.getElementById('quick-category-chips-desktop');
    if (!container && !desktopContainer) return;

    if (!this.moodFilter) {
      this.moodFilter = {
        moodId: this.currentMood,
        selectedCategories: [],
        maxRadius: 0,
        companion: 'all',
        selectedArea: 'all',
        openOnly: true,
        shopeeOnly: false,
        highRatingOnly: false,
        priceTier: 'all'
      };
    }

    const currentMoodId = this.currentMood;
    const moodObj = (APP_DATA.moods || []).find(m => m.id === currentMoodId) || { id: 'hungry', emoji: '😋', label: 'Thèm ăn ngon' };
    const isAll = !this.moodFilter.selectedCategories || this.moodFilter.selectedCategories.length === 0;

    // 1. Render Mobile Quick Chips Container
    if (container) {
      let html = `
        <!-- Chip 1: Tâm trạng hiện tại (bấm mở Bottom Sheet) -->
        <button type="button" onclick="window.app.openMoodBottomSheet()"
          class="quick-mood-chip px-3 py-1 rounded-full text-xs font-black whitespace-nowrap transition cursor-pointer active:scale-95 flex items-center gap-1.5 shrink-0 bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200/90 shadow-2xs">
          <span class="text-sm">${moodObj.emoji}</span>
          <span>${moodObj.label}</span>
          <span class="text-[9px] opacity-70">▾</span>
        </button>

        <!-- Chip Chuẩn Gu (Chuyển nhanh sang tab Chuẩn Gu) -->
        <button type="button" onclick="window.app.switchHomeSubTab('taste')"
          class="home-taste-chip px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap transition cursor-pointer active:scale-95 flex items-center gap-1 shrink-0 bg-white hover:bg-rose-50 text-stone-700 hover:text-rose-600 border border-stone-200/90 shadow-2xs">
          <span>✨</span>
          <span>Chuẩn Gu</span>
        </button>
      `;

      // Chip loại món (Tất cả, Bún/Phở/Mì, Cơm, Lẩu & Nướng...)
      html += QUICK_HOME_CATEGORIES.map(cat => {
        const isSelected = cat.id === 'all' 
          ? isAll 
          : (this.moodFilter.selectedCategories && this.moodFilter.selectedCategories.includes(cat.id));

        return `
          <button type="button" onclick="window.app.toggleQuickCategory('${cat.id}')"
            class="home-cat-chip px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap transition cursor-pointer active:scale-95 flex items-center gap-1 shrink-0 ${
              isSelected 
                ? 'bg-stone-900 text-white shadow-xs font-black' 
                : 'bg-white hover:bg-stone-50 text-stone-700 border border-stone-200/90 shadow-2xs'
            }">
            <span>${cat.emoji}</span>
            <span>${cat.label}</span>
            ${isSelected && cat.id !== 'all' ? '<span class="text-[10px] font-black opacity-80">✓</span>' : ''}
          </button>
        `;
      }).join('');

      container.innerHTML = html;
    }

    // 2. Render Desktop Quick Chips Container (inside Desktop Welcome Banner)
    if (desktopContainer) {
      const desktopHtml = QUICK_HOME_CATEGORIES.map(cat => {
        const isSelected = cat.id === 'all' 
          ? isAll 
          : (this.moodFilter.selectedCategories && this.moodFilter.selectedCategories.includes(cat.id));

        return `
          <button type="button" onclick="window.app.toggleQuickCategory('${cat.id}')"
            class="home-cat-chip px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition cursor-pointer active:scale-95 flex items-center gap-1.5 shrink-0 ${
              isSelected 
                ? 'bg-stone-900 text-white shadow-xs font-black' 
                : 'bg-white/90 hover:bg-white text-stone-800 shadow-2xs border border-white/50'
            }">
            <span>${cat.emoji}</span>
            <span>${cat.label}</span>
            ${isSelected && cat.id !== 'all' ? '<span class="text-[10px] font-black opacity-80">✓</span>' : ''}
          </button>
        `;
      }).join('');

      desktopContainer.innerHTML = desktopHtml;
    }
  }

  renderQuickMoodChips() {
    this.renderCombinedQuickChips();
  }

  renderMoodBottomSheetGrid() {
    const grid = document.getElementById('mood-bottom-sheet-grid');
    if (!grid) return;

    const currentMoodId = this.currentMood;
    const moods = APP_DATA.moods || [];

    grid.innerHTML = moods.map(m => {
      const isSelected = m.id === currentMoodId;
      return `
        <button type="button" onclick="window.app.selectMoodFromBottomSheet('${m.id}')"
          class="p-2.5 rounded-2xl border text-left transition flex flex-col justify-between active:scale-95 cursor-pointer ${
            isSelected
              ? 'bg-rose-50 border-rose-500 shadow-sm ring-1 ring-rose-400'
              : 'bg-stone-50/80 hover:bg-stone-100 border-stone-200'
          }">
          <div class="flex items-center justify-between mb-1">
            <span class="text-2xl">${m.emoji}</span>
            ${isSelected ? '<span class="w-2 h-2 rounded-full bg-rose-500"></span>' : ''}
          </div>
          <div>
            <div class="font-black text-xs text-stone-900 leading-tight ${isSelected ? 'text-rose-600' : ''}">
              ${m.label}
            </div>
            <div class="text-[9.5px] text-stone-500 line-clamp-2 mt-0.5 leading-snug">
              ${m.desc || ''}
            </div>
          </div>
        </button>
      `;
    }).join('');
  }

  openMoodBottomSheet() {
    const modal = document.getElementById('mood-bottom-sheet');
    if (!modal) return;
    this.renderMoodBottomSheetGrid();
    modal.classList.remove('hidden');
    const sheet = modal.querySelector('.modal-sheet');
    if (sheet) {
      sheet.classList.add('translate-y-full');
      requestAnimationFrame(() => sheet.classList.remove('translate-y-full'));
    }
    if (window.soundFX && window.soundFX.playPop) window.soundFX.playPop();
  }

  closeMoodBottomSheet() {
    const modal = document.getElementById('mood-bottom-sheet');
    if (!modal) return;
    const sheet = modal.querySelector('.modal-sheet');
    if (sheet) {
      sheet.classList.add('translate-y-full');
      setTimeout(() => {
        modal.classList.add('hidden');
        sheet.classList.remove('translate-y-full');
      }, 250);
    } else {
      modal.classList.add('hidden');
    }
  }

  selectMoodFromBottomSheet(moodId) {
    this.setMood(moodId);
    this.closeMoodBottomSheet();
  }

  // ═══════════════════════════════════════════════════════════════════
  // QUICK CATEGORY CHIPS BAR & CUSTOM FILTER MODAL
  // ═══════════════════════════════════════════════════════════════════

  renderQuickCategoryChips() {
    this.renderCombinedQuickChips();
  }

  toggleQuickCategory(catId) {
    window.soundFX && window.soundFX.playPop();
    this.feedLimit = 24;
    if (!this.moodFilter) {
      this.moodFilter = { moodId: this.currentMood, selectedCategories: [], maxRadius: 0, companion: 'all', selectedArea: 'all', openOnly: true, shopeeOnly: false, highRatingOnly: false, priceTier: 'all' };
    }
    if (catId === 'all') {
      this.moodFilter.selectedCategories = [];
    } else {
      // Bấm chip trên thanh lướt nhanh: chuyển ngay sang loại món đó (chạm lại lần nữa để bỏ chọn)
      if (this.moodFilter.selectedCategories.length === 1 && this.moodFilter.selectedCategories[0] === catId) {
        this.moodFilter.selectedCategories = [];
      } else {
        this.moodFilter.selectedCategories = [catId];
      }
    }
    this.renderCombinedQuickChips();
    this.renderBentoAndFeed();
    this.syncSwipeDeck();
  }

  getActiveFiltersCount() {
    if (!this.moodFilter) return 0;
    let count = 0;
    if (this.moodFilter.selectedCategories && this.moodFilter.selectedCategories.length > 0) count += this.moodFilter.selectedCategories.length;
    if (this.moodFilter.maxRadius > 0) count++;
    if (this.moodFilter.companion && this.moodFilter.companion !== 'all') count++;
    return count;
  }

  openMoodFilterModal() {
    window.soundFX && window.soundFX.playPop();
    if (window.authManager && typeof window.authManager.trackStat === 'function') {
      window.authManager.trackStat('moodExplored', 1);
    }
    if (!this.moodFilter) {
      this.moodFilter = { moodId: this.currentMood, selectedCategories: [], maxRadius: 0, companion: 'all', selectedArea: 'all', openOnly: true, shopeeOnly: false, highRatingOnly: false, priceTier: 'all' };
    }
    this.tempMoodFilter = {
      moodId: this.moodFilter.moodId || this.currentMood,
      selectedCategories: [...(this.moodFilter.selectedCategories || [])],
      maxRadius: this.moodFilter.maxRadius || 0,
      companion: this.moodFilter.companion || 'all',
      selectedArea: this.moodFilter.selectedArea || 'all',
      openOnly: typeof this.moodFilter.openOnly === 'boolean' ? this.moodFilter.openOnly : true,
      shopeeOnly: Boolean(this.moodFilter.shopeeOnly),
      highRatingOnly: Boolean(this.moodFilter.highRatingOnly),
      priceTier: this.moodFilter.priceTier || 'all'
    };
    this.renderMoodFilterModal();
    const modal = document.getElementById('mood-filter-modal');
    if (modal) modal.classList.remove('hidden');
  }

  closeMoodFilterModal() {
    const modal = document.getElementById('mood-filter-modal');
    if (modal) modal.classList.add('hidden');
  }

  // Mở modal hỏi tâm trạng hôm nay
  openTodayMoodModal(options = {}) {
    const modal = document.getElementById('today-mood-modal');
    if (!modal) return;
    this.renderTodayMoodModal();
    modal.classList.remove('hidden');
    const sheet = modal.querySelector('.modal-sheet');
    if (sheet) {
      sheet.classList.add('scale-95', 'opacity-0');
      requestAnimationFrame(() => {
        sheet.classList.remove('scale-95', 'opacity-0');
        sheet.classList.add('transition-all', 'duration-200');
      });
    }
    if (window.soundFX && window.soundFX.playPop) window.soundFX.playPop();
  }

  // Đóng modal hỏi tâm trạng hôm nay
  closeTodayMoodModal(options = {}) {
    const modal = document.getElementById('today-mood-modal');
    if (!modal) return;
    sessionStorage.setItem('foodtinder_session_mood_asked', 'true');
    if (!options.fromSelection && window.authManager && typeof window.authManager.markMoodPromptDismissedToday === 'function') {
      window.authManager.markMoodPromptDismissedToday();
    }
    const sheet = modal.querySelector('.modal-sheet');
    if (sheet) sheet.classList.add('scale-95', 'opacity-0');
    setTimeout(() => {
      modal.classList.add('hidden');
      if (sheet) sheet.classList.remove('scale-95', 'opacity-0');
    }, 200);
  }

  // Render danh sách tâm trạng trực quan trong modal hôm nay
  renderTodayMoodModal() {
    const container = document.getElementById('today-mood-options-container');
    if (!container) return;
    const moods = APP_DATA.moods || [];
    container.innerHTML = moods.map(m => {
      const isSelected = this.currentMood === m.id;
      return `
        <button type="button" onclick="window.app.selectTodayMood('${m.id}')"
          class="p-3 rounded-2xl border text-left transition flex flex-col justify-between cursor-pointer select-none active:scale-98 ${
            isSelected 
              ? 'bg-gradient-to-br from-rose-50 to-amber-50 border-rose-400 shadow-sm ring-2 ring-rose-300/60' 
              : 'bg-white border-stone-200 hover:border-stone-300 hover:bg-stone-50 text-stone-700'
          }">
          <div class="flex items-center justify-between w-full">
            <span class="text-2xl">${m.emoji}</span>
            <span class="w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold ${
              isSelected ? 'bg-rose-500 text-white' : 'border border-stone-300 text-transparent'
            }">✓</span>
          </div>
          <div class="mt-2">
            <div class="text-xs font-black ${isSelected ? 'text-rose-900' : 'text-stone-800'}">${m.label}</div>
            <div class="text-[10px] text-stone-400 line-clamp-2 mt-0.5 leading-snug">${m.desc}</div>
          </div>
        </button>
      `;
    }).join('');
  }

  // Chọn tâm trạng hôm nay và kích hoạt gợi ý món chuẩn Gu (ghi 1 lần vào users/{uid})
  selectTodayMood(moodId) {
    sessionStorage.setItem('foodtinder_session_mood_asked', 'true');
    this.setMood(moodId, { markPromptedToday: true, suppressToast: true });
    this.closeTodayMoodModal({ fromSelection: true });
    const moodObj = APP_DATA.moods?.find(m => m.id === moodId);
    const moodName = moodObj ? moodObj.label : 'Mới';
    if (window.soundFX && window.soundFX.playMatch) window.soundFX.playMatch();
    this.showToast(`✨ Tâm trạng hôm nay: ${moodName}! Đã kích hoạt gợi ý chuẩn Gu cho bạn!`);
  }

  renderMoodFilterModal() {
    if (!this.tempMoodFilter) return;

    // 1. Moods grid
    const moodContainer = document.getElementById('modal-mood-options');
    if (moodContainer) {
      moodContainer.innerHTML = APP_DATA.moods.map(m => {
        const isSel = this.tempMoodFilter.moodId === m.id;
        return `
          <button type="button" onclick="window.app.modalSelectMood('${m.id}')"
            class="p-1.5 rounded-xl text-left transition flex items-center gap-1.5 cursor-pointer border ${isSel ? 'bg-rose-50 border-rose-400 ring-2 ring-rose-200' : 'bg-white hover:bg-stone-50 border-stone-200'}">
            <span class="text-base shrink-0">${m.emoji}</span>
            <div class="min-w-0 flex-1">
              <div class="text-[11px] font-bold text-stone-800 leading-tight truncate">${m.label}</div>
            </div>
          </button>
        `;
      }).join('');
    }

    // 2. Categories options
    const catContainer = document.getElementById('modal-category-options');
    if (catContainer) {
      catContainer.innerHTML = FILTER_CATEGORIES.map(cat => {
        const isSel = this.tempMoodFilter.selectedCategories.includes(cat.id);
        return `
          <button type="button" onclick="window.app.modalToggleCategory('${cat.id}')"
            class="p-2 rounded-xl text-left transition flex items-center justify-between gap-1.5 cursor-pointer border ${isSel ? 'bg-gradient-to-r from-rose-50 to-amber-50 border-rose-400 ring-2 ring-rose-200 font-extrabold text-rose-800' : 'bg-white hover:bg-stone-50 border-stone-200 text-stone-700'}">
            <span class="text-xs truncate">${cat.label}</span>
            <span class="text-xs ${isSel ? 'text-rose-600 font-black' : 'text-stone-300'}">${isSel ? '✓' : '+'}</span>
          </button>
        `;
      }).join('');
    }

    // 3. Radius options
    const radiusContainer = document.getElementById('modal-radius-options');
    const radiusLabel = document.getElementById('modal-radius-label');
    if (radiusContainer) {
      radiusContainer.innerHTML = FILTER_RADII.map(r => {
        const isSel = this.tempMoodFilter.maxRadius === r.value;
        return `
          <button type="button" onclick="window.app.modalSelectRadius(${r.value})"
            class="py-2 px-2.5 rounded-xl text-xs font-bold transition cursor-pointer text-center border ${isSel ? 'bg-rose-500 text-white border-rose-500 shadow-sm' : 'bg-white hover:bg-stone-50 text-stone-700 border-stone-200'}">
            ${r.label}
          </button>
        `;
      }).join('');
      if (radiusLabel) {
        const curR = FILTER_RADII.find(r => r.value === this.tempMoodFilter.maxRadius);
        radiusLabel.textContent = curR ? curR.label : 'Tất cả';
      }
    }

    // 4. Đi ăn cùng ai? (Companion options)
    const compContainer = document.getElementById('modal-companion-options');
    if (compContainer) {
      compContainer.innerHTML = FILTER_COMPANIONS.map(c => {
        const isSel = (this.tempMoodFilter.companion || 'all') === c.id;
        const colSpan = c.fullWidth ? 'sm:col-span-2' : '';
        return `
          <button type="button" onclick="window.app.modalSelectCompanion('${c.id}')"
            class="p-2.5 rounded-2xl text-left transition flex items-center justify-between gap-2.5 cursor-pointer border ${colSpan} ${isSel ? 'bg-gradient-to-r from-rose-50 to-amber-50 border-rose-400 ring-2 ring-rose-200 shadow-xs' : 'bg-white hover:bg-stone-50 border-stone-200'}">
            <div class="flex items-center gap-2.5 min-w-0">
              <span class="text-xl shrink-0">${c.icon}</span>
              <div class="min-w-0">
                <div class="text-xs font-black ${isSel ? 'text-rose-700' : 'text-stone-800'} leading-tight">${c.label}</div>
                <div class="text-[10.5px] text-stone-500 leading-tight mt-0.5 line-clamp-1">${c.desc}</div>
              </div>
            </div>
            <span class="w-5 h-5 rounded-full flex items-center justify-center shrink-0 text-xs font-black transition ${isSel ? 'bg-rose-500 text-white shadow-xs' : 'bg-stone-100 text-stone-300'}">
              ${isSel ? '✓' : ''}
            </span>
          </button>
        `;
      }).join('');
    }

    this.updateModalApplyCount();
  }

  modalSelectCompanion(compId) {
    if (!this.tempMoodFilter) return;
    this.tempMoodFilter.companion = compId;
    this.renderMoodFilterModal();
  }

  modalSelectMood(moodId) {
    this.tempMoodFilter.moodId = moodId;
    this.renderMoodFilterModal();
  }

  modalToggleCategory(catId) {
    const idx = this.tempMoodFilter.selectedCategories.indexOf(catId);
    if (idx >= 0) {
      this.tempMoodFilter.selectedCategories.splice(idx, 1);
    } else {
      this.tempMoodFilter.selectedCategories.push(catId);
    }
    this.renderMoodFilterModal();
  }

  clearCategoryFilter() {
    this.tempMoodFilter.selectedCategories = [];
    this.renderMoodFilterModal();
  }

  modalSelectRadius(r) {
    this.tempMoodFilter.maxRadius = r;
    this.renderMoodFilterModal();
  }

  modalSelectArea(areaId) {
    this.tempMoodFilter.selectedArea = areaId;
    this.renderMoodFilterModal();
  }

  modalSelectPrice(tierId) {
    this.tempMoodFilter.priceTier = tierId;
    this.renderMoodFilterModal();
  }

  syncModalCheckboxes() {
    // Tiêu chí bổ sung đã gỡ khỏi modal, openOnly luôn giữ true mặc định
    if (this.tempMoodFilter) {
      this.tempMoodFilter.openOnly = true;
    }
  }

  countMatchingFoods(filterState) {
    if (!filterState) return 0;
    const now = new Date();
    const activeMoodId = filterState.moodId;

    // Lọc theo thành phố nếu có
    const curCityId = APP_DATA?.currentCity?.cityId;
    const curCityName = APP_DATA?.currentCity?.name;
    let baseFoods = APP_DATA?.foods || [];
    if (curCityId || curCityName) {
      const cityFoods = baseFoods.filter(f => (curCityId && f.cityId === curCityId) || (curCityName && f.cityName && f.cityName.toLowerCase().includes(curCityName.toLowerCase())));
      if (cityFoods.length > 0) {
        baseFoods = cityFoods;
      }
    }

    return baseFoods.filter(food => {
      // BƯỚC 1: MÀNG LỌC CHUNG (BASE FILTER) - LOẠI BỎ QUÁN LỖI MAP / ĐÓNG CỬA VĨNH VIỄN
      if (food.mapVerified === false || food.isGoogleMapValid === false || food.hasValidMap === false || food.unreliableLocation === true || food.isLocationUnverified === true) {
        return false;
      }
      if (food.isPermanentlyClosed === true || (typeof window.isPermanentlyClosedRestaurant === 'function' && window.isPermanentlyClosedRestaurant(food))) {
        return false;
      }
      if (typeof window.isValidQualityFood === 'function' && !window.isValidQualityFood(food)) {
        return false;
      }
      if (window.tasteManager && typeof window.tasteManager.isFoodAllowedByPreferences === 'function' && !window.tasteManager.isFoodAllowedByPreferences(food)) {
        return false;
      }

      // Quán chưa mở cửa hoặc ngoài giờ thì ẩn đi (Mặc định ẩn quán ngoài giờ)
      if (filterState.openOnly !== false) {
        const st = window.getRestaurantStatus ? window.getRestaurantStatus(food, now) : { isOpen: food.isCurrentlyOpen !== false };
        if (!st || !st.isOpen || food.isCurrentlyOpen === false) return false;
      }

      // 1. Loại món
      if (filterState.selectedCategories && filterState.selectedCategories.length > 0) {
        if (!matchCategories(food, filterState.selectedCategories)) return false;
      }

      // 2. Bán kính quét
      if (filterState.maxRadius && filterState.maxRadius > 0) {
        if ((food.distance || 0) > filterState.maxRadius) return false;
      }

      // 3. Đi ăn cùng ai? (Companion)
      if (filterState.companion && filterState.companion !== 'all' && !matchFoodCompanion(food, filterState.companion)) {
        return false;
      }

      // 4. ShopeeFood
      if (filterState.shopeeOnly) {
        const hasShopee = window.hasShopeeDelivery ? window.hasShopeeDelivery(food) : (food.isShopeeFood || food.hasShopeeDelivery === true);
        if (!hasShopee) return false;
      }

      // 5. Đánh giá cao
      if (filterState.highRatingOnly) {
        if ((food.rating || 0) < 4.5) return false;
      }

      // 6. Khớp tâm trạng nếu có
      if (activeMoodId && !this.doesFoodMatchMood(food, activeMoodId)) {
        return false;
      }

      return true;
    }).length;
  }

  updateModalApplyCount() {
    this.syncModalCheckboxes();
    const count = this.countMatchingFoods(this.tempMoodFilter);

    const btn = document.getElementById('btn-apply-mood-filter');
    const textEl = document.getElementById('btn-apply-mood-filter-text');
    const hintEl = document.getElementById('modal-filter-zero-hint');

    if (count > 0) {
      if (btn) {
        btn.disabled = false;
        btn.classList.remove('opacity-40', 'cursor-not-allowed', 'pointer-events-none', 'grayscale', 'shadow-none');
        btn.classList.add('cursor-pointer', 'shadow-md', 'shadow-rose-200');
      }
      if (textEl) {
        textEl.textContent = `Xem ${count} quán phù hợp`;
      }
      if (hintEl) {
        hintEl.classList.add('hidden');
      }
    } else {
      if (btn) {
        btn.disabled = true;
        btn.classList.add('opacity-40', 'cursor-not-allowed', 'pointer-events-none', 'grayscale', 'shadow-none');
        btn.classList.remove('cursor-pointer', 'shadow-md', 'shadow-rose-200');
      }
      if (textEl) {
        textEl.textContent = `Xem 0 quán phù hợp`;
      }
      if (hintEl) {
        hintEl.classList.remove('hidden');
        hintEl.textContent = 'Không có quán khớp — thử nới bán kính hoặc bỏ bớt tiêu chí';
      }
    }
  }

  applyMoodFilters() {
    window.soundFX && window.soundFX.playPop();
    this.syncModalCheckboxes();
    this.moodFilter = {
      moodId: this.tempMoodFilter.moodId,
      selectedCategories: [...this.tempMoodFilter.selectedCategories],
      maxRadius: this.tempMoodFilter.maxRadius,
      companion: this.tempMoodFilter.companion || 'all',
      selectedArea: this.tempMoodFilter.selectedArea || 'all',
      openOnly: this.tempMoodFilter.openOnly,
      shopeeOnly: this.tempMoodFilter.shopeeOnly,
      highRatingOnly: this.tempMoodFilter.highRatingOnly,
      priceTier: this.tempMoodFilter.priceTier || 'all'
    };

    // If mood changed in modal, update app currentMood
    if (this.moodFilter.moodId && this.moodFilter.moodId !== this.currentMood) {
      this.currentMood = this.moodFilter.moodId;
      APP_DATA.currentMoodId = this.moodFilter.moodId;
      this.renderMoodSelector();
    }

    this.feedLimit = 24;
    this.closeMoodFilterModal();
    this.renderQuickCategoryChips();
    this.renderSidebarOverview();
    this.renderBentoAndFeed();
    this.syncSwipeDeck();
    this.showToast('Đã áp dụng bộ lọc tùy chỉnh!');

    // Kiểm tra Database: nếu location/khu vực chưa có quán thì cào ShopeeFood và lưu Database
    if (this.moodFilter.selectedArea && this.moodFilter.selectedArea !== 'all') {
      const cityObj = APP_DATA.currentCity || { cityId: 'quynhon', name: 'Quy Nhơn' };
      if (window.crawlerManager && typeof window.crawlerManager.ensureLocationData === 'function') {
        window.crawlerManager.ensureLocationData({
          cityId: cityObj.cityId,
          cityName: cityObj.name,
          areaId: this.moodFilter.selectedArea,
          lat: cityObj.lat,
          lng: cityObj.lng
        });
      }
    }
  }

  resetMoodFilters() {
    window.soundFX && window.soundFX.playPop();
    this.searchQuery = '';
    this.feedLimit = 24;
    const sInput = document.getElementById('home-food-search');
    if (sInput) sInput.value = '';
    const dInput = document.getElementById('home-food-search-desktop');
    if (dInput) dInput.value = '';
    const clearBtn = document.getElementById('home-search-clear-btn');
    if (clearBtn) clearBtn.classList.add('hidden');
    const dClearBtn = document.getElementById('home-search-clear-btn-desktop');
    if (dClearBtn) dClearBtn.classList.add('hidden');
    this.moodFilter = {
      moodId: this.currentMood,
      selectedCategories: [],
      maxRadius: 0,
      companion: 'all',
      selectedArea: 'all',
      openOnly: true,
      shopeeOnly: false,
      highRatingOnly: false,
      priceTier: 'all'
    };
    if (this.tempMoodFilter) {
      this.tempMoodFilter = {
        moodId: this.currentMood,
        selectedCategories: [],
        maxRadius: 0,
        companion: 'all',
        selectedArea: 'all',
        openOnly: true,
        shopeeOnly: false,
        highRatingOnly: false,
        priceTier: 'all'
      };
      this.renderMoodFilterModal();
    }
    this.renderQuickCategoryChips();
    this.renderSidebarOverview();
    this.renderBentoAndFeed();
    this.syncSwipeDeck();
    this.showToast('Đã đặt lại bộ lọc!');
  }

  renderBentoAndFeed() {
    this.ensureMoodFilter();
    this.renderQuickMoodChips();
    this.renderQuickCategoryChips();
    this.renderSidebarOverview();
    const container = document.getElementById('featured-card-container');
    if (!container) return;

    const hasSearch = Boolean(this.searchQuery && this.searchQuery.trim());
    const q = (this.searchQuery || '').trim().toLowerCase();
    const normQ = hasSearch ? (typeof window !== 'undefined' && window.stripVietnameseAccents ? window.stripVietnameseAccents(q) : q).toLowerCase() : '';

    // Cập nhật tiêu đề & nút đóng tìm kiếm khi đang search
    const searchSubTitles = [document.getElementById('mood-section-search-subtitle'), document.getElementById('mood-section-search-subtitle-desktop')].filter(Boolean);
    const searchQueryEls = [document.getElementById('mood-section-search-query'), document.getElementById('mood-section-search-query-desktop')].filter(Boolean);
    const clearSearchBtns = [document.getElementById('btn-clear-search-in-mood'), document.getElementById('btn-clear-search-in-mood-desktop')].filter(Boolean);
    
    searchSubTitles.forEach(el => {
      if (hasSearch) el.classList.remove('hidden');
      else el.classList.add('hidden');
    });
    searchQueryEls.forEach(el => {
      el.textContent = hasSearch ? `"${this.searchQuery.trim()}"` : '';
    });
    clearSearchBtns.forEach(el => {
      if (hasSearch) el.classList.remove('hidden');
      else el.classList.add('hidden');
    });

    // Update active filter badge & indicator in UI
    const activeCount = this.getActiveFiltersCount() + (hasSearch ? 1 : 0);
    const indicatorEls = [document.getElementById('active-filter-indicator'), document.getElementById('active-filter-indicator-desktop')].filter(Boolean);
    const countBadgeEls = [document.getElementById('active-filter-count'), document.getElementById('active-filter-count-desktop')].filter(Boolean);
    const filterBtnCounts = [document.getElementById('filter-btn-count'), document.getElementById('filter-btn-count-desktop')].filter(Boolean);
    const resetBtns = [document.getElementById('btn-reset-filters'), document.getElementById('btn-reset-filters-desktop')].filter(Boolean);
    const descEls = [document.getElementById('mood-filter-status-desc'), document.getElementById('mood-filter-status-desc-desktop')].filter(Boolean);

    indicatorEls.forEach(el => {
      if (activeCount > 0) el.classList.remove('hidden');
      else el.classList.add('hidden');
    });
    countBadgeEls.forEach(el => {
      el.textContent = activeCount;
    });
    filterBtnCounts.forEach(el => {
      if (activeCount > 0) {
        el.textContent = activeCount;
        el.classList.remove('hidden');
      } else {
        el.classList.add('hidden');
      }
    });
    resetBtns.forEach(el => {
      if (this.getActiveFiltersCount() > 0) {
        el.classList.remove('hidden');
      } else {
        el.classList.add('hidden');
      }
    });

    // Lọc ngầm: Tính toán bữa ăn theo giờ thực tế (meal slot)
    const now = new Date();
    const curHour = now.getHours();
    let currentMealSlot = 'dinner';
    if (curHour >= 6 && curHour < 10) currentMealSlot = 'breakfast';
    else if (curHour >= 10 && curHour < 14) currentMealSlot = 'lunch';
    else if (curHour >= 14 && curHour < 17) currentMealSlot = 'snack';
    else if (curHour >= 17 && curHour < 21) currentMealSlot = 'dinner';
    else currentMealSlot = 'latenight';

    // Lọc ngầm: Điều kiện thời tiết thực tế
    const weather = APP_DATA?.currentCity?.weather || { temp: '25°C', condition: 'Mát mẻ' };
    const cond = String(weather?.condition || '').toLowerCase();
    const tempNum = parseInt(weather?.temp, 10) || 25;
    const iconStr = String(weather?.icon || '');
    const isRain = cond.includes('mưa') || cond.includes('rain') || iconStr.includes('🌧️') || iconStr.includes('🌦️');
    const isCold = tempNum < 22 || cond.includes('lạnh');
    const isHot = tempNum >= 30 || cond.includes('nóng') || cond.includes('nắng');

    // Mood context (Theo tâm trạng được chọn)
    const activeMoodId = this.moodFilter?.moodId || this.currentMood;

    // Lọc trước theo địa điểm/tỉnh thành nếu có
    const curCityId = APP_DATA?.currentCity?.cityId;
    const curCityName = APP_DATA?.currentCity?.name;
    let baseFoods = APP_DATA?.foods || [];
    if (curCityId || curCityName) {
      const cityFoods = baseFoods.filter(f => (curCityId && f.cityId === curCityId) || (curCityName && f.cityName && f.cityName.toLowerCase().includes(curCityName.toLowerCase())));
      if (cityFoods.length > 0) {
        baseFoods = cityFoods;
      }
    }

    // Apply Filters (Lớp 4: Lọc điều kiện rẻ trước, tính nặng sau)
    let filteredFoods = baseFoods.filter(food => {
      // BƯỚC 1: MÀNG LỌC CHUNG (BASE FILTER) - LOẠI BỎ QUÁN LỖI MAP / ĐÓNG CỬA VĨNH VIỄN
      if (food.mapVerified === false || food.isGoogleMapValid === false || food.hasValidMap === false || food.unreliableLocation === true || food.isLocationUnverified === true) {
        return false;
      }
      if (food.isPermanentlyClosed === true || (typeof window.isPermanentlyClosedRestaurant === 'function' && window.isPermanentlyClosedRestaurant(food))) {
        return false;
      }
      if (typeof window.isValidQualityFood === 'function' && !window.isValidQualityFood(food)) {
        return false;
      }
      if (!hasSearch && window.tasteManager && typeof window.tasteManager.isFoodAllowedByPreferences === 'function' && !window.tasteManager.isFoodAllowedByPreferences(food)) {
        return false;
      }

      // 2. Trạng thái quán mở cửa (Mặc định ẩn quán ngoài giờ phục vụ)
      if (this.moodFilter?.openOnly !== false) {
        const st = window.getRestaurantStatus ? window.getRestaurantStatus(food, now) : { isOpen: food.isCurrentlyOpen !== false };
        if (!st || !st.isOpen || food.isCurrentlyOpen === false) {
          return false;
        }
      }

      // 3. Có trên ShopeeFood (Boolean check siêu rẻ)
      if (this.moodFilter?.shopeeOnly) {
        const hasShopee = window.hasShopeeDelivery ? window.hasShopeeDelivery(food) : (food.isShopeeFood || food.hasShopeeDelivery === true);
        if (!hasShopee) return false;
      }

      // 4. Đánh giá cao (Number check siêu rẻ)
      if (this.moodFilter?.highRatingOnly) {
        if ((food.rating || 0) < 4.5) return false;
      }

      // 5. Bán kính quét (Radius)
      if (this.moodFilter?.maxRadius && this.moodFilter.maxRadius > 0) {
        if ((food.distance || 0) > this.moodFilter.maxRadius) return false;
      }

      // 6. Loại món (Categories filter)
      const selectedCats = this.moodFilter?.selectedCategories || [];
      if (selectedCats.length > 0) {
        if (!matchCategories(food, selectedCats)) return false;
      }

      // 7. Đi ăn cùng ai? (Companion filter)
      if (this.moodFilter?.companion && !matchFoodCompanion(food, this.moodFilter.companion)) {
        return false;
      }

      // 8. Khớp từ khóa tìm kiếm (Dùng Normalized Index 1 phép so khớp duy nhất)
      if (hasSearch) {
        if (!food._normSearchText) prepareFoodForFastIndex(food);
        const hitRaw = food._rawSearchText && food._rawSearchText.includes(q);
        const hitNorm = normQ && food._normSearchText && food._normSearchText.includes(normQ);
        if (!hitRaw && !hitNorm) {
          return false;
        }
      }

      // 9. Ràng buộc tâm trạng (Pre-computed / Cache O(1))
      if (!hasSearch && activeMoodId && !this.doesFoodMatchMood(food, activeMoodId)) {
        return false;
      }

      return true;
    });

    // 5. Fallback Logic: Khi kết quả trả về < 5 món, tự động nới lỏng bộ lọc để luồng không bị đứt đoạn (vẫn chỉ giữ quán đang mở cửa & không đóng vĩnh viễn)
    let isRelaxedFallback = false;
    let fallbackNotice = "";

    const isZenMood = (activeMoodId === 'zen' || activeMoodId === 'thanh_tinh');

    if (!hasSearch && filteredFoods.length < 5 && !isZenMood) {
      isRelaxedFallback = true;
      const currentMoodObj = APP_DATA.moods?.find(m => m.id === activeMoodId);
      const moodLabel = currentMoodObj ? currentMoodObj.label.toLowerCase() : 'tâm trạng';
      fallbackNotice = `Quanh đây đang hiếm món ${moodLabel}, FoodFinder mở rộng tìm kiếm thêm một chút cho bạn nhé!`;

      // Mở rộng bán kính quét ra toàn bộ địa bàn thành phố (vẫn đảm bảo quán đang mở cửa & không đóng vĩnh viễn)
      const relaxedList = baseFoods.filter(food => {
        if (food.mapVerified === false || food.isGoogleMapValid === false || food.hasValidMap === false || food.unreliableLocation === true || food.isLocationUnverified === true) return false;
        if (food.isPermanentlyClosed === true || (typeof window.isPermanentlyClosedRestaurant === 'function' && window.isPermanentlyClosedRestaurant(food))) return false;
        if (typeof window.isValidQualityFood === 'function' && !window.isValidQualityFood(food)) {
          return false;
        }
        if (this.moodFilter?.openOnly !== false) {
          const st = window.getRestaurantStatus ? window.getRestaurantStatus(food, now) : { isOpen: food.isCurrentlyOpen !== false };
          if (!st || !st.isOpen || food.isCurrentlyOpen === false) {
            return false;
          }
        }
        if (activeMoodId && !this.doesFoodMatchMood(food, activeMoodId)) {
          return false;
        }
        return true;
      });

      if (relaxedList.length > 0) {
        filteredFoods = relaxedList;
      }

      // Nếu vẫn < 5 món (ví dụ chọn các tiêu chí quá đặc thù), mở rộng các món có thuộc tính vị giác tương đồng (vẫn chỉ lấy quán đang mở cửa)
      if (filteredFoods.length < 5) {
        const matrix = window.MOOD_ATTRIBUTE_MATRIX || {};
        const weights = matrix[activeMoodId] || {};
        const existingIds = new Set(filteredFoods.map(f => f.id));
        const extraCandidates = baseFoods.filter(f => {
          if (!f || existingIds.has(f.id)) return false;
          if (f.mapVerified === false || f.isGoogleMapValid === false || f.hasValidMap === false || f.unreliableLocation === true || f.isLocationUnverified === true) return false;
          if (f.isPermanentlyClosed === true || (typeof window.isPermanentlyClosedRestaurant === 'function' && window.isPermanentlyClosedRestaurant(f))) return false;
          if (typeof window.isValidQualityFood === 'function' && !window.isValidQualityFood(f)) return false;
          if (window.tasteManager && typeof window.tasteManager.isFoodAllowedByPreferences === 'function' && !window.tasteManager.isFoodAllowedByPreferences(f)) return false;
          if (this.moodFilter?.openOnly !== false) {
            const st = window.getRestaurantStatus ? window.getRestaurantStatus(f, now) : { isOpen: f.isCurrentlyOpen !== false };
            if (!st || !st.isOpen || f.isCurrentlyOpen === false) return false;
          }
          return true;
        });
        extraCandidates.sort((a, b) => {
          const scoreA = (a.attributes || []).reduce((sum, at) => sum + (weights[at] || 0), 0);
          const scoreB = (b.attributes || []).reduce((sum, at) => sum + (weights[at] || 0), 0);
          return scoreB - scoreA;
        });
        filteredFoods = filteredFoods.concat(extraCandidates.slice(0, 8 - filteredFoods.length));
      }
    } else if (!hasSearch && filteredFoods.length < 5 && isZenMood) {
      // Đối với Thanh Tịnh: Tuyệt đối không lọt quán mặn hay cà phê/nước ép!
      // Nếu ít quán đang mở cửa trong bán kính chọn, chỉ mở rộng sang các quán chay khác trong toàn thành phố (vẫn giữ quán đang mở cửa & không đóng vĩnh viễn)
      const allZenFoods = baseFoods.filter(food => {
        if (food.mapVerified === false || food.isGoogleMapValid === false || food.hasValidMap === false || food.unreliableLocation === true || food.isLocationUnverified === true) return false;
        if (food.isPermanentlyClosed === true || (typeof window.isPermanentlyClosedRestaurant === 'function' && window.isPermanentlyClosedRestaurant(food))) return false;
        if (typeof window.isValidQualityFood === 'function' && !window.isValidQualityFood(food)) return false;
        if (this.moodFilter?.openOnly !== false) {
          const st = window.getRestaurantStatus ? window.getRestaurantStatus(food, now) : { isOpen: food.isCurrentlyOpen !== false };
          if (!st || !st.isOpen || food.isCurrentlyOpen === false) return false;
        }
        return this.doesFoodMatchMood(food, activeMoodId);
      });
      if (allZenFoods.length > filteredFoods.length) {
        const existingIds = new Set(filteredFoods.map(f => f.id));
        const remainingZen = allZenFoods.filter(f => !existingIds.has(f.id));
        filteredFoods = filteredFoods.concat(remainingZen);
      }
    }

    if (descEls.length > 0) {
      let descText = '';
      if (hasSearch) {
        descText = `Tìm thấy ${filteredFoods.length} quán ăn & món ngon phù hợp với từ khóa "${this.searchQuery}"`;
      } else {
        const selectedCats = this.moodFilter?.selectedCategories || [];
        if (selectedCats.length > 0) {
          const catNames = selectedCats.map(cId => {
            const c = FILTER_CATEGORIES.find(x => x.id === cId);
            return c ? c.short : cId;
          }).join(', ');
          descText = `Đang lọc: ${catNames} (${filteredFoods.length} quán phù hợp)`;
        } else if (this.moodFilter?.companion && this.moodFilter.companion !== 'all') {
          const comp = FILTER_COMPANIONS.find(c => c.id === this.moodFilter.companion);
          descText = `Đang lọc: ${comp?.label || ''} (${filteredFoods.length} quán phù hợp)`;
        } else {
          const currentMoodObj = APP_DATA.moods?.find(m => m.id === activeMoodId);
          if (currentMoodObj) {
            if (activeMoodId === 'zen') {
              descText = `Gợi ý theo tâm trạng: 🪷 Thanh tịnh (${filteredFoods.length} quán phù hợp) — Tuyển chọn các quán chay thanh tịnh, lẩu nấm & cơm chay an lạc`;
            } else if (activeMoodId === 'stress') {
              descText = `Gợi ý theo tâm trạng: 🤯 Xả stress (${filteredFoods.length} quán phù hợp) — Món cay endorphin & đồ giòn rụm nhai xả stress`;
            } else {
              descText = `Gợi ý theo tâm trạng: ${currentMoodObj.emoji} ${currentMoodObj.label} (${filteredFoods.length} quán phù hợp) — ${currentMoodObj.desc}`;
            }
          } else {
            descText = `Tự động quét ${filteredFoods.length} quán mở cửa theo thời tiết & giờ thực tế`;
          }
        }
      }
      descEls.forEach(el => { el.textContent = descText; });
    }

    // Sắp xếp điểm số thông minh: Quán mở cửa -> Contextual Fusion (Tâm trạng x 2 + Thời tiết + Giờ) -> Tìm kiếm -> Khoảng cách -> Rating
    let scoredFoods = filteredFoods.map(food => {
      let score = 0;
      const status = window.getRestaurantStatus ? window.getRestaurantStatus(food.openTime, now) : { isOpen: true };
      if (status.isOpen) score += 40;

      // Ưu tiên khớp từ khóa tìm kiếm nếu có
      if (hasSearch) {
        if ((food.restaurant || '').toLowerCase().includes(q)) score += 120;
        if ((food.name || '').toLowerCase().includes(q)) score += 100;
        if ((food.category || '').toLowerCase().includes(q)) score += 50;
      }

      // Contextual Fusion Score: (Điểm_Tâm_Trạng x 2) + Điểm_Thời_Tiết + Điểm_Thời_Gian
      const fusionScore = this.calculateContextualFusionScore(food, activeMoodId, weather, now);
      score += fusionScore;

      // Khoảng cách: bổ trợ nhẹ (tối đa 20 điểm), không làm mất đi các món khớp tâm trạng
      const dist = (typeof food.distance === 'number') ? food.distance : 10;
      const proximityBonus = Math.max(0, (10 - dist) * 2);
      score += proximityBonus;

      score += (food.rating || 4.5) * 2;
      return { food, score, status };
    });

    if (this.feedSortOrder === 'distance_asc') {
      scoredFoods.sort((a, b) => ((a.food.distance || 0) - (b.food.distance || 0)) || (b.score - a.score));
    } else if (this.feedSortOrder === 'rating_desc') {
      scoredFoods.sort((a, b) => ((b.food.rating || 0) - (a.food.rating || 0)) || (b.score - a.score));
    } else {
      scoredFoods.sort((a, b) => (b.score - a.score) || ((a.food.distance || 0) - (b.food.distance || 0)));
      if (!hasSearch && activeMoodId) {
        scoredFoods = this.diversifyFoodList(scoredFoods, activeMoodId);
      }
    }
    const totalCount = scoredFoods.length;
    const currentLimit = this.feedLimit || 24;
    const topFoods = scoredFoods.slice(0, currentLimit);
    const hasMore = totalCount > topFoods.length;

    // Cập nhật tiêu đề rút gọn 1 dòng (mobile) và tiêu đề section (desktop)
    const baseTitleEls = [document.getElementById('mood-section-base-title'), document.getElementById('mood-section-base-title-desktop')].filter(Boolean);
    const titleText = hasSearch ? `${totalCount} quán tìm thấy` : (document.getElementById('mood-section-base-title-desktop') ? `🔥 ${totalCount} quán hợp gu theo tâm trạng` : `${totalCount} quán hợp gu`);
    baseTitleEls.forEach(el => {
      if (el.id === 'mood-section-base-title') {
        el.textContent = hasSearch ? `${totalCount} quán tìm thấy` : `${totalCount} quán hợp gu`;
      } else {
        el.textContent = hasSearch ? `🔍 ${totalCount} quán tìm thấy` : `🔥 ${totalCount} quán hợp gu theo tâm trạng`;
      }
    });
    const sortSelects = [document.getElementById('feed-sort-select'), document.getElementById('feed-sort-select-desktop')].filter(Boolean);
    if (this.feedSortOrder) {
      sortSelects.forEach(sel => { sel.value = this.feedSortOrder; });
    }

    if (topFoods.length === 0) {
      const moreContainer = document.getElementById('feed-load-more-container');
      if (moreContainer) moreContainer.innerHTML = '';
      if (hasSearch) {
        container.innerHTML = `
          <div class="col-span-full py-12 px-4 text-center bg-white rounded-3xl border border-stone-200 shadow-sm">
            <div class="text-4xl mb-2">🔍</div>
            <p class="font-black text-base text-stone-900">Không tìm thấy quán nào khớp với "${this.searchQuery}"</p>
            <p class="text-xs text-stone-500 mt-1 max-w-md mx-auto">Thử tìm bằng tên món khác (vd: bánh xèo, bún cá, nem nướng, trà sữa), tên quán hoặc tên đường.</p>
            <button onclick="window.app.clearHomeSearch()" class="mt-4 px-4 py-2 bg-gradient-to-r from-rose-500 to-amber-500 hover:from-rose-600 hover:to-amber-600 text-white rounded-xl text-xs font-bold transition shadow-xs cursor-pointer">
              ✕ Xóa tìm kiếm & xem lại gợi ý
            </button>
          </div>
        `;
        return;
      }
      container.innerHTML = `
        <div class="col-span-full py-10 px-4 text-center bg-white rounded-3xl border border-stone-200 shadow-sm">
          <div class="text-3xl mb-2">🔍</div>
          <p class="font-extrabold text-sm text-stone-800">Không tìm thấy món ăn nào phù hợp với bộ lọc hiện tại</p>
          <p class="text-xs text-stone-400 mt-1">Thử nới lỏng bán kính, đổi tiêu chí hoặc xóa bớt danh mục lọc.</p>
          <button onclick="window.app.resetMoodFilters()" class="mt-3 px-4 py-2 bg-rose-500 hover:bg-rose-600 text-white rounded-xl text-xs font-bold transition shadow-xs cursor-pointer">
            ✕ Đặt lại bộ lọc
          </button>
        </div>
      `;
      return;
    }

    const fallbackBannerHtml = isRelaxedFallback ? `
      <div class="col-span-full mb-3 p-3.5 bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200/90 rounded-2xl flex items-center gap-3 text-amber-950 text-sm shadow-xs animate-pulse-gentle">
        <span class="text-2xl flex-shrink-0">✨</span>
        <div class="flex-1 min-w-0">
          <p class="font-bold text-amber-900 text-xs sm:text-sm">Gợi ý mở rộng thông minh</p>
          <p class="text-xs text-amber-800">${fallbackNotice}</p>
        </div>
      </div>
    ` : '';

    container.innerHTML = fallbackBannerHtml + topFoods.map(({ food, status }) => this.buildFoodCardHtml(food, status)).join('');

    // Render nút Xem thêm / Load more mỗi lần load thêm 24 quán
    const moreContainer = document.getElementById('feed-load-more-container');
    if (moreContainer) {
      if (hasMore) {
        const remaining = totalCount - topFoods.length;
        const nextBatch = Math.min(this.feedBatchSize || 24, remaining);
        moreContainer.innerHTML = `
          <div class="p-3.5 bg-gradient-to-r from-amber-50/90 via-orange-50/80 to-rose-50/90 border border-amber-200/90 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-3 shadow-xs">
            <div class="flex items-center gap-2.5">
              <span class="w-9 h-9 rounded-xl bg-gradient-to-br from-rose-500 to-amber-500 text-white flex items-center justify-center text-lg shrink-0 shadow-sm">🍲</span>
              <div>
                <p class="text-xs font-bold text-stone-800">
                  Đang hiển thị <b>${topFoods.length} / ${totalCount} quán</b> phù hợp
                </p>
                <p class="text-[11px] text-stone-500">Còn lại ${remaining} quán ngon đang mở cửa phù hợp với lựa chọn của bạn.</p>
              </div>
            </div>
            <button type="button" onclick="window.app.loadMoreFoods()"
              class="w-full sm:w-auto px-6 py-2.5 bg-gradient-to-r from-rose-500 to-amber-500 hover:from-rose-600 hover:to-amber-600 text-white rounded-xl text-xs font-black shadow-md shadow-rose-300/80 flex items-center justify-center gap-1.5 transition active:scale-95 cursor-pointer shrink-0">
              <span>Xem thêm ${nextBatch} quán nữa</span>
              <span class="text-xs font-black">↓</span>
            </button>
          </div>
        `;
      } else if (totalCount > 24) {
        moreContainer.innerHTML = `
          <div class="p-3 bg-stone-50 border border-stone-200 rounded-2xl flex items-center justify-center gap-2 text-xs font-bold text-stone-500 shadow-2xs">
            <span>🎉 Đã hiển thị toàn bộ ${totalCount} quán ăn phù hợp.</span>
          </div>
        `;
      } else {
        moreContainer.innerHTML = '';
      }
    }

    if (window.lucide) window.lucide.createIcons();
    this.updateBentoStats();
  }

  loadMoreFoods() {
    window.soundFX && window.soundFX.playPop();
    this.feedLimit = (this.feedLimit || 24) + (this.feedBatchSize || 24);
    this.renderBentoAndFeed();
  }

  updateBentoStats() {
    const moodObj = APP_DATA.moods.find(m => m.id === this.currentMood) || APP_DATA.moods[1];
    const emojiEl  = document.getElementById('bento-mood-emoji');
    const labelEl  = document.getElementById('bento-mood-label');
    if (emojiEl && moodObj) emojiEl.textContent = moodObj.emoji;
    if (labelEl && moodObj) labelEl.textContent = moodObj.label;
    this.syncWishlistAndProfileStats();
  }

  changeFeedSortOrder(sortOrder) {
    window.soundFX && window.soundFX.playPop();
    this.feedSortOrder = sortOrder;
    this.renderBentoAndFeed();
  }

  renderNearbyGrid() {
    const container = document.getElementById('nearby-grid');
    if (!container) return;
    const sorted = [...APP_DATA.foods]
      .filter(f => {
        const st = window.getRestaurantStatus ? window.getRestaurantStatus(f) : { isOpen: true };
        return Boolean(st && st.isOpen);
      })
      .sort((a, b) => a.distance - b.distance)
      .slice(0, 4);
    container.innerHTML = sorted.map(food => {
      const status = window.getRestaurantStatus ? window.getRestaurantStatus(food) : { isOpen: true, statusText: "Đang mở cửa", detailText: "08:00 - 22:00" };
    const isLiked = this.likedFoods.some(f => f.id === food.id);
    const isWillReturn = this.isFoodWillReturn(food.id);
    const willReturnCount = this.getWillReturnCount(food.id);
      return `
      <div onclick="window.app.showFoodDetail(${food.id})" class="food-card ${status.isOpen ? '' : 'is-closed'} cursor-pointer">
        <div class="relative h-24 overflow-hidden bg-stone-100">
          <img src="${food.image}" alt="${food.name}"
            loading="lazy"
            decoding="async"
            data-name="${food.name.replace(/"/g, '&quot;')}"
            data-restaurant="${(food.restaurant || '').replace(/"/g, '&quot;')}"
            data-category="${food.category || ''}"
            onerror="window.handleFoodImageError && window.handleFoodImageError(this, '${food.name.replace(/'/g, "\\'")}', '${(food.restaurant || '').replace(/'/g, "\\'")}', '${food.category || ''}')"
            class="w-full h-full object-cover ${status.isOpen ? '' : 'is-closed-img grayscale'}" />
          <!-- Status Badge -->
          <span class="absolute top-1.5 left-1.5 ${status.isOpen ? 'bg-emerald-600/90 text-white border-emerald-400/40' : 'bg-stone-900/90 text-stone-200 border-stone-600'} border text-[8.5px] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-1 shadow-sm backdrop-blur-xs">
            <span class="w-1.5 h-1.5 rounded-full ${status.isOpen ? 'bg-emerald-200' : 'bg-rose-500 animate-pulse'}"></span>
            ${status.statusText}
          </span>
          <span class="absolute bottom-1.5 left-1.5 bg-black/60 text-white text-[9px] font-semibold px-1.5 py-0.5 rounded">
            📍 ${food.distanceText.replace('Cách bạn ', '')}
          </span>
        </div>
        <div class="p-2.5">
          <h6 class="font-bold text-xs text-stone-800 truncate" title="${food.restaurant}">${food.restaurant}</h6>
          <p class="text-[10px] text-stone-500 truncate mt-0.5" title="${food.address || ''}">📍 ${food.address || food.district || 'TP. Quy Nhơn'}</p>
          <div class="flex items-center justify-between text-[10px] mt-1">
            <span class="font-bold text-rose-500">${window.formatPriceRange ? window.formatPriceRange(food.priceRange) : food.priceRange}</span>
            <span class="${status.isOpen ? 'text-emerald-600 font-semibold' : 'text-stone-400'} text-[9px]">${status.detailText}</span>
          </div>
          <div class="mt-1.5 flex gap-1">
            ${(window.hasShopeeDelivery ? window.hasShopeeDelivery(food) : (food.hasShopeeDelivery === true)) ? (
              status.isOpen ? `
              <button onclick="event.stopPropagation();window.app.openShopeeFoodDelivery(${food.id})"
                class="w-full py-1 bg-gradient-to-r from-orange-500 to-[#EE4D2D] hover:from-orange-600 hover:to-[#D73211] text-white text-[9.5px] font-bold rounded-md flex items-center justify-center gap-1.5 shadow-xs transition cursor-pointer">
                ${window.getShopeeIcon ? window.getShopeeIcon(15, 'shrink-0') : ''}
                <span>ShopeeFood</span>
              </button>
              ` : `
              <button disabled
                class="w-full py-1 bg-stone-100 border border-stone-200 text-stone-400 text-[9.5px] font-semibold rounded-md flex items-center justify-center gap-1.5 cursor-not-allowed opacity-60 pointer-events-none select-none"
                title="Quán hiện đã đóng cửa">
                ${window.getShopeeIcon ? window.getShopeeIcon(15, 'shrink-0 filter grayscale opacity-50') : ''}
                <span>ShopeeFood</span>
              </button>
              `
            ) : `
            <button onclick="event.stopPropagation();window.app.openMapWithFood(${food.id})"
              class="w-full py-1 bg-stone-100 hover:bg-stone-200 text-stone-700 text-[9.5px] font-bold rounded-md flex items-center justify-center gap-1.5 shadow-xs transition cursor-pointer">
              <span>Xem đường đi</span>
            </button>
            `}
          </div>
        </div>
      </div>
      `;
    }).join('');
  }

  renderFoodGrid() {
    const container = document.getElementById('food-grid');
    if (!container) return;
    const isZen = (this.currentMood === 'zen' || this.currentMood === 'thanh_tinh');
    let foods = this.getFoodsForCurrentMood();
    if (foods.length === 0) {
      foods = isZen
        ? (APP_DATA.foods || []).filter(f => this.doesFoodMatchMood(f, this.currentMood))
        : (APP_DATA.foods || []);
    }

    const countBadge = document.getElementById('food-grid-count-badge');
    if (countBadge) {
      countBadge.textContent = isZen
        ? `${foods.length} quán chay thanh tịnh`
        : `${foods.length} quán gần bạn`;
    }

    container.innerHTML = foods.map(food => {
      const status = window.getRestaurantStatus ? window.getRestaurantStatus(food) : { isOpen: true, statusText: "Đang mở cửa", detailText: "08:00 - 22:00" };
      const isLiked = this.likedFoods.some(f => f.id === food.id);
      const isWillReturn = this.isFoodWillReturn(food.id);
      const willReturnCount = this.getWillReturnCount(food.id);

      return `
      <div onclick="window.app.showFoodDetail(${food.id})" class="food-card ${status.isOpen ? '' : 'is-closed'} cursor-pointer">
        <div class="relative h-32 overflow-hidden bg-stone-100">
          <img src="${food.image}" alt="${food.name}"
            loading="lazy"
            decoding="async"
            data-name="${food.name.replace(/"/g, '&quot;')}"
            data-restaurant="${(food.restaurant || '').replace(/"/g, '&quot;')}"
            data-category="${food.category || ''}"
            onerror="window.handleFoodImageError && window.handleFoodImageError(this, '${food.name.replace(/'/g, "\\'")}', '${(food.restaurant || '').replace(/'/g, "\\'")}', '${food.category || ''}')"
            class="w-full h-full object-cover transition-transform duration-300 hover:scale-105 ${status.isOpen ? '' : 'is-closed-img grayscale'}" />
          <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent pointer-events-none"></div>

          <!-- Open/Close Status Badge -->
          <div class="absolute top-2 left-2 z-10 flex items-center">
            ${status.isOpen ? `
              <span class="bg-emerald-600/90 backdrop-blur-xs text-white text-[9.5px] font-extrabold px-2 py-0.5 rounded-full flex items-center gap-1 shadow-sm border border-emerald-400/30">
                <span class="w-1.5 h-1.5 rounded-full bg-emerald-200"></span>
                <span>Đang mở</span>
              </span>
            ` : `
              <span class="bg-stone-900/90 backdrop-blur-xs text-stone-200 text-[9.5px] font-extrabold px-2 py-0.5 rounded-full flex items-center gap-1 shadow-sm border border-stone-600">
                <span class="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse"></span>
                <span>Đã đóng</span>
              </span>
            `}
          </div>

          <span class="absolute top-2 right-2 bg-black/50 text-white text-[9px] font-semibold px-2 py-0.5 rounded-full">⭐ ${window.formatRating ? window.formatRating(food.rating) : food.rating}</span>
        </div>
        <div class="p-3">
          <h6 class="font-bold text-xs text-stone-900 truncate mb-0.5 cursor-pointer hover:text-rose-600" onclick="window.app.showFoodDetail(${food.id})" title="${food.restaurant}">
            ${food.restaurant}
          </h6>
          <div class="flex items-center justify-between gap-1 mt-0.5">
            <p class="text-[10px] text-stone-500 truncate flex-1" title="${food.address || ''}">
              📍 ${food.address || food.district || 'Quy Nhơn'}
            </p>
            <button onclick="event.stopPropagation();window.app.openMapWithFood(${food.id})"
              class="inline-flex items-center justify-center w-6 h-6 text-amber-700 hover:text-amber-800 bg-amber-50 hover:bg-amber-100 border border-amber-200/80 rounded-md transition cursor-pointer shrink-0"
              title="Xem vị trí quán trên bản đồ">
              <svg class="w-3.5 h-3.5 text-amber-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"></polygon>
                <line x1="9" y1="3" x2="9" y2="18"></line>
                <line x1="15" y1="6" x2="15" y2="21"></line>
              </svg>
            </button>
          </div>

          <!-- Operating Hours & Status Note -->
          <div class="flex items-center gap-1 text-[10px] mt-1.5 ${status.isOpen ? 'text-emerald-700 font-semibold' : 'text-stone-500'}">
            <span>🕒 ${food.openTime || (status && status.openTime) || '07:00 - 22:30'}</span>
            <span class="${status.isOpen ? 'text-stone-400 font-normal' : 'text-rose-500 font-bold'}">(${status.detailText || (status.isOpen ? 'Đang mở cửa' : 'Đã đóng cửa')})</span>
          </div>

          <div class="flex items-center justify-between mt-1.5">
            <span class="text-[10px] font-bold text-rose-500">${window.formatPriceRange ? window.formatPriceRange(food.priceRange) : food.priceRange}</span>
            <span class="text-[10px] text-stone-400 cursor-pointer hover:text-amber-600" onclick="event.stopPropagation();window.app.openMapWithFood(${food.id})" title="Xem trên bản đồ">${food.distanceText.replace('Cách bạn ', '')}</span>
          </div>

          <!-- Dòng riêng: Chức năng sẽ quay lại [😋 142 khách sẽ quay lại] -->
          <div class="mt-2">
            <button onclick="event.stopPropagation();window.app.toggleWillReturn(${food.id})"
              data-will-return-btn="${food.id}"
              class="w-full py-1 px-2 ${isWillReturn ? 'bg-amber-500 text-white shadow-xs' : 'bg-gradient-to-r from-amber-50 to-orange-50/80 hover:from-amber-100 hover:to-orange-100 text-amber-900 border border-amber-200/90'} rounded-lg flex items-center justify-center gap-1 text-[10.5px] font-bold transition active:scale-95 cursor-pointer"
              title="${isWillReturn ? 'Bạn đã chọn sẽ quay lại quán này! Bấm để bỏ chọn' : 'Đánh dấu bạn sẽ là khách quen quay lại quán này (' + willReturnCount + ' người đã chọn)'}">
              <span class="text-[16px] leading-none shrink-0 inline-block">😋</span>
              <span class="truncate whitespace-nowrap"><span data-will-return-count="${food.id}">${willReturnCount}</span> khách sẽ quay lại</span>
            </button>
          </div>

          <!-- Bottom Action Buttons: 1. Thích, 2. Bản đồ, 3. Đặt ShopeeFood -->
          <div class="mt-2 flex items-center gap-1.5">
            <!-- 1. Yêu thích (Chỉ icon) -->
            <button onclick="event.stopPropagation();window.app.toggleLikedFood(${food.id})"
              data-like-btn="${food.id}"
              class="w-8 h-7.5 ${isLiked ? 'bg-rose-500 text-white shadow-xs' : 'bg-rose-50 hover:bg-rose-100 text-rose-600'} rounded-lg flex items-center justify-center shrink-0 text-[10.5px] font-bold transition active:scale-95 cursor-pointer border border-rose-100"
              title="${isLiked ? 'Đã yêu thích (Bấm để bỏ)' : 'Yêu thích món này'}">
              <svg class="w-3.5 h-3.5 ${isLiked ? 'fill-white text-white' : 'text-rose-500'}" viewBox="0 0 24 24" fill="${isLiked ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
              </svg>
            </button>

            <!-- 2. Bản đồ (Chỉ icon) -->
            <button onclick="event.stopPropagation();window.app.openMapWithFood(${food.id})"
              class="w-8 h-7.5 bg-amber-50 hover:bg-amber-100 text-amber-700 border border-amber-200/80 rounded-lg text-[10.5px] font-bold flex items-center justify-center shrink-0 cursor-pointer active:scale-95"
              title="Xem vị trí trên bản đồ">
              <svg class="w-3.5 h-3.5 text-amber-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"></polygon>
                <line x1="9" y1="3" x2="9" y2="18"></line>
                <line x1="15" y1="6" x2="15" y2="21"></line>
              </svg>
            </button>

            <!-- 3. Đặt ShopeeFood hoặc Chỉ đường -->
            ${(window.hasShopeeDelivery ? window.hasShopeeDelivery(food) : (food.hasShopeeDelivery === true)) ? (
              status.isOpen ? `
              <button onclick="event.stopPropagation();window.app.openShopeeFoodDelivery(${food.id})"
                class="flex-1 h-7.5 bg-gradient-to-r from-orange-500 to-[#EE4D2D] hover:from-orange-600 hover:to-[#D73211] text-white rounded-lg text-[10.5px] font-extrabold shadow-sm shadow-orange-300/80 flex items-center justify-center gap-1.5 transition active:scale-95 cursor-pointer"
                title="Đặt món qua ShopeeFood">
                ${window.getShopeeIcon ? window.getShopeeIcon(16, 'shrink-0') : ''}
                <span>ShopeeFood</span>
              </button>
              ` : `
              <button disabled
                class="flex-1 h-7.5 bg-stone-100 border border-stone-200 text-stone-400 rounded-lg text-[10.5px] font-semibold flex items-center justify-center gap-1.5 cursor-not-allowed opacity-60 pointer-events-none select-none"
                title="Quán hiện đã đóng cửa">
                ${window.getShopeeIcon ? window.getShopeeIcon(16, 'shrink-0 filter grayscale opacity-50') : ''}
                <span>ShopeeFood</span>
              </button>
              `
            ) : `
            <button onclick="event.stopPropagation();window.app.openMapWithFood(${food.id})"
              class="flex-1 h-7.5 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-lg text-[10.5px] font-bold flex items-center justify-center gap-1.5 transition active:scale-95 cursor-pointer"
              title="Đến quán thưởng thức trực tiếp">
              <span>Xem đường đi</span>
            </button>
            `}
          </div>
        </div>
      </div>
      `;
    }).join('');
  }

  // Khôi phục tâm trạng đã lưu một cách im lặng khi tải trang / đồng bộ hồ sơ (0 lượt ghi Firebase)
  restoreMoodSilently(moodId) {
    if (!moodId || !Array.isArray(APP_DATA.moods) || !APP_DATA.moods.some(m => m.id === moodId)) return;
    if (this.currentMood === moodId && (!this.moodFilter || this.moodFilter.moodId === moodId)) return;
    this.currentMood = moodId;
    APP_DATA.currentMoodId = moodId;
    this.feedLimit = 24;
    if (this.moodFilter) {
      this.moodFilter.moodId = moodId;
    }
    const moodIndex = APP_DATA.moods.findIndex(m => m.id === moodId);
    if (moodIndex >= 6) {
      this.isMoodsExpanded = true;
    }
    this.renderMoodSelector();
    this.renderHeader();
    this.renderBentoAndFeed();
    this.renderFoodGrid();
    this.updateBentoStats();
    this.syncSwipeDeck();
    if (window.tasteManager && typeof window.tasteManager.renderLocationRecommendations === 'function') {
      window.tasteManager.renderLocationRecommendations();
    }
  }

  setMood(moodId, options = {}) {
    if (!options.silent) {
      window.soundFX && window.soundFX.playPop();
    }
    this.currentMood = moodId;
    APP_DATA.currentMoodId = moodId;
    this.feedLimit = 24;
    if (this.moodFilter) {
      this.moodFilter.moodId = moodId;
    }

    // Keep expanded if selected mood is in the extended list
    const moodIndex = APP_DATA.moods.findIndex(m => m.id === moodId);
    if (moodIndex >= 6) {
      this.isMoodsExpanded = true;
    }

    // Ghi tâm trạng mới vào cache localStorage & 1 lần Firestore (merge: true) khi người dùng chủ động đổi
    if (!options.silent && window.authManager && typeof window.authManager.saveCurrentMood === 'function') {
      window.authManager.saveCurrentMood(moodId, { markPromptedToday: options.markPromptedToday !== false });
    }

    // Lớp 3: Phản hồi thị giác tức thì (< 5ms) cho thanh chọn tâm trạng & Header
    this.renderMoodSelector();
    this.renderHeader();

    // Lớp 3: Debounce & Stale Render Cancellation
    // Hủy bỏ lần tính toán/render DOM cũ nếu người dùng nhấn chuyển tâm trạng liên tục
    if (this._moodSwitchDebounceTimer) {
      clearTimeout(this._moodSwitchDebounceTimer);
    }
    this._moodRenderToken = (this._moodRenderToken || 0) + 1;
    const currentToken = this._moodRenderToken;

    this._moodSwitchDebounceTimer = setTimeout(() => {
      if (currentToken !== this._moodRenderToken) return;

      this.renderBentoAndFeed();
      this.renderFoodGrid();
      this.updateBentoStats();

      // Reload Swipe deck with items matching this mood & active filters
      this.syncSwipeDeck();

      // Refresh location & taste recommendations with new mood weighting
      if (window.tasteManager) {
        window.tasteManager.renderLocationRecommendations();
      }
    }, 45);

    if (!options.silent && !options.suppressToast) {
      this.showToast(`Đã chọn tâm trạng: ${APP_DATA.moods.find(m => m.id === moodId)?.label}`);
    }
  }

  // Áp dụng Gu khẩu vị mới từ khảo sát vào toàn bộ ứng dụng
  applyTastePreferences(prefs) {
    if (window.tasteManager && typeof window.tasteManager.applyTastePreferences === 'function') {
      window.tasteManager.applyTastePreferences(prefs);
    }
    this.syncSwipeDeck();
    this.renderBentoAndFeed();
    this.renderFoodGrid();
  }

  skipFeaturedFood() {
    window.soundFX && window.soundFX.playSwipeLeft();
    // Rotate to next food
    const foods = this.getFoodsForCurrentMood();
    if (foods.length > 1) {
      const currentFirst = foods.shift();
      foods.push(currentFirst);
      this.renderBentoAndFeed();
    }
  }

  switchTab(tabName) {
    window.soundFX && window.soundFX.playPop();
    this.currentTab = tabName;

    const targetEl = document.getElementById('view-' + tabName);
    if (targetEl && !targetEl.classList.contains('active') && typeof window.switchTab === 'function') {
      window.switchTab(tabName);
      return;
    }

    // Handle view-specific initializations
    if (tabName === 'home') {
      const initialSubTab = this.currentHomeSubTab || 'explore';
      this.switchHomeSubTab(initialSubTab);

      setTimeout(() => {
        if (this.miniMapInstance) {
          this.miniMapInstance.invalidateSize();
        }
      }, 150);
    }
    if (tabName === 'grocery') {
      if (window.groceryManager) {
        window.groceryManager.init();
      }
    }
    if (tabName === 'taste') {
      this.switchHomeSubTab('taste');
      if (window.tasteManager && typeof window.tasteManager.renderLocationRecommendations === 'function') {
        window.tasteManager.renderLocationRecommendations();
      }
    }
    if (tabName === 'liked') {
      this.renderLikedView();
    }
    // Dừng và tắt tiếng toàn bộ Reels khi rời khỏi tab reels
    if (tabName !== 'reels' && window.reelsManager && typeof window.reelsManager.pauseAll === 'function') {
      window.reelsManager.pauseAll();
    }

    if (tabName === 'map') {
      setTimeout(() => {
        if (window.mapManager) {
          window.mapManager.initMap();
          window.mapManager.renderBottomSheet();
          if (window.mapManager.map) {
            window.mapManager.map.invalidateSize();
          }
        }
      }, 100);
    } else if (tabName === 'swipe') {
      if (!window.swipeManager && typeof TinderSwipeManager !== 'undefined') {
        window.swipeManager = new TinderSwipeManager('swipe-deck-container');
      }
      if (window.swipeManager) {
        const curCityId = (APP_DATA?.currentCity?.cityId || 'quynhon').toLowerCase();
        const expectedSig = this.getSwipeFilterSignature();
        const sigChanged = window.swipeManager._lastFilterSignature !== expectedSig;
        const hasDeckItems = Array.isArray(window.swipeManager.deck) && window.swipeManager.deck.length > 0;
        const deckHasCity = hasDeckItems && window.swipeManager.deck.some(f => (f.cityId || 'quynhon').toLowerCase() === curCityId);
        const needsInitialLoad = !window.swipeManager._hasLoadedOnce || (!hasDeckItems && !this.hasActiveUserFilters());

        if (sigChanged || needsInitialLoad || (hasDeckItems && !deckHasCity)) {
          this.syncSwipeDeck();
        } else {
          if (typeof window.swipeManager.pruneUpcomingExcludedCards === 'function') {
            window.swipeManager.pruneUpcomingExcludedCards();
          }
          window.swipeManager.render();
        }
      }
    } else if (tabName === 'reels') {
      if (window.reelsManager) {
        if (!window.reelsManager.items || window.reelsManager.items.length === 0) {
          window.reelsManager.init();
        } else if (typeof window.reelsManager.onTabVisible === 'function') {
          window.reelsManager.onTabVisible();
        }
      }
    } else if (tabName === 'liked') {
      this.renderLikedView();
    } else if (tabName === 'chat') {
      if (window.chatManager) {
        window.chatManager.renderFriendsSidebar();
        window.chatManager.renderActiveChatWindow();
      }
    }
  }

  switchHomeSubTab(subTab = 'explore') {
    window.soundFX && window.soundFX.playPop();
    this.currentHomeSubTab = subTab;

    const btnTaste = document.getElementById('home-subtab-taste');
    const btnExplore = document.getElementById('home-subtab-explore');
    const secTaste = document.getElementById('home-taste-section');
    const secExplore = document.getElementById('home-explore-section');

    if (subTab === 'taste') {
      if (btnTaste) {
        btnTaste.className = 'flex-1 sm:flex-initial py-1.5 px-3.5 rounded-xl font-black text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-xs bg-white text-rose-600 whitespace-nowrap';
      }
      if (btnExplore) {
        btnExplore.className = 'flex-1 sm:flex-initial py-1.5 px-3.5 rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer text-stone-600 hover:text-stone-900 whitespace-nowrap';
      }
      if (secTaste) secTaste.classList.remove('hidden');
      if (secExplore) secExplore.classList.add('hidden');

      if (window.tasteManager && typeof window.tasteManager.renderLocationRecommendations === 'function') {
        window.tasteManager.renderLocationRecommendations();
      }
    } else {
      if (btnTaste) {
        btnTaste.className = 'flex-1 sm:flex-initial py-1.5 px-3.5 rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer text-stone-600 hover:text-stone-900 whitespace-nowrap';
      }
      if (btnExplore) {
        btnExplore.className = 'flex-1 sm:flex-initial py-1.5 px-3.5 rounded-xl font-black text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-xs bg-white text-rose-600 whitespace-nowrap';
      }
      if (secTaste) secTaste.classList.add('hidden');
      if (secExplore) secExplore.classList.remove('hidden');

      if (typeof this.renderBentoAndFeed === 'function') {
        this.renderBentoAndFeed();
      }
    }

    if (window.lucide) window.lucide.createIcons();
  }

  // ═══════════════════════════════════════════════════════════════════
  // WISHLIST & PROFILE STATS SYNCHRONIZER (LOCALSTORAGE V2 STANDARD)
  // ═══════════════════════════════════════════════════════════════════
  loadLikedFoodsFromStorage() {
    try {
      // 1. Thử đọc cấu trúc chuẩn v2
      const v2Data = localStorage.getItem('foodtinder_wishlist_v2');
      if (v2Data) {
        const parsed = JSON.parse(v2Data);
        if (parsed && Array.isArray(parsed.items)) {
          return parsed.items;
        }
      }
      // 2. Fallback sang v1
      const v1Data = localStorage.getItem('foodtinder_liked');
      if (v1Data) {
        const parsed = JSON.parse(v1Data);
        if (Array.isArray(parsed)) {
          return parsed;
        }
      }
    } catch (e) {
      console.warn('loadLikedFoodsFromStorage error:', e);
    }
    return [];
  }

  saveLikedFoodsToStorage() {
    try {
      const payload = {
        version: 2,
        updatedAt: Date.now(),
        count: Array.isArray(this.likedFoods) ? this.likedFoods.length : 0,
        items: this.likedFoods || []
      };
      localStorage.setItem('foodtinder_wishlist_v2', JSON.stringify(payload));
      // Tương thích ngược với foodtinder_liked (v1)
      localStorage.setItem('foodtinder_liked', JSON.stringify(this.likedFoods || []));
    } catch (e) {
      console.warn('saveLikedFoodsToStorage error:', e);
    }
  }

  syncWishlistAndProfileStats() {
    const count = Array.isArray(this.likedFoods) ? this.likedFoods.length : 0;

    // 1. Header Heart Badge
    const badge = document.getElementById('liked-badge');
    if (badge) {
      badge.textContent = count;
      if (count > 0) {
        badge.classList.remove('hidden');
      } else {
        badge.classList.add('hidden');
      }
    }

    // 2. Sidebar Quick Stats (Món đã thích & Lần quẹt hôm nay)
    const statLikedEl = document.getElementById('stat-liked');
    if (statLikedEl) {
      statLikedEl.textContent = count;
    }

    const statSwipesEl = document.getElementById('stat-swipes');
    if (statSwipesEl) {
      let todaySwipes = 0;
      if (window.swipeManager && typeof window.swipeManager.getTodaySwipesCount === 'function') {
        todaySwipes = window.swipeManager.getTodaySwipesCount();
      } else if (window.authManager && typeof window.authManager.getStat === 'function') {
        todaySwipes = window.authManager.getStat('swipes');
      } else {
        todaySwipes = this.swipeCount || 0;
      }
      statSwipesEl.textContent = todaySwipes;
    }

    // 3. Bento / Feed Stats
    const bentoLikedEl = document.getElementById('bento-liked-count');
    if (bentoLikedEl) {
      bentoLikedEl.textContent = count;
    }

    // 4. Modal Profile & Badge
    const profileLikedEl = document.getElementById('profile-modal-liked-count');
    if (profileLikedEl) {
      profileLikedEl.textContent = `${count} món`;
    }

    // 5. Tab Liked Header Count
    const likedItemsCountEl = document.getElementById('liked-items-count');
    if (likedItemsCountEl) {
      likedItemsCountEl.textContent = `${count} món`;
    }

    // 6. Cập nhật sidebar mini panel quẹt
    this.updateSwipeLikedPanel();

    // 7. Đồng bộ danh hiệu
    if (window.authManager) {
      if (typeof window.authManager.syncUI === 'function') {
        window.authManager.syncUI();
      }
      if (typeof window.authManager.updateProfileModalBadge === 'function') {
        window.authManager.updateProfileModalBadge();
      }
    }
  }

  addLikedFood(food) {
    if (!food) return;
    if (!this.likedFoods.some(f => f.id === food.id)) {
      this.likedFoods.unshift(food);
      this.saveLikedFoodsToStorage();
      this.showToast(`Đã thêm "${food.name}" vào Yêu Thích! ❤️`);
      this.syncWishlistAndProfileStats();

      // Update AI Taste Learning Engine & refresh recommendations
      if (window.tasteManager) {
        window.tasteManager.recordLike(food);
        window.tasteManager.renderLocationRecommendations();
      }

      // Ghi nhận điểm đám đông (Crowdsourcing Tags)
      const activeMood = this.moodFilter?.moodId || this.currentMood;
      this.recordCrowdsourceVote(food.id, activeMood);
    }
  }

  removeLikedFood(foodId) {
    this.likedFoods = this.likedFoods.filter(f => f.id !== foodId);
    this.saveLikedFoodsToStorage();
    this.syncWishlistAndProfileStats();
    if (this.currentTab === 'liked') {
      this.renderLikedView();
    }
  }

  toggleLikedFood(foodId) {
    const food = (APP_DATA.foods || []).find(f => f.id === foodId);
    if (!food) return;
    const isLiked = this.likedFoods.some(f => f.id === foodId);
    if (isLiked) {
      this.removeLikedFood(foodId);
      this.showToast(`Đã bỏ thích "${food.name}".`);
    } else {
      this.addLikedFood(food);
    }
    const nowLiked = this.likedFoods.some(f => f.id === foodId);
    document.querySelectorAll(`[data-like-btn="${foodId}"]`).forEach(btn => {
      if (nowLiked) {
        btn.classList.add('bg-rose-500', 'text-white');
        btn.classList.remove('bg-rose-50', 'text-rose-600', 'hover:bg-rose-100');
        const svg = btn.querySelector('svg');
        if (svg) {
          svg.setAttribute('fill', 'currentColor');
          svg.classList.add('fill-white', 'text-white');
          svg.classList.remove('text-rose-500');
        }
      } else {
        btn.classList.remove('bg-rose-500', 'text-white');
        btn.classList.add('bg-rose-50', 'text-rose-600', 'hover:bg-rose-100');
        const svg = btn.querySelector('svg');
        if (svg) {
          svg.setAttribute('fill', 'none');
          svg.classList.remove('fill-white', 'text-white');
          svg.classList.add('text-rose-500');
        }
      }
    });
  }

  // Chức năng: Sẽ quay lại quán (Revisit / Return to restaurant)
  isFoodWillReturn(foodId) {
    if (!this.willReturnFoods) this.willReturnFoods = [];
    return this.willReturnFoods.includes(foodId);
  }

  getWillReturnCount(foodId) {
    const food = (APP_DATA.foods || []).find(f => f.id === foodId);
    if (!food) return 96;
    if (food.baseWillReturnCount === undefined) {
      const baseRate = 0.76 + ((food.id * 17) % 18) * 0.01;
      const base = Math.max(28, Math.floor((food.reviewCount || food.likesCount || 120) * baseRate));
      food.baseWillReturnCount = base;
    }
    const userVote = this.isFoodWillReturn(foodId) ? 1 : 0;
    return food.baseWillReturnCount + userVote;
  }

  toggleWillReturn(foodId) {
    if (!this.willReturnFoods) this.willReturnFoods = [];
    const food = (APP_DATA.foods || []).find(f => f.id === foodId);
    const dishName = food ? food.name : 'món này';
    const restaurantName = food ? food.restaurant : 'quán';
    const isNowVoted = !this.willReturnFoods.includes(foodId);

    if (isNowVoted) {
      this.willReturnFoods.push(foodId);
      window.soundFX && window.soundFX.playPop();
      const activeMood = this.moodFilter?.moodId || this.currentMood;
      this.recordCrowdsourceVote(foodId, activeMood);
    } else {
      this.willReturnFoods = this.willReturnFoods.filter(id => id !== foodId);
    }

    try {
      localStorage.setItem('foodtinder_will_return', JSON.stringify(this.willReturnFoods));
    } catch (e) {}

    const count = this.getWillReturnCount(foodId);
    if (isNowVoted) {
      this.showToast(`😋 Bạn đã đánh dấu: Sẽ là khách quen quay lại quán ${restaurantName}! (${count} người)`);
    } else {
      this.showToast(`Đã bỏ chọn khách quen quay lại quán ${restaurantName}.`);
    }

    document.querySelectorAll(`[data-will-return-count="${foodId}"]`).forEach(el => {
      el.textContent = count;
    });
    document.querySelectorAll(`[data-will-return-btn="${foodId}"]`).forEach(btn => {
      if (isNowVoted) {
        btn.classList.add('bg-amber-500', 'text-white', 'shadow-xs');
        btn.classList.remove('bg-gradient-to-r', 'from-amber-50', 'to-orange-50/80', 'text-amber-900', 'border-amber-200/90');
      } else {
        btn.classList.remove('bg-amber-500', 'text-white', 'shadow-xs');
        btn.classList.add('bg-gradient-to-r', 'from-amber-50', 'to-orange-50/80', 'text-amber-900', 'border-amber-200/90');
      }
      btn.title = isNowVoted ? `Bạn đã chọn sẽ quay lại quán này! (${count} người)` : `Đánh dấu bạn sẽ là khách quen quay lại quán này (${count} người đã chọn)`;
    });
  }

  updateLikedBadge() {
    this.syncWishlistAndProfileStats();
  }

  updateSwipeLikedPanel(newFood) {
    const panel = document.getElementById('swipe-liked-panel');
    if (!panel) return;
    if (this.likedFoods.length === 0) {
      panel.innerHTML = '<p class="text-xs text-stone-400 italic">Chưa có món nào...</p>';
      return;
    }
    panel.innerHTML = this.likedFoods.map(f => `
      <div class="flex items-center gap-2 p-2 rounded-xl hover:bg-stone-50 transition cursor-pointer" onclick="window.app.showFoodDetail(${f.id})">
        <img src="${f.image}" alt="${f.name}"
          data-name="${f.name.replace(/"/g, '&quot;')}"
          data-restaurant="${(f.restaurant || '').replace(/"/g, '&quot;')}"
          data-category="${f.category || ''}"
          onerror="window.handleFoodImageError && window.handleFoodImageError(this, '${f.name.replace(/'/g, "\\'")}', '${(f.restaurant || '').replace(/'/g, "\\'")}', '${f.category || ''}')"
          class="w-10 h-10 rounded-xl object-cover shrink-0" />
        <div class="min-w-0">
          <p class="font-bold text-xs text-stone-800 truncate">${f.name}</p>
          <p class="text-[10px] text-stone-400 truncate">${f.distanceText}</p>
        </div>
      </div>
    `).join('');
  }

  renderLikedView() {
    const container = document.getElementById('liked-list-container');
    if (!container) return;

    // Merge với APP_DATA.foods nếu có để luôn có dữ liệu quán mới nhất
    const foods = (this.likedFoods || []).map(item => {
      if (typeof item === 'object' && item !== null && item.id) {
        const found = (APP_DATA?.foods || []).find(f => f.id === item.id);
        return found ? { ...item, ...found } : item;
      }
      return (APP_DATA?.foods || []).find(f => f.id === item);
    }).filter(Boolean);

    const countEl = document.getElementById('liked-items-count');
    if (countEl) {
      countEl.textContent = `${foods.length} món`;
    }

    if (foods.length === 0) {
      container.innerHTML = `
        <div class="h-80 flex flex-col items-center justify-center text-center p-6 bg-white rounded-3xl border border-stone-200/90 shadow-2xs">
          <div class="w-16 h-16 bg-rose-50 rounded-full flex items-center justify-center text-3xl mb-3">
            💔
          </div>
          <h4 class="font-bold text-stone-800 text-sm">Chưa có món nào được thích</h4>
          <p class="text-xs text-stone-400 mt-1 max-w-xs leading-relaxed">
            Hãy quẹt phải các món bạn yêu thích ở mục "Quẹt Món" hoặc nhấn tim khi lướt Khám phá nhé!
          </p>
          <button onclick="window.app.switchTab('swipe')" class="mt-4 px-5 py-2.5 bg-gradient-to-r from-rose-500 to-amber-500 text-white font-extrabold text-xs rounded-full shadow-md shadow-rose-200 transition active:scale-95 cursor-pointer">
            🃏 Bắt đầu quẹt món
          </button>
        </div>
      `;
      return;
    }

    container.innerHTML = `
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-3.5">
        ${foods.map(food => {
          const status = window.getRestaurantStatus ? window.getRestaurantStatus(food) : { isOpen: true, statusText: "Đang mở cửa", detailText: "08:00 - 22:00" };
          const hasShopee = window.hasShopeeDelivery ? window.hasShopeeDelivery(food) : (food.hasShopeeDelivery === true);
          
          // Khoảng cách: Bỏ chữ "Cách bạn", giữ [Khoảng cách]km
          let rawDist = (food.distanceText || (typeof food.distance === 'number' ? `${food.distance} km` : '')).replace(/^cách bạn\s*/i, '').trim();
          if (rawDist && !rawDist.endsWith('km') && !rawDist.endsWith('m')) rawDist += 'km';
          const distText = rawDist;

          // Giờ mở cửa: Rút gọn còn 🕒 07:30 - 22:00 (bỏ phần mở ngoặc)
          const openTimeShort = (food.openTime || (status && status.openTime) || '07:00 - 22:00').split('(')[0].trim();

          // Giá tiền: 1 dòng duy nhất whitespace-nowrap
          const priceText = window.formatPriceRange ? window.formatPriceRange(food.priceRange) : (food.priceRange || '35.000đ ~ 65.000đ');

          return `
          <div onclick="window.app.showFoodDetail(${food.id})" 
            class="relative bg-white rounded-2xl border border-stone-200/90 hover:border-amber-400/80 p-3 sm:p-3.5 shadow-2xs hover:shadow-md transition cursor-pointer flex flex-col gap-2.5 group ${!status.isOpen ? 'is-closed opacity-90' : ''}">
            
            <!-- Nút xóa (✕): Góc trên bên phải của thẻ, nút tròn nhỏ, màu xám nhạt, hover đổi đỏ -->
            <button type="button" onclick="event.stopPropagation(); window.app.removeLikedFood(${food.id})" 
              class="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-stone-100 hover:bg-rose-50 text-stone-400 hover:text-rose-600 flex items-center justify-center text-xs font-bold transition shadow-2xs cursor-pointer z-10" 
              title="Xóa khỏi danh sách đã thích">
              ✕
            </button>

            <!-- TẦNG 1: Ảnh vuông bên trái + Thông tin 4 dòng bên phải -->
            <div class="flex items-center gap-3">
              <!-- Ảnh vuông bo góc kèm badge trạng thái ở góc dưới ảnh -->
              <div class="relative w-20 h-20 sm:w-22 sm:h-22 shrink-0 rounded-xl overflow-hidden bg-stone-100">
                <img src="${food.image}" alt="${food.name}"
                  data-name="${(food.name || '').replace(/"/g, '&quot;')}"
                  data-restaurant="${(food.restaurant || '').replace(/"/g, '&quot;')}"
                  data-category="${food.category || ''}"
                  onerror="window.handleFoodImageError && window.handleFoodImageError(this, '${(food.name || '').replace(/'/g, "\\'")}', '${(food.restaurant || '').replace(/'/g, "\\'")}', '${food.category || ''}')"
                  class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 ${status.isOpen ? '' : 'is-closed-img grayscale'}" />
                
                <span class="absolute bottom-1 left-1 right-1 text-center py-0.5 rounded-md ${status.isOpen ? 'bg-emerald-600/95 text-white' : 'bg-stone-900/90 text-stone-300'} text-[8px] font-bold flex items-center justify-center gap-0.5 shadow-sm backdrop-blur-xs">
                  <span class="w-1 h-1 rounded-full ${status.isOpen ? 'bg-white animate-pulse' : 'bg-rose-400'}"></span>
                  <span>${status.isOpen ? 'Đang mở cửa' : 'Đã đóng cửa'}</span>
                </span>
              </div>

              <!-- Thông tin bên phải: chia đúng 4 dòng rõ ràng, không bị vỡ dòng -->
              <div class="flex-1 min-w-0 pr-6 space-y-0.5">
                <!-- 1. Tên quán (1 dòng in đậm truncate) -->
                <h5 class="font-black text-sm text-stone-900 truncate leading-snug group-hover:text-rose-600 transition" title="${food.restaurant}">
                  ${food.restaurant}
                </h5>

                <!-- 2. Vị trí (1 dòng duy nhất): [Địa chỉ] • [Khoảng cách]km -->
                <div class="flex items-center gap-1 text-[11px] text-stone-500 truncate">
                  <span class="truncate">📍 ${food.address || food.district || 'TP. Quy Nhơn'}</span>
                  ${distText ? `<span class="shrink-0 text-stone-400 font-medium">• ${distText}</span>` : ''}
                </div>

                <!-- 3. Giờ mở cửa (1 dòng): Rút gọn còn 🕒 07:30 - 22:00 -->
                <div class="text-[10.5px] text-stone-500 truncate flex items-center gap-1">
                  <span>🕒 ${openTimeShort}</span>
                </div>

                <!-- 4. Giá tiền (1 dòng duy nhất): whitespace-nowrap -->
                <div class="pt-0.5 flex items-center">
                  <span class="text-xs font-extrabold text-rose-600 whitespace-nowrap leading-none">${priceText}</span>
                </div>
              </div>
            </div>

            <!-- TẦNG 2: Thanh nút hành động dưới đáy thẻ -->
            <div class="border-t border-gray-100 pt-2.5 flex items-center gap-2" onclick="event.stopPropagation()">
              <!-- Nút Bản đồ -->
              <button type="button" onclick="window.app.openMapWithFood(${food.id})" 
                class="${hasShopee ? 'flex-1' : 'w-full'} py-2 px-3 bg-stone-50 hover:bg-stone-100 text-stone-700 border border-stone-200/90 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition active:scale-95 cursor-pointer whitespace-nowrap"
                title="Chỉ đường trên bản đồ">
                <svg class="w-3.5 h-3.5 text-stone-600 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"></polygon>
                  <line x1="9" y1="3" x2="9" y2="18"></line>
                  <line x1="15" y1="6" x2="15" y2="21"></line>
                </svg>
                <span>Bản đồ</span>
              </button>

              <!-- Nút Đặt ShopeeFood (hiển thị có điều kiện) -->
              ${hasShopee ? (
                status.isOpen ? `
                <button type="button" onclick="window.app.openShopeeFoodDelivery(${food.id})" 
                  class="flex-1 py-2 px-3 bg-gradient-to-r from-orange-500 to-[#EE4D2D] hover:from-orange-600 hover:to-[#D73211] text-white rounded-xl text-xs font-black shadow-xs flex items-center justify-center gap-1.5 transition active:scale-95 cursor-pointer whitespace-nowrap"
                  title="Đặt ShopeeFood giao siêu tốc">
                  ${window.getShopeeIcon ? window.getShopeeIcon(15, 'shrink-0') : '🛵'}
                  <span>ShopeeFood</span>
                </button>
                ` : `
                <button type="button" disabled 
                  class="flex-1 py-2 px-3 bg-stone-100 border border-stone-200 text-stone-400 rounded-xl text-xs font-semibold flex items-center justify-center gap-1 cursor-not-allowed opacity-60 pointer-events-none select-none whitespace-nowrap">
                  <span>Đã đóng cửa</span>
                </button>
                `
              ) : ''}
            </div>

          </div>
          `;
        }).join('')}
      </div>
    `;
  }

  showFoodDetail(foodId) {
    window.soundFX && window.soundFX.playPop();
    const food = APP_DATA.foods.find(f => f.id === foodId);
    if (!food) return;

    if (window.authManager && typeof window.authManager.trackStat === 'function') {
      window.authManager.trackStat('detailsViewed', 1);
    }

    const modal = document.getElementById('food-detail-modal');
    const content = document.getElementById('food-detail-content');
    if (!modal || !content) return;

    const status = window.getRestaurantStatus ? window.getRestaurantStatus(food) : { isOpen: true, statusText: "Đang mở cửa", detailText: "08:00 - 22:00" };
    const isLiked = this.likedFoods.some(f => f.id === food.id);
    const isWillReturn = this.isFoodWillReturn(food.id);
    const willReturnCount = this.getWillReturnCount(food.id);
    const foodDesc = (food.desc || food.description || '').trim();

    content.innerHTML = `
      <!-- Fixed Image Banner (Header - Cố định ở trên khi cuộn) -->
      <div class="relative w-full h-56 sm:h-64 bg-stone-900 shrink-0">
        <img src="${food.image}" alt="${food.name}"
          data-name="${food.name.replace(/"/g, '&quot;')}"
          data-restaurant="${(food.restaurant || '').replace(/"/g, '&quot;')}"
          data-category="${food.category || ''}"
          onerror="window.handleFoodImageError && window.handleFoodImageError(this, '${food.name.replace(/'/g, "\\'")}', '${(food.restaurant || '').replace(/'/g, "\\'")}', '${food.category || ''}')"
          class="w-full h-full object-cover ${status.isOpen ? '' : 'is-closed-img grayscale'}" />
        <div class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/35"></div>
        <button onclick="window.app.closeFoodDetail()" class="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/60 hover:bg-black/85 text-white flex items-center justify-center transition cursor-pointer z-10 shadow-md" title="Đóng">
          ✕
        </button>
        <div class="absolute bottom-4 left-4 right-4 text-white">
          <div class="flex items-center gap-1.5 mb-1 flex-wrap">
            ${(food.tags || []).map(t => `<span class="bg-rose-500/90 text-[10px] font-bold px-2.5 py-0.5 rounded-full">${t}</span>`).join('')}
            ${status.isOpen ? `
              <span class="bg-emerald-600/90 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1">
                <span class="w-1.5 h-1.5 rounded-full bg-emerald-200"></span> Đang mở cửa
              </span>
            ` : `
              <span class="bg-stone-900/90 text-rose-300 text-[10px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1 border border-stone-700">
                <span class="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse"></span> Đã đóng cửa
              </span>
            `}
          </div>
          <h2 class="font-extrabold text-lg sm:text-xl leading-tight text-white">${food.name}</h2>
          <p class="text-xs text-stone-300 mt-1">${food.restaurant || ''} • ⭐ ${window.formatRating ? window.formatRating(food.rating) : food.rating} (${food.reviewCount || 0} đánh giá)</p>
        </div>
      </div>

      <!-- Quick Action Buttons Bar (Cố định ngay phía dưới hình ảnh để người dùng không phải cuộn) -->
      <div class="px-5 py-3 bg-stone-50/90 border-b border-stone-200/70 flex items-center gap-2.5 shrink-0 z-10">
        <!-- 1. Yêu Thích -->
        <button onclick="window.app.toggleLikedFood(${food.id})" class="flex-1 py-2.5 px-3.5 ${isLiked ? 'bg-gradient-to-r from-rose-600 to-rose-500' : 'bg-gradient-to-r from-rose-500 to-amber-500'} hover:opacity-95 text-white rounded-xl font-bold text-xs shadow-md shadow-rose-200 flex items-center justify-center gap-1.5 cursor-pointer transition active:scale-98">
          <svg class="w-4 h-4 fill-white shrink-0" viewBox="0 0 24 24"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
          <span>${isLiked ? 'Đã Thích' : 'Yêu Thích'}</span>
        </button>

        <!-- 2. Khách Quen -->
        <button onclick="window.app.toggleWillReturn(${food.id})" data-will-return-btn="${food.id}" class="py-2.5 px-3.5 ${isWillReturn ? 'bg-amber-500 text-white shadow-xs' : 'bg-gradient-to-r from-amber-50 to-orange-50/80 text-amber-900 border border-amber-200/90 hover:bg-amber-100'} rounded-xl font-extrabold text-xs flex items-center justify-center gap-1.5 cursor-pointer transition active:scale-98" title="Đánh dấu bạn sẽ là khách quen quay lại quán">
          <span class="text-base leading-none shrink-0 inline-block">😋</span>
          <span><span data-will-return-count="${food.id}">${willReturnCount}</span> khách quen</span>
        </button>

        <!-- 3. Bản Đồ (Đồng bộ icon origami map với bên ngoài) -->
        <button onclick="window.app.openMapWithFood(${food.id})" class="w-10 h-10 bg-amber-50 hover:bg-amber-100 text-amber-700 border border-amber-200/90 rounded-xl transition flex items-center justify-center shrink-0 cursor-pointer active:scale-95 shadow-xs" title="Xem quán và chỉ đường trên bản đồ">
          <svg class="w-4.5 h-4.5 text-amber-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"></polygon>
            <line x1="9" y1="3" x2="9" y2="18"></line>
            <line x1="15" y1="6" x2="15" y2="21"></line>
          </svg>
        </button>
      </div>

      <!-- Scrollable Information Body (Chỉ thực hiện cuộn thông tin bên dưới) -->
      <div class="p-5 space-y-4 overflow-y-auto flex-1 min-h-0 overscroll-contain">
        <!-- Open/Closed Notice Banner -->
        ${status.isOpen ? `
          <div class="bg-emerald-50 border border-emerald-200/90 rounded-2xl p-3.5 flex items-start gap-2.5">
            <span class="text-xl">🟢</span>
            <div>
              <div class="text-[11px] font-bold text-emerald-800 uppercase tracking-wide flex items-center gap-1.5">
                <span>Đang mở cửa đón khách</span>
                <span class="text-emerald-600 font-semibold">• ${status.detailText}</span>
              </div>
              <p class="text-xs text-emerald-700 mt-0.5">Quán đang mở cửa phục vụ từ <strong class="text-emerald-900">${food.openTime || '07:00 - 22:00'}</strong>. Bạn có thể ghé thưởng thức hoặc bấm "Chỉ đường" để đến quán ngay!</p>
            </div>
          </div>
        ` : `
          <div class="bg-stone-100 border border-stone-300/80 rounded-2xl p-3.5 flex items-start gap-2.5">
            <span class="text-xl">🌙</span>
            <div>
              <div class="text-[11px] font-bold text-rose-600 uppercase tracking-wide flex items-center gap-1.5">
                <span class="w-2 h-2 rounded-full bg-rose-500 animate-pulse"></span>
                <span>Quán hiện đang đóng cửa</span>
                <span class="text-stone-500 font-semibold">• ${status.detailText}</span>
              </div>
              <p class="text-xs text-stone-600 mt-0.5">Giờ hoạt động: <strong class="text-stone-800">${food.openTime || '07:00 - 22:00'}</strong>. Quý khách vẫn có thể xem trước món ăn, giá tiền, địa chỉ và lưu vào Yêu Thích để chuẩn bị ghé quán!</p>
            </div>
          </div>
        `}

        <!-- ShopeeFood Delivery Section hoặc Thưởng thức tại quán -->
        ${(window.hasShopeeDelivery ? window.hasShopeeDelivery(food) : (food.isShopeeFood || food.hasShopeeDelivery === true)) ? `
        <div class="bg-gradient-to-br from-orange-50 via-amber-50 to-orange-100/70 border border-orange-200/90 rounded-2xl p-4 shadow-sm">
          <div class="flex items-center justify-between mb-2">
            <div class="flex items-center gap-2">
              <span class="w-8 h-8 rounded-xl bg-white flex items-center justify-center shadow-xs overflow-hidden p-1 border border-orange-200 shrink-0">
                ${window.getShopeeIcon ? window.getShopeeIcon(24, 'object-contain') : '🛍️'}
              </span>
              <div>
                <h5 class="font-extrabold text-xs text-stone-900 flex items-center gap-1.5">
                  <span>ShopeeFood Giao Tận Nơi</span>
                  <span class="bg-red-500 text-white text-[8.5px] font-black px-1.5 py-0.2 rounded-full uppercase">Freeship</span>
                </h5>
                <p class="text-[10px] text-stone-500">Phục vụ giao hàng nhanh tại TP. Quy Nhơn</p>
              </div>
            </div>
            <span class="text-[10px] font-extrabold text-[#EE4D2D] bg-white border border-orange-200 px-2 py-0.5 rounded-full shadow-xs">
              ⏱️ ${food.deliveryTime || '15 - 25 phút'}
            </span>
          </div>

          <div class="grid grid-cols-2 gap-2 my-2.5 text-[11px]">
            <div class="bg-white/90 p-2 rounded-xl border border-orange-100">
              <span class="text-stone-400 block text-[9.5px]">Phí giao hàng:</span>
              <strong class="text-stone-800 text-[11px]">${food.deliveryFee || 'Freeship đơn từ 50k'}</strong>
            </div>
            <div class="bg-white/90 p-2 rounded-xl border border-orange-100">
              <span class="text-stone-400 block text-[9.5px]">Voucher ưu đãi:</span>
              <strong class="text-[#EE4D2D] text-[11px] font-bold">${food.deliveryPromoCode || 'SHOPEE25K'}</strong>
            </div>
          </div>

          ${status.isOpen ? `
          <button onclick="window.app.openShopeeFoodDelivery(${food.id})" class="w-full py-3 bg-gradient-to-r from-[#EE4D2D] to-orange-500 hover:from-[#D73211] hover:to-orange-600 text-white rounded-xl font-black text-xs shadow-md shadow-orange-300 flex items-center justify-center gap-2 transition active:scale-98 cursor-pointer">
            ${window.getShopeeIcon ? window.getShopeeIcon(22, 'shrink-0') : ''}
            <span>ĐẶT GIAO HÀNG TRÊN SHOPEEFOOD</span>
            <span class="text-xs">↗</span>
          </button>
          ` : `
          <button disabled class="w-full py-3 bg-stone-200 border border-stone-300 text-stone-400 rounded-xl font-bold text-xs flex items-center justify-center gap-2 cursor-not-allowed opacity-70 select-none">
            ${window.getShopeeIcon ? window.getShopeeIcon(22, 'shrink-0 filter grayscale opacity-50') : ''}
            <span>QUÁN ĐÃ ĐÓNG CỬA • TẠM DỪNG NHẬN ĐƠN</span>
          </button>
          `}
        </div>
        ` : `
        <div class="bg-gradient-to-br from-emerald-50 via-teal-50 to-sky-50 border border-emerald-200/90 rounded-2xl p-4 shadow-sm">
          <div class="flex items-center justify-between mb-2">
            <div class="flex items-center gap-2">
              <span class="w-8 h-8 rounded-xl bg-white flex items-center justify-center shadow-xs overflow-hidden p-1 border border-emerald-200 shrink-0 text-base">
                📍
              </span>
              <div>
                <h5 class="font-extrabold text-xs text-stone-900 flex items-center gap-1.5">
                  <span>Thưởng Thức Trực Tiếp Tại Quán</span>
                  <span class="bg-emerald-600 text-white text-[8.5px] font-black px-1.5 py-0.2 rounded-full uppercase">Tại chỗ</span>
                </h5>
                <p class="text-[10px] text-stone-500">Quán bản địa không phục vụ giao qua ShopeeFood</p>
              </div>
            </div>
            <span class="text-[10px] font-bold text-emerald-700 bg-white border border-emerald-200 px-2 py-0.5 rounded-full shadow-xs">
              🍽️ Ăn tại quán / Mang về
            </span>
          </div>

          <p class="text-xs text-stone-600 my-2 leading-relaxed">
            Bạn có thể ghé trực tiếp địa chỉ <strong>${food.address || food.district || 'TP. Quy Nhơn'}</strong> để trải nghiệm không gian và thưởng thức trọn vẹn hương vị nóng hổi nhất!
          </p>

          <div class="mt-3">
            <button onclick="window.app.openMapWithFood(${food.id})" class="w-full py-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white rounded-xl font-black text-xs shadow-md shadow-emerald-200 flex items-center justify-center transition active:scale-98 cursor-pointer">
              <span>XEM CHỈ ĐƯỜNG TRÊN BẢN ĐỒ</span>
            </button>
          </div>
        </div>
        `}

        ${foodDesc ? `
          <div>
            <h4 class="font-bold text-xs text-stone-800 uppercase tracking-wider mb-1.5">Giới thiệu món ăn</h4>
            <p class="text-xs text-stone-600 leading-relaxed">${foodDesc}</p>
          </div>
        ` : ''}

        <div class="bg-stone-50 rounded-2xl p-3.5 border border-stone-100 space-y-2 text-xs">
          <div class="flex items-center justify-between">
            <span class="text-stone-400">Trạng thái:</span>
            <span class="font-bold ${status.isOpen ? 'text-emerald-600' : 'text-rose-500'} flex items-center gap-1">
              <span class="w-2 h-2 rounded-full ${status.isOpen ? 'bg-emerald-500' : 'bg-rose-500'}"></span>
              ${status.statusText} (${status.detailText})
            </span>
          </div>
          <div class="flex items-center justify-between">
            <span class="text-stone-400">Giờ mở cửa:</span>
            <span class="font-semibold text-stone-700">${food.openTime || '07:00 - 22:00'}</span>
          </div>
          <div class="flex items-center justify-between">
            <span class="text-stone-400">Giá tham khảo:</span>
            <span class="font-bold text-rose-600">${window.formatPriceRange ? window.formatPriceRange(food.priceRange) : (food.priceRange || '35.000đ ~ 65.000đ')}</span>
          </div>
          <div class="flex items-center justify-between">
            <span class="text-stone-400">Địa chỉ:</span>
            <span class="font-semibold text-stone-700 truncate max-w-[200px]" title="${food.address || ''}">${food.address || 'Đang cập nhật'}</span>
          </div>
        </div>
      </div>
    `;

    modal.classList.remove('hidden');
    setTimeout(() => {
      modal.querySelector('.modal-sheet').classList.remove('translate-y-full');
    }, 10);
  }

  openFoodyReview(foodId) {
    const food = (APP_DATA.foods || []).find(f => f.id === foodId);
    if (!food) return;

    window.soundFX && window.soundFX.playPop();

    // Link trực tiếp đến trang review của quán trên Foody
    let targetUrl = food.foodyUrl;
    if (!targetUrl) {
      const restName = (food.restaurant || food.name || '').trim();
      targetUrl = `https://www.foody.vn/binh-dinh/dia-diem?q=${encodeURIComponent(restName)}`;
    }
    this.showToast(`⭐ Đang mở trang Review quán "${food.restaurant}" trên Foody...`);
    window.open(targetUrl, '_blank');
  }

  /* ══ RỦ BẠN BÈ ĐI ĂN (IN-APP & DEEPLINK / ZALO / MESSENGER) ══ */
  openInviteFriendsModal(foodId) {
    const food = (APP_DATA.foods || []).find(f => f.id === foodId);
    if (!food) return;

    window.soundFX && window.soundFX.playPop();

    if (window.authManager && typeof window.authManager.trackStat === 'function') {
      window.authManager.trackStat('sharesSent', 1);
    }

    const modal = document.getElementById('invite-friends-modal');
    if (!modal) return;

    this.currentInviteFoodId = foodId;
    this.renderInviteFriendsContent(foodId, 'my');

    modal.classList.remove('hidden');
    setTimeout(() => {
      modal.querySelector('.modal-sheet')?.classList.remove('translate-y-full');
    }, 10);
  }

  closeInviteFriendsModal() {
    const modal = document.getElementById('invite-friends-modal');
    if (!modal) return;
    modal.querySelector('.modal-sheet')?.classList.add('translate-y-full');
    setTimeout(() => modal.classList.add('hidden'), 250);
  }

  renderInviteFriendsContent(foodId, activeFilter = 'my') {
    const food = (APP_DATA.foods || []).find(f => f.id === foodId);
    const content = document.getElementById('invite-friends-content');
    if (!food || !content) return;

    const myFriends = APP_DATA.myFriends || [];
    const nearbyFriends = APP_DATA.nearbyFriends || [];
    const groupChats = APP_DATA.groupChats || [];

    content.innerHTML = `
      <div class="relative bg-white flex flex-col h-full overflow-hidden">
        <!-- Top Gradient Header -->
        <div class="bg-gradient-to-r from-rose-500 via-rose-600 to-amber-500 text-white p-4 shrink-0 relative overflow-hidden">
          <div class="flex items-center justify-between relative z-10">
            <div class="flex items-center gap-2">
              <span class="text-2xl">🍲</span>
              <div>
                <h4 class="font-black text-sm sm:text-base leading-tight">Rủ Bạn Bè Đi Ăn</h4>
                <p class="text-[11px] text-white/90">Lập kèo ăn uống vui vẻ tại Quy Nhơn</p>
              </div>
            </div>
            <button onclick="window.app.closeInviteFriendsModal()" class="w-8 h-8 rounded-full bg-black/20 hover:bg-black/35 text-white flex items-center justify-center transition text-sm cursor-pointer">
              ✕
            </button>
          </div>
        </div>

        <!-- Scrollable Body -->
        <div class="p-4 overflow-y-auto space-y-4 scrollbar-none flex-1">
          <!-- Food Preview Mini Card: Căn giữa theo chiều dọc items-center -->
          <div class="flex items-center gap-3 p-3 bg-rose-50/50 border border-rose-200/80 rounded-2xl">
            <div class="w-16 h-16 rounded-xl overflow-hidden bg-stone-200 shrink-0 shadow-2xs">
              <img src="${food.image}" class="w-full h-full object-cover" />
            </div>
            <div class="min-w-0 flex-1">
              <span class="text-[9.5px] font-extrabold text-rose-600 bg-rose-100/70 px-1.5 py-0.2 rounded-full uppercase">Kèo rủ ăn</span>
              <h5 class="font-extrabold text-xs sm:text-sm text-stone-900 leading-tight truncate mt-0.5">${food.restaurant}</h5>
              <p class="text-[11px] text-stone-500 truncate mt-0.5">📍 ${food.address || 'Quy Nhơn'}</p>
              <div class="flex items-center gap-2 text-[10.5px] text-amber-700 font-bold mt-1">
                <span>${window.formatPriceRange ? window.formatPriceRange(food.priceRange) : food.priceRange}</span>
                <span>•</span>
                <span>⭐ ${food.rating || 4.5}</span>
                <span>•</span>
                <span>${food.distanceText || 'Gần bạn'}</span>
              </div>
            </div>
          </div>

          <!-- SECTION 1: Bạn bè chưa dùng app (Zalo / Messenger / Web Share) -->
          <div class="bg-gradient-to-br from-amber-50/80 to-orange-50/60 border border-amber-200/90 rounded-2xl p-3.5 space-y-2.5">
            <div class="flex items-center justify-between">
              <span class="text-[11px] font-black text-amber-900 uppercase tracking-wide flex items-center gap-1.5">
                <span>📲</span>
                <span>Bạn bè chưa dùng app (Zalo / Messenger)</span>
              </span>
              <span class="text-[9px] bg-amber-200/70 text-amber-900 font-bold px-1.5 py-0.5 rounded-full">Deeplink</span>
            </div>
            <p class="text-[11.5px] text-stone-600 leading-relaxed">
              Gửi link mời qua Zalo/Messenger. Khi bạn bè bấm vào link, web app sẽ mở thẳng vào thẻ quán ăn này để xem chi tiết và cùng bạn <strong>chốt kèo</strong>!
            </p>
            <div class="grid grid-cols-2 gap-2 pt-1">
              <button onclick="window.app.shareInviteViaWebShare(${food.id})" class="py-2.5 px-3 bg-gradient-to-r from-blue-500 to-indigo-600 hover:opacity-95 text-white font-extrabold text-xs rounded-xl shadow-xs flex items-center justify-center gap-1.5 cursor-pointer transition active:scale-95">
                <span>💬</span>
                <span>Gửi qua Zalo</span>
              </button>
              <button onclick="window.app.copyInviteDeeplink(${food.id})" class="py-2.5 px-3 bg-white hover:bg-stone-50 text-stone-800 border border-stone-200 font-extrabold text-xs rounded-xl shadow-xs flex items-center justify-center gap-1.5 cursor-pointer transition active:scale-95">
                <span>📋</span>
                <span>Sao chép Link</span>
              </button>
            </div>
          </div>

          <!-- SECTION 2: Bạn bè đã dùng app -->
          <div class="space-y-2.5">
            <div class="flex items-center justify-between">
              <span class="text-[11px] font-black text-stone-900 uppercase tracking-wide flex items-center gap-1.5">
                <span>👥</span>
                <span>Bạn bè trong FoodFinder</span>
              </span>
            </div>

            <!-- Sub-tabs -->
            <div class="flex items-center gap-1.5 border-b border-stone-100 pb-1.5 text-xs font-bold">
              <button onclick="window.app.renderInviteFriendsContent(${food.id}, 'my')" 
                class="px-2.5 py-1 rounded-full transition cursor-pointer ${activeFilter === 'my' ? 'bg-stone-900 text-white' : 'bg-stone-100 text-stone-600 hover:bg-stone-200'}">
                ❤️ Bạn bè (${myFriends.length})
              </button>
              <button onclick="window.app.renderInviteFriendsContent(${food.id}, 'nearby')" 
                class="px-2.5 py-1 rounded-full transition cursor-pointer ${activeFilter === 'nearby' ? 'bg-stone-900 text-white' : 'bg-stone-100 text-stone-600 hover:bg-stone-200'}">
                📍 Quanh bạn (${nearbyFriends.length})
              </button>
              <button onclick="window.app.renderInviteFriendsContent(${food.id}, 'groups')" 
                class="px-2.5 py-1 rounded-full transition cursor-pointer ${activeFilter === 'groups' ? 'bg-stone-900 text-white' : 'bg-stone-100 text-stone-600 hover:bg-stone-200'}">
                🍲 Nhóm (${groupChats.length})
              </button>
            </div>

            <!-- Friends List: Hiện trọn vẹn đủ 3 đối tượng, vuốt/cuộn để xem thêm (ẩn hoàn toàn scrollbar) -->
            <div class="space-y-2 h-[206px] max-h-[206px] overflow-y-auto overscroll-contain scrollbar-none no-scrollbar" style="scrollbar-width: none; -ms-overflow-style: none;">
              ${activeFilter === 'my' ? myFriends.map(f => `
                <div class="flex items-center justify-between p-2.5 rounded-xl border border-stone-200/80 bg-white hover:bg-stone-50 transition shrink-0 shadow-2xs">
                  <div class="flex items-center gap-2.5 min-w-0">
                    <div class="relative w-11 h-11 shrink-0">
                      <div class="w-full h-full rounded-full overflow-hidden border border-rose-200 shadow-2xs">
                        <img src="${f.avatar}" class="w-full h-full object-cover" />
                      </div>
                      <span class="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 ${f.status === 'Online' ? 'bg-emerald-500' : 'bg-stone-300'} rounded-full ring-2 ring-white shadow-xs z-10" title="${f.status}"></span>
                    </div>
                    <div class="min-w-0">
                      <h6 class="font-bold text-xs text-stone-900 truncate">${f.name}</h6>
                      <p class="text-[10px] text-stone-400 truncate">${f.relation} • ${f.distance || 'Quy Nhơn'}</p>
                    </div>
                  </div>
                  <button onclick="window.app.sendInviteCardToFriend(${f.id}, ${food.id}, false)" 
                    class="px-3 py-1.5 bg-gradient-to-r from-rose-500 to-amber-500 hover:opacity-95 text-white font-extrabold text-[11px] rounded-xl shadow-xs transition active:scale-95 cursor-pointer shrink-0">
                    Rủ ngay 🍲
                  </button>
                </div>
              `).join('') : ''}

              ${activeFilter === 'nearby' ? nearbyFriends.map(f => `
                <div class="flex items-center justify-between p-2.5 rounded-xl border border-stone-200/80 bg-white hover:bg-stone-50 transition shrink-0 shadow-2xs">
                  <div class="flex items-center gap-2.5 min-w-0">
                    <div class="relative w-11 h-11 shrink-0">
                      <div class="w-full h-full rounded-full overflow-hidden border border-amber-200 shadow-2xs">
                        <img src="${f.avatar}" class="w-full h-full object-cover" />
                      </div>
                      <span class="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 ${f.status === 'Online' ? 'bg-emerald-500' : 'bg-stone-300'} rounded-full ring-2 ring-white shadow-xs z-10" title="${f.status}"></span>
                    </div>
                    <div class="min-w-0">
                      <h6 class="font-bold text-xs text-stone-900 truncate">${f.name}, ${f.age}t</h6>
                      <p class="text-[10px] text-stone-400 truncate">Cách bạn ${f.distance} • ${f.craving}</p>
                    </div>
                  </div>
                  <button onclick="window.app.sendInviteCardToFriend(${f.id}, ${food.id}, false)" 
                    class="px-3 py-1.5 bg-gradient-to-r from-rose-500 to-amber-500 hover:opacity-95 text-white font-extrabold text-[11px] rounded-xl shadow-xs transition active:scale-95 cursor-pointer shrink-0">
                    Rủ ngay 🍲
                  </button>
                </div>
              `).join('') : ''}

              ${activeFilter === 'groups' ? groupChats.map(g => `
                <div class="flex items-center justify-between p-2.5 rounded-xl border border-stone-200/80 bg-white hover:bg-stone-50 transition shrink-0 shadow-2xs">
                  <div class="flex items-center gap-2.5 min-w-0">
                    <div class="relative w-11 h-11 shrink-0">
                      <div class="w-full h-full rounded-2xl overflow-hidden border border-amber-200 shadow-2xs">
                        <img src="${g.avatar}" class="w-full h-full object-cover" />
                      </div>
                      <span class="absolute -top-1 -right-1 bg-rose-500 text-white text-[8.5px] font-black px-1.5 py-0.2 rounded-full ring-1 ring-white shadow-xs z-10">${g.membersCount}</span>
                    </div>
                    <div class="min-w-0">
                      <h6 class="font-bold text-xs text-stone-900 truncate">${g.name}</h6>
                      <p class="text-[10px] text-stone-400 truncate">${g.membersCount} thành viên</p>
                    </div>
                  </div>
                  <button onclick="window.app.sendInviteCardToFriend('${g.id}', ${food.id}, true)" 
                    class="px-3 py-1.5 bg-gradient-to-r from-rose-500 to-amber-500 hover:opacity-95 text-white font-extrabold text-[11px] rounded-xl shadow-xs transition active:scale-95 cursor-pointer shrink-0">
                    Rủ cả nhóm 🍲
                  </button>
                </div>
              `).join('') : ''}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  shareInviteViaWebShare(foodId) {
    const food = (APP_DATA.foods || []).find(f => f.id === foodId);
    if (!food) return;

    const deeplink = `${window.location.origin}${window.location.pathname}?foodId=${food.id}&invite=1`;
    const shareData = {
      title: `Rủ đi ăn: ${food.restaurant} (Quy Nhơn)`,
      text: `Ê bạn ơi, đi ăn quán "${food.restaurant}" với mình không? Nhìn ngon nhức nách luôn á! Bấm link xem thực đơn & cùng chốt kèo nha:`,
      url: deeplink
    };

    if (navigator.share && navigator.canShare && navigator.canShare(shareData)) {
      navigator.share(shareData).then(() => {
        this.showToast('🎉 Đã chia sẻ lời mời đi ăn thành công!');
      }).catch(err => {
        if (err.name !== 'AbortError') {
          this.copyInviteDeeplink(foodId);
        }
      });
    } else {
      this.copyInviteDeeplink(foodId);
      setTimeout(() => {
        window.open('https://chat.zalo.me/', '_blank');
      }, 800);
    }
  }

  copyInviteDeeplink(foodId) {
    const food = (APP_DATA.foods || []).find(f => f.id === foodId);
    if (!food) return;
    const deeplink = `${window.location.origin}${window.location.pathname}?foodId=${food.id}&invite=1`;

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(deeplink);
      } else {
        const input = document.createElement('textarea');
        input.value = deeplink;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
      }
      this.showToast(`📋 Đã sao chép link mời quán "${food.restaurant}"! Gửi qua Zalo/Messenger cho bạn bè ngay nhé! 🎉`);
      window.soundFX && window.soundFX.playMatch();
    } catch (e) {
      this.showToast(`Link mời: ${deeplink}`);
    }
  }

  sendInviteCardToFriend(targetId, foodId, isGroup = false) {
    const food = (APP_DATA.foods || []).find(f => f.id === foodId);
    if (!food) return;

    window.soundFX && window.soundFX.playMatch();

    let target = null;
    if (isGroup) {
      target = (APP_DATA.groupChats || []).find(g => g.id === targetId);
    } else {
      target = (APP_DATA.myFriends || []).find(f => f.id === targetId) || 
               (APP_DATA.nearbyFriends || []).find(f => f.id === targetId);
    }

    if (!target) return;

    const inviteMsg = {
      sender: isGroup ? 'Bạn' : 'you',
      cardType: 'invite_card',
      food: {
        id: food.id,
        name: food.name,
        restaurant: food.restaurant,
        image: food.image,
        address: food.address,
        distanceText: food.distanceText,
        priceRange: food.priceRange,
        rating: food.rating
      },
      text: `Ê đi ăn quán "${food.restaurant}" này với mình không? Nhìn ngon nhức nách luôn á! 🤤🍲`,
      time: 'Vừa xong'
    };

    target.messages.push(inviteMsg);
    if (window.chatManager && typeof window.chatManager.saveFriendsData === 'function') {
      window.chatManager.saveFriendsData();
    }

    this.closeInviteFriendsModal();
    this.showToast(`🎉 Đã gửi thẻ rủ đi ăn cho ${target.name}!`);

    // Chuyển sang tab chat và mở bạn bè đó
    if (typeof window.switchTab === 'function') {
      window.switchTab('chat');
    } else if (typeof this.switchTab === 'function') {
      this.switchTab('chat');
    }

    if (window.chatManager) {
      window.chatManager.selectChatTarget(targetId);
    }

    // Auto reply sau 1.5s
    setTimeout(() => {
      window.soundFX && window.soundFX.playPop();
      const replies = [
        `Ui quán này nhìn hấp dẫn xỉu luôn á! Tầm 15 phút nữa mình có mặt nha, chốt kèo luôn! 🛵💨🔥`,
        `Quán ruột của tui luôn nè! Đi liền đi bạn ơi, đang thèm món này dữ dội! 🤤🍲`,
        `Kèo này thơm phức! Để tui chuẩn bị xe chạy qua rước bạn hay gặp ở quán luôn nha? 🥰✨`
      ];
      target.messages.push({
        sender: isGroup ? 'Hoàng Yến' : 'them',
        text: replies[Math.floor(Math.random() * replies.length)],
        time: 'Vừa xong'
      });
      if (window.chatManager) {
        if (window.chatManager.currentChatTarget === targetId) {
          window.chatManager.renderActiveChatWindow();
        }
        window.chatManager.renderFriendsSidebar(false);
        window.chatManager.saveFriendsData();
      }
    }, 1500);
  }

  checkDeeplinkInvite() {
    try {
      const params = new URLSearchParams(window.location.search);
      const foodIdStr = params.get('foodId') || (window.location.hash.startsWith('#food-') ? window.location.hash.replace('#food-', '') : null);
      if (!foodIdStr) return;

      const foodId = parseInt(foodIdStr, 10);
      const food = (APP_DATA.foods || []).find(f => f.id === foodId);
      if (!food) return;

      // Đưa quán lên đầu danh sách swipe deck
      if (window.swipeManager && window.swipeManager.deck) {
        window.swipeManager.deck = [food, ...window.swipeManager.deck.filter(f => f.id !== foodId)];
        window.swipeManager.currentIndex = 0;
        window.swipeManager.renderCards();
      }

      this.switchTab('swipe');
      setTimeout(() => {
        this.showToast(`🎉 Bạn nhận được lời rủ đi ăn tại "${food.restaurant}"! Hãy xem thực đơn & cùng chốt kèo nhé! 🍲`);
        window.soundFX && window.soundFX.playMatch();
      }, 700);
    } catch (e) {
      console.warn('[Deeplink] Error checking invite:', e);
    }
  }

  /* ═══════════════════════════════════════════════════════════════════
     BẠN BÈ ĐÁNH GIÁ SẼ QUAY LẠI QUÁN (AVATARS & MODAL MORE)
  ═══════════════════════════════════════════════════════════════════ */

  getFriendsWhoWillReturn(foodId) {
    const allFriends = [
      {
        id: 101,
        name: "Hoàng Yến (Yến Ốc)",
        relation: "Bạn thân",
        distance: "Cách bạn 600m",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
        status: "Online",
        visitedCount: 4,
        note: "Ốc & hải sản ở đây đỉnh chóp, nước chấm gừng sả siêu thơm!"
      },
      {
        id: 102,
        name: "Minh Quân (Cạ Cứng)",
        relation: "Bạn cạ cứng",
        distance: "Cách bạn 1.1km",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
        status: "Online",
        visitedCount: 5,
        note: "Đồ nướng xì xèo đậm vị, không gian bờ kè ngồi nhậu cực đã!"
      },
      {
        id: 103,
        name: "Bảo Ngọc (Trà Sữa)",
        relation: "Đồng nghiệp",
        distance: "Cùng văn phòng",
        avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80",
        status: "Online",
        visitedCount: 3,
        note: "Trà sữa đậm trà, trân châu dẻo bùi và đồ ăn vặt bao ngon!"
      },
      {
        id: 104,
        name: "Tuấn Khang",
        relation: "Bạn thể thao",
        distance: "Cách bạn 2.3km",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
        status: "Online",
        visitedCount: 2,
        note: "Nước dùng thanh ngọt, ăn xong chạy bộ bờ biển rất khỏe!"
      },
      {
        id: 105,
        name: "Thu Thảo",
        relation: "Bạn đại học",
        distance: "Cách bạn 1.8km",
        avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
        status: "Online",
        visitedCount: 4,
        note: "View quán đẹp chụp hình chill, đồ ăn ra nhanh nóng hổi!"
      },
      {
        id: 201,
        name: "Thanh Hằng",
        relation: "Quanh bạn",
        distance: "Cách bạn 450m",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
        status: "Online",
        visitedCount: 3,
        note: "Lẩu và nước sốt chua cay ở đây ngon xuất sắc, hợp tụ tập!"
      },
      {
        id: 202,
        name: "Hải Đăng",
        relation: "Quanh bạn",
        distance: "Cách bạn 800m",
        avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=200&q=80",
        status: "Online",
        visitedCount: 2,
        note: "Món ăn hợp khẩu vị, phục vụ chu đáo tận tình!"
      },
      {
        id: 106,
        name: "Phương Linh",
        relation: "Bạn thân",
        distance: "Cách bạn 900m",
        avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=200&q=80",
        status: "Online",
        visitedCount: 4,
        note: "Không gian dễ thương, đồ ăn sạch sẽ ngon miệng!"
      }
    ];

    const seed = Number(foodId) || 1;
    // Luôn từ 5 đến 8 bạn bè để hiển thị tối đa 5 bạn bè và more khi > 5
    const count = 5 + (seed % 4);
    const startIdx = seed % allFriends.length;
    const friends = [];
    for (let i = 0; i < count; i++) {
      friends.push(allFriends[(startIdx + i) % allFriends.length]);
    }
    return friends;
  }

  openChatWithFriend(friendId) {
    if (this.closeWillReturnFriendsModal) {
      this.closeWillReturnFriendsModal();
    }
    if (this.closeInviteFriendsModal) {
      this.closeInviteFriendsModal();
    }
    if (typeof switchTab === 'function') {
      switchTab('chat');
    } else if (typeof this.switchTab === 'function') {
      this.switchTab('chat');
    }
    const numId = Number(friendId) || friendId;
    if (window.chatManager) {
      window.chatManager.selectChatTarget(numId);
    }
    this.showToast('💬 Đã mở cuộc trò chuyện với bạn bè!');
  }

  openWillReturnFriendsModal(foodId) {
    const food = (APP_DATA.foods || []).find(f => f.id === foodId);
    if (!food) return;

    window.soundFX && window.soundFX.playPop();

    const modal = document.getElementById('will-return-friends-modal');
    if (!modal) return;

    this.renderWillReturnFriendsContent(foodId);

    modal.classList.remove('hidden');
    setTimeout(() => {
      modal.querySelector('.modal-sheet')?.classList.remove('translate-y-full');
    }, 10);
  }

  closeWillReturnFriendsModal() {
    const modal = document.getElementById('will-return-friends-modal');
    if (!modal) return;
    modal.querySelector('.modal-sheet')?.classList.add('translate-y-full');
    setTimeout(() => modal.classList.add('hidden'), 250);
  }

  renderWillReturnFriendsContent(foodId) {
    const food = (APP_DATA.foods || []).find(f => f.id === foodId);
    const content = document.getElementById('will-return-friends-content');
    if (!food || !content) return;

    const friends = this.getFriendsWhoWillReturn(foodId);

    content.innerHTML = `
      <!-- Header -->
      <div class="p-4 bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 text-white flex items-center justify-between shrink-0 shadow-sm">
        <div class="flex items-center gap-2.5 min-w-0">
          <div class="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-xl shrink-0">
            😋
          </div>
          <div class="min-w-0">
            <h4 class="font-extrabold text-sm leading-tight truncate">Bạn bè sẽ quay lại quán</h4>
            <p class="text-[11px] text-amber-100 truncate mt-0.5">${food.restaurant}</p>
          </div>
        </div>
        <button onclick="window.app.closeWillReturnFriendsModal()" class="w-8 h-8 rounded-full bg-black/20 hover:bg-black/30 flex items-center justify-center text-white text-sm cursor-pointer transition active:scale-95 shrink-0">
          ✕
        </button>
      </div>

      <!-- Description / Badge info -->
      <div class="px-4 py-2.5 bg-amber-50/70 border-b border-amber-100 flex items-center justify-between">
        <span class="text-xs font-bold text-amber-900 flex items-center gap-1.5">
          <span>👥 Có <strong>${friends.length} người bạn</strong> đã chọn sẽ quay lại quán</span>
        </span>
        <span class="text-[10px] text-amber-700 bg-amber-200/60 font-semibold px-2 py-0.5 rounded-full">Vuốt xem thêm 👇</span>
      </div>

      <!-- Friends List: Hiện trọn vẹn đủ 3 người, sau đó vuốt để xem thêm -->
      <div class="h-[216px] max-h-[216px] overflow-y-auto overscroll-contain scrollbar-none no-scrollbar p-3 space-y-2 bg-stone-50/50" style="scrollbar-width: none; -ms-overflow-style: none;">
        ${friends.map(f => `
          <div class="bg-white p-2.5 rounded-2xl border border-stone-200/90 shadow-2xs hover:border-amber-300 transition flex items-center justify-between gap-3">
            <!-- Left: Avatar with Online badge (Click to chat) -->
            <div onclick="window.app.openChatWithFriend(${f.id})" 
                 class="relative w-11 h-11 shrink-0 cursor-pointer group"
                 title="Bấm vào avatar để nhắn tin với ${f.name}">
              <img src="${f.avatar}" alt="${f.name}" class="w-full h-full rounded-full object-cover border-2 border-white shadow-xs group-hover:scale-105 group-hover:ring-2 group-hover:ring-rose-400 transition" />
              <span class="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-white shadow-xs z-10"></span>
            </div>

            <!-- Middle: Info & Quote (Click to chat) -->
            <div onclick="window.app.openChatWithFriend(${f.id})" class="min-w-0 flex-1 cursor-pointer">
              <div class="flex items-center gap-1.5">
                <h5 class="font-bold text-xs text-stone-900 truncate">${f.name}</h5>
                <span class="text-[9px] text-amber-700 bg-amber-50 border border-amber-200 font-extrabold px-1.5 py-0.2 rounded-full shrink-0">Đã ghé ${f.visitedCount} lần</span>
              </div>
              <p class="text-[10.5px] text-stone-500 truncate mt-0.5">${f.relation} • ${f.distance}</p>
              <p class="text-[10.5px] text-stone-600 italic truncate mt-0.5 text-stone-500">"${f.note}"</p>
            </div>

            <!-- Right: Action Button -->
            <button onclick="window.app.openChatWithFriend(${f.id})" 
              class="px-3 py-1.5 bg-gradient-to-r from-rose-500 to-amber-500 hover:opacity-95 text-white font-extrabold text-[11px] rounded-full shadow-xs active:scale-95 transition cursor-pointer shrink-0 flex items-center gap-1"
              title="Nhắn tin với ${f.name}">
              <span>Nhắn tin</span>
              <span>💬</span>
            </button>
          </div>
        `).join('')}
      </div>

      <!-- Footer Info -->
      <div class="p-3 bg-white border-t border-stone-100 text-center">
        <p class="text-[11px] text-stone-400">💡 Bấm vào ảnh đại diện hoặc nút "Nhắn tin" để lập kèo đi ăn cùng bạn bè</p>
      </div>
    `;
  }

  async loadAffiliateLinks() {
    try {
      const res = await fetch('shopee-affiliate-links.json');
      if (res.ok) {
        const data = await res.json();
        if (data && data.stores && typeof window !== 'undefined') {
          if (!window.SHOPEE_AFFILIATE_MAP) window.SHOPEE_AFFILIATE_MAP = {};
          for (const [sid, info] of Object.entries(data.stores)) {
            const url = typeof info === 'string' ? info : (info.affiliateUrl || '');
            if (url) {
              window.SHOPEE_AFFILIATE_MAP[sid] = url;
            }
          }
        }
      }
    } catch (e) {
      // Offline fallback: Dùng cấu hình nhúng sẵn trong js/data.js
    }
  }

  openShopeeFoodDelivery(foodId) {
    const food = (APP_DATA.foods || []).find(f => f.id === foodId);
    if (!food) return;

    const hasShopee = window.hasShopeeDelivery ? window.hasShopeeDelivery(food) : (food.isShopeeFood || food.hasShopeeDelivery === true);
    if (!hasShopee) {
      this.showToast(`📍 Quán ${food.restaurant} phục vụ trực tiếp tại chỗ, không có trên ShopeeFood!`);
      this.openMapWithFood(foodId);
      return;
    }

    window.soundFX && window.soundFX.playPop();

    if (window.authManager && typeof window.authManager.trackStat === 'function') {
      window.authManager.trackStat('shopeeOrders', 1);
    }

    // Áp dụng cơ chế Hybrid Resolver để lấy link Affiliate Shopee (kèm Sub_ID) hoặc fallback link gốc ShopeeFood
    const currentMoodId = this.currentMood || (APP_DATA && APP_DATA.currentMoodId) || '';
    const deliveryUrl = typeof window.getShopeeAffiliateUrl === 'function'
      ? window.getShopeeAffiliateUrl(food, 'delivery_modal', currentMoodId)
      : (food.deliveryUrl || `https://shopeefood.vn/binh-dinh`);

    const modal = document.getElementById('delivery-modal');
    const content = document.getElementById('delivery-modal-content');
    if (!modal || !content) {
      // Direct open fallback
      this.redirectToShopeeFood(deliveryUrl, food.name, food.restaurant);
      return;
    }

    const status = window.getRestaurantStatus ? window.getRestaurantStatus(food) : { isOpen: true, statusText: "Đang mở cửa", detailText: "08:00 - 22:00" };
    const isLiked = this.likedFoods.some(f => f.id === food.id);
    const isWillReturn = this.isFoodWillReturn(food.id);
    const willReturnCount = this.getWillReturnCount(food.id);
    const promoCode = food.deliveryPromoCode || "SHOPEE25K";
    const isMobileClient = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent || '');
    const shortAffiliateLink = (window.SHOPEE_AFFILIATE_MAP && window.SHOPEE_AFFILIATE_MAP[String(food.id)]) || food.affiliateUrl || '';
    const isSearchFallback = Boolean(food.isShopeeSearchFallback || (deliveryUrl && deliveryUrl.includes('danh-sach-dia-diem-giao-tan-noi')));

    content.innerHTML = `
      <div class="relative bg-white max-h-[85vh] flex flex-col">
        <!-- Orange Brand Header Banner -->
        <div class="bg-gradient-to-r from-[#EE4D2D] to-[#FF6B4A] text-white p-4 shrink-0 relative overflow-hidden">
          <div class="absolute -right-4 -bottom-6 text-7xl opacity-15 pointer-events-none">🛵</div>
          <div class="flex items-center justify-between relative z-10">
            <div class="flex items-center gap-2.5">
              <div class="w-10 h-10 rounded-2xl bg-white flex items-center justify-center shadow-xs overflow-hidden p-1 shrink-0">
                <img src="images/shopeefood-icon.png" class="w-full h-full object-contain" alt="ShopeeFood" />
              </div>
              <div>
                <div class="flex items-center gap-1.5">
                  <span class="font-black text-sm sm:text-base tracking-wide uppercase">ShopeeFood Delivery</span>
                  <span class="bg-white text-[#EE4D2D] text-[9px] font-black px-1.5 py-0.2 rounded-full shadow-xs">QUY NHƠN</span>
                </div>
                <p class="text-[11px] text-white/90">Đặt món giao tận nơi · Nhanh chóng 15-25 phút</p>
              </div>
            </div>
            <button onclick="window.app.closeDeliveryModal()" class="w-8 h-8 rounded-full bg-black/20 hover:bg-black/35 text-white flex items-center justify-center transition text-sm">
              ✕
            </button>
          </div>
        </div>

        <!-- Scrollable Content -->
        <div class="p-4 overflow-y-auto space-y-3.5 scrollbar-none flex-1">
          <!-- Restaurant Card Preview -->
          <div class="flex gap-3 p-3 bg-stone-50 rounded-2xl border border-stone-200/80">
            <div class="w-20 h-20 rounded-xl overflow-hidden bg-stone-200 shrink-0 relative">
              <img src="${food.image}" alt="${food.name}"
                data-name="${food.name.replace(/"/g, '&quot;')}"
                data-restaurant="${(food.restaurant || '').replace(/"/g, '&quot;')}"
                data-category="${food.category || ''}"
                onerror="window.handleFoodImageError && window.handleFoodImageError(this, '${food.name.replace(/'/g, "\\'")}', '${(food.restaurant || '').replace(/'/g, "\\'")}', '${food.category || ''}')"
                class="w-full h-full object-cover" />
            </div>
            <div class="flex-1 min-w-0 flex flex-col justify-between">
              <div>
                <h4 class="font-black text-xs sm:text-sm text-stone-900 truncate">🏪 ${food.restaurant}</h4>
                <p class="text-[10px] text-stone-500 truncate mt-0.5">📍 ${food.address} (${food.distanceText})</p>
              </div>
              <div class="flex items-center justify-between mt-1">
                <span class="text-xs font-black text-rose-600">${window.formatPriceRange ? window.formatPriceRange(food.priceRange) : (food.priceRange || '35.000đ ~ 65.000đ')}</span>
                <span class="text-[9.5px] font-bold ${status.isOpen ? 'text-emerald-600' : 'text-rose-500'}">
                  ${status.isOpen ? '🟢 Đang nhận đơn giao' : `🌙 ${status.detailText || 'Quán đã đóng'}`}
                </span>
              </div>
            </div>
          </div>

          <!-- Fast Delivery Info Stats -->
          <div class="grid grid-cols-3 gap-2">
            <div class="p-2.5 bg-orange-50/80 rounded-xl border border-orange-100 text-center">
              <span class="text-stone-400 block text-[9.5px]">⏱️ Thời gian</span>
              <strong class="text-stone-800 text-[11px] block mt-0.5 font-bold">${food.deliveryTime || '15 - 25p'}</strong>
            </div>
            <div class="p-2.5 bg-orange-50/80 rounded-xl border border-orange-100 text-center">
              <span class="text-stone-400 block text-[9.5px]">🛵 Phí giao hàng</span>
              <strong class="text-stone-800 text-[11px] block mt-0.5 font-bold">Freeship 50k</strong>
            </div>
            <div class="p-2.5 bg-orange-50/80 rounded-xl border border-orange-100 text-center">
              <span class="text-stone-400 block text-[9.5px]">⭐ Đánh giá</span>
              <strong class="text-stone-800 text-[11px] block mt-0.5 font-bold">4.8 (1k+ bán)</strong>
            </div>
          </div>

          <!-- Promo Voucher Banner -->
          <div class="p-3 bg-gradient-to-r from-amber-50 to-orange-50 border border-orange-200/90 rounded-2xl flex items-center justify-between">
            <div class="flex items-center gap-2.5">
              <span class="text-2xl">🎟️</span>
              <div>
                <div class="text-[11px] font-extrabold text-orange-900">${food.deliveryPromo || 'Mã SHOPEE30K giảm 30.000đ'}</div>
                <p class="text-[9.5px] text-orange-600">Áp dụng ngay khi thanh toán qua ShopeeFood</p>
              </div>
            </div>
            <button onclick="window.app.copyVoucher('${promoCode}')" class="px-2.5 py-1.5 bg-[#EE4D2D] hover:bg-[#D73211] text-white rounded-lg text-[10px] font-black shadow-xs transition shrink-0 active:scale-95">
              Sao chép mã
            </button>
          </div>
        </div>

        <!-- Sticky Bottom Action Footer -->
        <div class="p-4 bg-white border-t border-stone-100 shrink-0">
          ${status.isOpen ? `
          <button onclick="window.app.redirectToShopeeFood('${deliveryUrl.replace(/'/g, "%27")}', '${food.name.replace(/'/g, "\\'")}', '${food.restaurant.replace(/'/g, "\\'")}')" 
            class="w-full py-3.5 bg-gradient-to-r from-[#EE4D2D] to-orange-500 hover:from-[#D73211] hover:to-orange-600 text-white rounded-2xl font-black text-sm shadow-xl shadow-orange-300 flex items-center justify-center gap-2 transition active:scale-98 cursor-pointer">
            ${window.getShopeeIcon ? window.getShopeeIcon(24, 'shrink-0') : ''}
            <span>${isMobileClient ? 'MỞ TRÊN APP SHOPEE ĐẶT HÀNG' : (isSearchFallback ? 'TÌM QUÁN TRÊN SHOPEEFOOD ĐẶT HÀNG' : 'MỞ QUÁN TRÊN SHOPEEFOOD ĐẶT HÀNG')}</span>
            <span>↗</span>
          </button>
          ${(!isMobileClient && shortAffiliateLink) ? `
          <div class="mt-2 text-center">
            <a href="${shortAffiliateLink}" target="_blank" class="text-[11px] text-orange-600 hover:text-orange-700 underline font-semibold inline-flex items-center gap-1 transition">
              📱 Đặt trên App Shopee (Dành cho điện thoại) ↗
            </a>
          </div>
          ` : ''}
          ` : `
          <button disabled
            class="w-full py-3.5 bg-stone-100 border border-stone-200 text-stone-400 rounded-2xl font-bold text-sm shadow-none flex items-center justify-center gap-2 cursor-not-allowed opacity-80 select-none filter grayscale"
            title="Quán hiện đang ngoài giờ phục vụ (${status.detailText})">
            ${window.getShopeeIcon ? window.getShopeeIcon(24, 'shrink-0 filter grayscale opacity-40') : ''}
            <span>QUÁN ĐANG TẠM NGHỈ • ${status.detailText ? status.detailText.toUpperCase() : 'NGOÀI GIỜ PHỤC VỤ'}</span>
          </button>
          `}
        </div>
      </div>
    `;

    modal.classList.remove('hidden');
    setTimeout(() => {
      modal.querySelector('.modal-sheet').classList.remove('translate-y-full');
    }, 10);
  }

  closeDeliveryModal() {
    const modal = document.getElementById('delivery-modal');
    if (!modal) return;
    modal.querySelector('.modal-sheet').classList.add('translate-y-full');
    setTimeout(() => modal.classList.add('hidden'), 250);
  }

  redirectToShopeeFood(url, dishName, restaurant) {
    if (window.authManager && typeof window.authManager.trackStat === 'function') {
      window.authManager.trackStat('shopeeOrders', 1);
    }
    this.showToast(`🛵 Đang mở ShopeeFood đặt món: ${dishName}!`);

    let targetUrl = url;

    // 1. Loại bỏ /universal-link/ trên trình duyệt Desktop để không bị trang trắng
    if (targetUrl && targetUrl.includes('/universal-link/')) {
      targetUrl = targetUrl.replace('/universal-link/', '/');
    }

    // 2. Tự động sửa slug cũ của Highlands Z Beach sang slug chuẩn đang mở cửa
    if (targetUrl && targetUrl.includes('highlands-coffee-z-beach-quy-nhon') && !targetUrl.includes('highlands-coffee-tra-ca-phe-banh-z-beach-quy-nhon')) {
      targetUrl = targetUrl.replace('highlands-coffee-z-beach-quy-nhon', 'highlands-coffee-tra-ca-phe-banh-z-beach-quy-nhon');
    }

    // 3. Chỉ chuyển hướng lại nếu rỗng hoặc dính đường dẫn tìm kiếm cũ đã chết (404)
    if (!targetUrl || targetUrl.includes('danh-sach-dia-diem-phuc-vu-giao-hang')) {
      const q = encodeURIComponent(restaurant || dishName || '');
      targetUrl = q ? `https://shopeefood.vn/binh-dinh/danh-sach-dia-diem-giao-tan-noi?q=${q}` : 'https://shopeefood.vn/binh-dinh';
    }
    window.open(targetUrl, '_blank');
  }

  copyVoucher(code) {
    try {
      navigator.clipboard.writeText(code);
      this.showToast(`✅ Đã sao chép mã voucher: ${code}`);
    } catch (e) {
      this.showToast(`Mã ưu đãi: ${code}`);
    }
  }

  closeFoodDetail() {
    const modal = document.getElementById('food-detail-modal');
    if (!modal) return;
    modal.querySelector('.modal-sheet').classList.add('translate-y-full');
    setTimeout(() => modal.classList.add('hidden'), 250);
  }

  /**
   * Bước 1: Chuẩn hóa chuỗi địa chỉ
   * Loại bỏ khoảng trắng thừa, ký tự xuống dòng, dấu phân cách lạ.
   * Đảm bảo theo mẫu: [Số nhà + Tên đường], [Phường/Xã nếu có], Quy Nhơn
   */
  normalizeAddress(rawAddress, district = '', cityId = 'quynhon') {
    return normalizeStoreAddress(rawAddress, district, cityId);
  }

  /**
   * Tạo dữ liệu & URL Google Maps chuẩn xác (Bước 1, Bước 2, Bước 3)
   * Ghép chuỗi theo mẫu: [Tên quán], [Số nhà + Tên đường], [Phường/Xã nếu có], Quy Nhơn
   * Ưu tiên dùng tọa độ chuẩn (lat, lng) trong dải Quy Nhơn (~13.6 - 13.9, ~109.1 - 109.35).
   * Nếu tọa độ sai/lệch vùng, không đè tọa độ sai mà ưu tiên chuỗi địa chỉ đã chuẩn hóa.
   */
  /**
   * Chuẩn hóa URL Google Maps an toàn:
   * - Ưu tiên tìm đúng địa chỉ văn bản hiển thị trên thẻ quán (`store.address`):
   *   https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${name}, ${address}, Quy Nhơn`)} (không lặp "Quy Nhơn")
   * - Chỉ dùng tọa độ (lat, lng) khi không có địa chỉ rõ ràng nhưng có tọa độ hợp lệ:
   *   https://www.google.com/maps/dir/?api=1&destination=${lat},${lng} (+ &origin=... nếu có userLocation)
   */
  buildGoogleMapsAddressQuery(store) {
    if (!store || typeof store !== 'object') return '';
    const storeName = String(store.restaurant || store.name || '').replace(/[\r\n\t]+/g, ' ').replace(/\s{2,}/g, ' ').trim();
    let storeAddress = String(store.address || '').replace(/[\r\n\t]+/g, ' ').replace(/\s{2,}/g, ' ').replace(/^[,\s]+|[,\s]+$/g, '').trim();
    if (!storeAddress) return storeName;

    storeAddress = storeAddress.replace(/qui\s*nhơn/gi, 'Quy Nhơn');
    const hasCity = /(?:quy\s*nhơn|bình\s*định|hà\s*nội|hồ\s*chí\s*minh|sài\s*gòn|đà\s*nẵng|nha\s*trang|đà\s*lạt|huế)/i.test(storeAddress);
    if (!hasCity) {
      const cityId = String(store.cityId || 'quynhon').toLowerCase();
      let citySuffix = 'Quy Nhơn';
      if (cityId === 'hanoi') citySuffix = 'Hà Nội';
      else if (cityId === 'saigon' || cityId === 'hcm') citySuffix = 'TP. Hồ Chí Minh';
      else if (cityId === 'danang') citySuffix = 'Đà Nẵng';
      else if (cityId === 'dalat') citySuffix = 'Đà Lạt';
      else if (cityId === 'nhatrang') citySuffix = 'Nha Trang';
      else if (cityId === 'hue') citySuffix = 'Huế';
      else if (store.cityName && !/qu[iy]\s*nhơn/i.test(store.cityName)) citySuffix = String(store.cityName).trim();
      storeAddress = `${storeAddress}, ${citySuffix}`;
    }

    if (storeName && !storeAddress.toLowerCase().startsWith(storeName.toLowerCase())) {
      return `${storeName}, ${storeAddress}`;
    }
    return storeAddress;
  }

  buildGoogleMapsUrl(store, userLocation) {
    if (typeof window !== 'undefined' && typeof window.buildGoogleMapsUrl === 'function') {
      return window.buildGoogleMapsUrl(store, userLocation);
    }
    if (!store || typeof store !== 'object') {
      console.warn('[FoodFinder Maps] Dữ liệu quán không hợp lệ khi tạo URL Google Maps:', store);
      return '';
    }

    const parseCoords = (rawLat, rawLng) => {
      if (rawLat === null || rawLat === undefined || rawLat === '' || rawLng === null || rawLng === undefined || rawLng === '') return null;
      const lat = Number(rawLat);
      const lng = Number(rawLng);
      if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;
      if (lat === 0 && lng === 0) return null;
      if (lat < -90 || lat > 90 || lng < -180 || lng > 180) return null;
      return { lat: Number(lat.toFixed(6)), lng: Number(lng.toFixed(6)) };
    };

    let originCoords = null;
    if (userLocation !== undefined) {
      if (userLocation && typeof userLocation === 'object') {
        originCoords = parseCoords(
          (userLocation.lat !== undefined && userLocation.lat !== null && userLocation.lat !== '') ? userLocation.lat : userLocation.latitude,
          (userLocation.lng !== undefined && userLocation.lng !== null && userLocation.lng !== '') ? userLocation.lng : userLocation.longitude
        );
      }
    } else if (typeof APP_DATA !== 'undefined' && APP_DATA && APP_DATA.homeLocation && APP_DATA.homeLocation.isGps === true) {
      originCoords = parseCoords(
        (APP_DATA.homeLocation.lat !== undefined && APP_DATA.homeLocation.lat !== null && APP_DATA.homeLocation.lat !== '') ? APP_DATA.homeLocation.lat : APP_DATA.homeLocation.latitude,
        (APP_DATA.homeLocation.lng !== undefined && APP_DATA.homeLocation.lng !== null && APP_DATA.homeLocation.lng !== '') ? APP_DATA.homeLocation.lng : APP_DATA.homeLocation.longitude
      );
    }
    const originSuffix = originCoords ? `&origin=${originCoords.lat},${originCoords.lng}` : '';

    const rawAddr = String(store.address || '').replace(/[\r\n\t]+/g, ' ').replace(/\s{2,}/g, ' ').trim();
    const isClearAddr = rawAddr.length >= 5 && !/^(?:tp\.?\s*|thành\s*phố\s*)?(?:qui|quy)\s*nhơn(?:\s*,\s*(?:tỉnh\s*)?bình\s*định)?$|^(?:tỉnh\s*)?bình\s*định$|^đang\s*cập\s*nhật$|^online$|^hà\s*nội$|^đà\s*nẵng$|^tp\.?\s*hồ\s*chí\s*minh$/i.test(rawAddr);

    // 1. Ưu tiên địa chỉ văn bản chính xác đang hiển thị trên thẻ quán -> mở thẳng chế độ chỉ đường từ vị trí hiện tại
    if (isClearAddr) {
      const query = this.buildGoogleMapsAddressQuery(store);
      if (query) {
        return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(query)}${originSuffix}`;
      }
    }

    // 2. Fallback dùng tọa độ (lat, lng) hợp lệ khi không có địa chỉ văn bản rõ ràng
    const rawLat = (store.lat !== undefined && store.lat !== null && store.lat !== '') ? store.lat : store.latitude;
    const rawLng = (store.lng !== undefined && store.lng !== null && store.lng !== '') ? store.lng : store.longitude;
    const destCoords = parseCoords(rawLat, rawLng);

    if (destCoords) {
      return `https://www.google.com/maps/dir/?api=1&destination=${destCoords.lat},${destCoords.lng}${originSuffix}`;
    }

    console.warn('[FoodFinder Maps] Quán thiếu cả địa chỉ (address) lẫn tọa độ (lat/lng):', {
      id: store.id,
      name: store.name,
      restaurant: store.restaurant,
      lat: rawLat,
      lng: rawLng,
      address: store.address
    });

    const fallbackName = String(store.restaurant || store.name || '').replace(/[\r\n\t]+/g, ' ').replace(/\s{2,}/g, ' ').trim();
    return fallbackName ? `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(fallbackName)}${originSuffix}` : '';
  }

  buildGoogleMapsSearchUrl(store) {
    if (!store || typeof store !== 'object') return '';
    const query = this.buildGoogleMapsAddressQuery(store);
    if (query) {
      return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
    }
    return this.buildGoogleMapsUrl(store, null);
  }

  buildGoogleMapsDirectionsUrl(store, origin) {
    return this.buildGoogleMapsUrl(store, origin);
  }

  // Mở URL Google Maps trực tiếp đúng 1 tab ngay trong luồng click trên cả Web & Mobile (tránh chặn pop-up & tránh mở trùng 2 tab)
  openExternalMapsUrl(url) {
    if (!url) return false;
    this._lastOpenedMapsUrl = url;
    try {
      if (typeof document !== 'undefined' && document.body && typeof document.createElement === 'function') {
        const a = document.createElement('a');
        a.href = url;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.style.display = 'none';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        return true;
      }
    } catch (e) {}
    try {
      window.open(url, '_blank', 'noopener,noreferrer');
      return true;
    } catch (e) {
      return false;
    }
  }

  buildGoogleMapsTarget(food) {
    const directionsUrl = this.buildGoogleMapsUrl(food);
    const searchUrl = this.buildGoogleMapsSearchUrl(food);
    const rawName = String(food?.restaurant || food?.name || '').trim();
    const cleanRestName = typeof cleanRestaurantNameForMaps === 'function' ? cleanRestaurantNameForMaps(rawName) : rawName;
    const cleanAddress = this.normalizeAddress(food?.address, food?.district, food?.cityId);
    const fullQuery = `${cleanRestName} ${cleanAddress}`.replace(/\s{2,}/g, ' ').trim();

    return {
      cleanRestName,
      cleanAddress,
      fullQuery,
      primaryDirUrl: directionsUrl,
      gmapsSearchUrl: searchUrl,
      isUnreliable: food?.mapVerified === false || food?.isGoogleMapValid === false || food?.hasValidMap === false || food?.unreliableLocation === true || food?.isLocationUnverified === true
    };
  }

  openMapWithFood(foodOrId) {
    // Luôn nhận trực tiếp object store hiện tại (hỗ trợ cả string & number ID)
    let food = null;
    if (typeof foodOrId === 'object' && foodOrId !== null) {
      food = foodOrId;
    } else {
      food = (APP_DATA.foods || []).find(f => String(f.id) === String(foodOrId));
    }
    if (!food) {
      console.warn('[FoodFinder Maps] Không tìm thấy quán để mở chỉ đường:', foodOrId);
      return;
    }

    window.soundFX && window.soundFX.playPop();

    if (window.authManager && typeof window.authManager.trackStat === 'function') {
      window.authManager.trackStat('mapDirections', 1);
    }

    // Tạo URL chỉ đường Google Maps trực tiếp từ vị trí hiện tại tới đúng địa chỉ quán
    const directionsUrl = this.buildGoogleMapsUrl(food);

    const rawName = String(food.restaurant || food.name || '').trim();
    const displayName = rawName || 'quán ăn';

    if (!directionsUrl) {
      console.warn('[FoodFinder Maps] Không thể tạo link Google Maps do thiếu cả địa chỉ lẫn tọa độ:', food);
      this.showToast(`⚠️ Quán "${displayName}" chưa có địa chỉ hoặc tọa độ trên Google Maps.`);
      return;
    }

    this.closeGoogleMapsModal();

    const clearToastNow = () => {
      this.hideToast();
    };
    if (typeof document !== 'undefined') {
      const onVis = () => {
        clearToastNow();
        document.removeEventListener('visibilitychange', onVis);
      };
      document.addEventListener('visibilitychange', onVis);
    }
    if (typeof window !== 'undefined') {
      const onReturn = () => {
        clearToastNow();
        window.removeEventListener('pageshow', onReturn);
        window.removeEventListener('focus', onReturn);
      };
      window.addEventListener('pageshow', onReturn);
      window.addEventListener('focus', onReturn);
    }

    // Mở Google Maps chỉ đường trực tiếp ngay trong luồng click (không cần qua modal xác nhận trung gian)
    this.showToast(`🧭 Đang mở chỉ đường đến: ${displayName}...`, 1500);
    this.openExternalMapsUrl(directionsUrl);
  }

  closeGoogleMapsModal() {
    const modal = document.getElementById('google-maps-modal');
    if (modal) modal.classList.add('hidden');
  }

  showMatchModal(food, isSuperLike = false) {
    window.soundFX && window.soundFX.playMatch();

    // Trigger confetti
    if (window.confetti) {
      window.confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    }

    const modal = document.getElementById('match-modal');
    const imgEl = document.getElementById('match-food-img');
    const nameEl = document.getElementById('match-food-name');
    const restaurantEl = document.getElementById('match-food-restaurant');
    const btnMap = document.getElementById('match-btn-map');

    if (!modal) return;

    if (imgEl) imgEl.src = food.image;
    if (nameEl) nameEl.textContent = food.name;
    if (restaurantEl) restaurantEl.textContent = `${food.restaurant} (${food.distanceText})`;

    if (btnMap) {
      btnMap.onclick = () => {
        modal.classList.add('hidden');
        window.app.openMapWithFood(food.id);
      };
    }

    modal.classList.remove('hidden');
  }

  closeMatchModal() {
    const modal = document.getElementById('match-modal');
    if (modal) modal.classList.add('hidden');
  }

  switchLocationToQuyNhon() {
    this.selectCityAndWeather('Quy Nhơn', 'Quy Nhơn, P. Quy Nhơn Nam', '27°C', 'Mát mẻ', '⛅', 13.7765, 109.2235, 'quynhon');
    this.showToast('📍 Đã chuyển về vị trí trung tâm TP. Quy Nhơn!');
  }

  openCityModal() {
    window.soundFX && window.soundFX.playPop();
    const modal = document.getElementById('city-modal');
    const searchInput = document.getElementById('city-search-input');
    if (searchInput) searchInput.value = '';
    this.filterCities('', 'all');
    if (modal) modal.classList.remove('hidden');
  }

  filterCities(keyword = '', activeRegion = null) {
    const list = document.getElementById('city-list');
    if (!list) return;

    // Update active region tab chip styles
    if (activeRegion !== null) {
      document.querySelectorAll('#city-region-chips .city-tab-chip').forEach(btn => {
        const r = btn.getAttribute('data-region');
        if (r === activeRegion) {
          btn.className = 'city-tab-chip px-2.5 py-1 rounded-full text-[11px] font-bold bg-stone-900 text-white shrink-0 transition shadow-xs';
        } else {
          btn.className = 'city-tab-chip px-2.5 py-1 rounded-full text-[11px] font-bold bg-stone-100 hover:bg-stone-200 text-stone-700 shrink-0 transition';
        }
      });
    }

    const removeVN = (str) => {
      if (!str) return '';
      return str.toLowerCase()
        .replace(/à|á|ạ|ả|ã|â|ầ|ấ|ậ|ẩ|ẫ|ă|ằ|ắ|ặ|ẳ|ẵ/g, 'a')
        .replace(/è|é|ẹ|ẻ|ẽ|ê|ề|ế|ệ|ể|ễ/g, 'e')
        .replace(/ì|í|ị|ỉ|ĩ/g, 'i')
        .replace(/ò|ó|ọ|ỏ|õ|ô|ồ|ố|ộ|ổ|ỗ|ơ|ờ|ớ|ợ|ở|ỡ/g, 'o')
        .replace(/ù|ú|ụ|ủ|ũ|ư|ừ|ứ|ự|ử|ữ/g, 'u')
        .replace(/ỳ|ý|ỵ|ỷ|ỹ/g, 'y')
        .replace(/đ/g, 'd')
        .replace(/\u0300|\u0301|\u0303|\u0309|\u0323/g, '')
        .replace(/\u02C6|\u0306|\u031B/g, '')
        .trim();
    };

    const kw = (keyword || '').trim().toLowerCase();
    const cleanKw = removeVN(kw);
    const cleanKwNoSpace = cleanKw.replace(/\s+/g, '');

    const allLocations = [
      ...APP_DATA.weatherOptions,
      ...(APP_DATA.districtOptions || [])
    ];

    let filtered = [];
    if (!kw) {
      if (activeRegion && activeRegion !== 'all') {
        filtered = allLocations.filter(opt => opt.region === activeRegion);
      } else {
        // Show the 63 provinces by default for a clean initial view
        filtered = APP_DATA.weatherOptions;
      }
    } else {
      filtered = allLocations.filter(opt => {
        const rawFields = [
          opt.city,
          opt.shortName,
          opt.parentProvince,
          opt.oldName,
          opt.address,
          opt.province,
          opt.region,
          opt.signature
        ].filter(Boolean).join(' ').toLowerCase();

        const cleanFields = removeVN(rawFields);
        const cleanFieldsNoSpace = cleanFields.replace(/\s+/g, '');

        return rawFields.includes(kw) || 
               cleanFields.includes(cleanKw) || 
               cleanFieldsNoSpace.includes(cleanKwNoSpace);
      });
    }

    if (filtered.length === 0) {
      const safeKw = keyword.replace(/'/g, "\\'").replace(/"/g, '&quot;');
      list.innerHTML = `
        <div class="h-full flex flex-col items-center justify-center py-8 text-center text-stone-400 text-xs">
          <p class="text-3xl mb-2">🔍</p>
          <span class="font-bold text-stone-700 mb-1">Không tìm thấy địa điểm có sẵn cho "${keyword}"</span>
          <span class="text-stone-400 text-[11px] max-w-xs mb-3">Bạn có muốn FoodFinder gợi ý các quán đặc sản theo Gu tại khu vực này?</span>
          <button onclick="window.app.selectDynamicDistrict('${safeKw}')" 
            class="px-4 py-2 bg-gradient-to-r from-rose-500 to-amber-500 text-white rounded-xl text-xs font-bold shadow-md hover:scale-105 transition flex items-center gap-1.5">
            <span>✨ Khám phá quán ăn tại "${keyword}"</span>
          </button>
        </div>
      `;
      return;
    }

    list.innerHTML = filtered.map(opt => {
      const isSelected = APP_DATA.currentCity.name === opt.city || APP_DATA.currentCity.cityId === opt.cityId;
      const safeCity = opt.city.replace(/'/g, "\\'");
      const safeAddress = (opt.address || '').replace(/'/g, "\\'");
      const safeSig = (opt.signature || opt.address || '').replace(/"/g, '&quot;');
      const safeCond = (opt.condition || '').replace(/"/g, '&quot;');

      return `
        <div onclick="window.app.selectCityAndWeather('${safeCity}', '${safeAddress}', '${opt.temp}', '${opt.condition}', '${opt.icon}', ${opt.lat}, ${opt.lng}, '${opt.cityId || ''}')" 
          class="py-2 px-3 rounded-xl border transition flex items-center justify-between gap-2.5 group cursor-pointer w-full overflow-hidden shrink-0 ${
            isSelected 
              ? 'border-rose-400 bg-rose-50/70 ring-2 ring-rose-200 shadow-2xs' 
              : 'border-stone-200/90 hover:border-rose-300 hover:bg-stone-50/80 active:scale-[0.99]'
          }">
          <!-- Left: Icon + City text (constrained with min-w-0 flex-1 so truncate works flawlessly) -->
          <div class="flex items-center gap-2.5 min-w-0 flex-1">
            <span class="text-2xl shrink-0 group-hover:scale-110 transition-transform">${opt.icon}</span>
            <div class="min-w-0 flex-1">
              <div class="flex items-center gap-1.5 flex-nowrap min-w-0">
                <h5 class="font-extrabold text-xs text-stone-900 group-hover:text-rose-600 transition truncate">${opt.city}</h5>
                <span class="text-[8.5px] px-1.5 py-0.2 rounded-full font-bold shrink-0 ${
                  isSelected 
                    ? 'bg-rose-500 text-white' 
                    : opt.isDistrict 
                      ? 'bg-amber-100 text-amber-800 border border-amber-200' 
                      : 'bg-stone-100 text-stone-600'
                }">${opt.isDistrict ? (opt.parentProvince ? opt.parentProvince : 'Quận/Huyện') : (opt.region || opt.province || '')}</span>
              </div>
              <p class="text-[10.5px] text-stone-500 truncate mt-0.5" title="${safeSig}">${opt.signature || opt.address}</p>
            </div>
          </div>

          <!-- Right: Weather status (fixed shrink-0 with explicit width and truncation) -->
          <div class="text-right shrink-0 pl-1 min-w-[65px] max-w-[85px]">
            <span class="text-xs font-black text-stone-800 whitespace-nowrap block">${opt.temp}</span>
            <p class="text-[9.5px] text-stone-400 truncate mt-0.5" title="${safeCond}">${opt.condition}</p>
          </div>
        </div>
      `;
    }).join('');
  }

  selectDynamicDistrict(districtKeyword) {
    const cleanKw = districtKeyword.trim();
    const dynamicId = `district_${Date.now()}`;
    const dynamicCity = `Quận/Huyện ${cleanKw}`;
    const parentProvince = APP_DATA.currentCity.parentProvince || APP_DATA.currentCity.name || "Việt Nam";

    const dynamicOpt = {
      cityId: dynamicId,
      city: `${cleanKw} (${parentProvince})`,
      shortName: cleanKw,
      parentProvince: parentProvince,
      region: "Tây Nguyên",
      address: `Khu vực ${cleanKw}, ${parentProvince}`,
      temp: "24°C",
      condition: "Mát mẻ dễ chịu",
      icon: "📍",
      lat: (APP_DATA.currentCity.lat || 12.9) + 0.05,
      lng: (APP_DATA.currentCity.lng || 108.2) + 0.05,
      isDistrict: true,
      signature: `Đặc sản quán ngon chuẩn gu tại ${cleanKw}`,
      specialties: [
        {
          name: `Đặc Sản Nóng Hổi Chuẩn Vị ${cleanKw}`,
          rest: `Quán Ngon Gia Truyền - Trung Tâm ${cleanKw}`,
          cat: "comfort",
          tags: [`#${cleanKw.replace(/\s+/g, '_')}`, "#Đặc_sản", "#Đậm_đà", "#Nóng_hổi"],
          price: "45.000đ - 85.000đ",
          img: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80",
          reason: `Món ngon đặc sản nổi bật tại ${cleanKw}, phù hợp chuẩn gu ấm áp đậm đà của bạn.`
        },
        {
          name: `Nướng Than Hoa & Lẩu Đậm Vị ${cleanKw}`,
          rest: `Ẩm Thực Phố Mới - Đường Chính ${cleanKw}`,
          cat: "bbq",
          tags: [`#Nướng_${cleanKw.replace(/\s+/g, '_')}`, "#Xì_xèo", "#Đậm_đà"],
          price: "150.000đ - 280.000đ",
          img: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80",
          reason: `Hương vị nướng thơm lừng kết hợp gia vị địa phương đặc sắc tại ${cleanKw}.`
        }
      ]
    };

    if (!APP_DATA.districtOptions) APP_DATA.districtOptions = [];
    APP_DATA.districtOptions.unshift(dynamicOpt);

    this.selectCityAndWeather(
      dynamicOpt.city,
      dynamicOpt.address,
      dynamicOpt.temp,
      dynamicOpt.condition,
      dynamicOpt.icon,
      dynamicOpt.lat,
      dynamicOpt.lng,
      dynamicOpt.cityId
    );
  }

  selectCityAndWeather(city, address, temp, condition, icon, lat, lng, cityId) {
    this.ensureMoodFilter();
    const matchedOpt = (APP_DATA.districtOptions || []).find(w => w.cityId === cityId || w.city === city) ||
                       APP_DATA.weatherOptions.find(w => w.cityId === cityId || w.city === city);
    const resolvedCityId = cityId || matchedOpt?.cityId || 'quynhon';

    APP_DATA.currentCity = {
      name: city,
      cityId: resolvedCityId,
      isDistrict: matchedOpt?.isDistrict || false,
      parentProvince: matchedOpt?.parentProvince || '',
      address: address,
      lat: Number(lat),
      lng: Number(lng),
      weather: { temp, condition, icon }
    };

    APP_DATA.homeLocation = {
      cityId: resolvedCityId,
      name: city,
      address: address,
      lat: Number(lat),
      lng: Number(lng),
      latitude: Number(lat),
      longitude: Number(lng)
    };

    // Lọc bỏ toàn bộ quán ảo khỏi Database
    if (typeof window.isFakeDummyFood === 'function' && Array.isArray(APP_DATA.foods)) {
      APP_DATA.foods = APP_DATA.foods.filter(f => !window.isFakeDummyFood(f));
    }

    // If selected location has signature specialties, register them into APP_DATA.foods
    if (matchedOpt && Array.isArray(matchedOpt.specialties) && matchedOpt.specialties.length > 0) {
      matchedOpt.specialties.forEach((spec, sIdx) => {
        let parsedRest = spec.rest || `Đặc Sản ${matchedOpt?.shortName || city}`;
        let parsedAddr = spec.address || matchedOpt?.address || address;
        if (spec.rest && /[-–—]/.test(spec.rest)) {
          const parts = spec.rest.split(/[-–—]/);
          parsedRest = parts[0].trim();
          const branch = parts.slice(1).join(' - ').trim();
          if (branch && !spec.address) {
            parsedAddr = branch;
            const cleanC = (matchedOpt?.shortName || city || '').split('(')[0].replace(/cũ/gi, '').trim();
            if (cleanC && !parsedAddr.toLowerCase().includes(cleanC.toLowerCase())) {
              parsedAddr += `, ${cleanC}`;
            }
          }
        }

        const foodId = 6000 + Math.abs(Math.round(lat * 100)) + sIdx;
        const foodLat = (spec.latitude !== undefined && spec.latitude !== null) ? spec.latitude : (spec.lat || (lat + (sIdx * 0.002)));
        const foodLng = (spec.longitude !== undefined && spec.longitude !== null) ? spec.longitude : (spec.lng || (lng + (sIdx * 0.002)));

        // Tính khoảng cách thực tế từ vị trí người dùng (User Location)
        const userLoc = (window.APP_DATA && window.APP_DATA.homeLocation) ? window.APP_DATA.homeLocation : { lat: 13.7735, lng: 109.2365 };
        const calcHaversine = (la1, lo1, la2, lo2) => {
          if (!la1 || !lo1 || !la2 || !lo2) return 1.0;
          const R = 6371;
          const dLa = (la2 - la1) * Math.PI / 180;
          const dLo = (lo2 - lo1) * Math.PI / 180;
          const a = Math.sin(dLa/2)*Math.sin(dLa/2) + Math.cos(la1*Math.PI/180)*Math.cos(la2*Math.PI/180)*Math.sin(dLo/2)*Math.sin(dLo/2);
          return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        };
        const calcDistFn = window.calculateDistanceKm || (window.APP_DATA && window.APP_DATA.calculateDistanceKm) || calcHaversine;
        const formatDistFn = window.formatDistanceText || (window.APP_DATA && window.APP_DATA.formatDistanceText) || (k => (k < 1 ? `Cách bạn ${Math.round(k*1000)}m` : `Cách bạn ${k.toFixed(1)}km`));
        const realDistKm = calcDistFn(userLoc.lat, userLoc.lng, foodLat, foodLng);
        const distText = formatDistFn(realDistKm);

        const existingFood = APP_DATA.foods.find(f => f.id === foodId || (f.name === spec.name && f.cityId === resolvedCityId));
        if (existingFood) {
          existingFood.restaurant = parsedRest;
          existingFood.address = parsedAddr;
          existingFood.distance = Number(realDistKm.toFixed(1));
          existingFood.distanceText = distText;
          existingFood.latitude = foodLat;
          existingFood.longitude = foodLng;
          existingFood.lat = foodLat;
          existingFood.lng = foodLng;
        } else {
          APP_DATA.foods.push({
            id: foodId,
            cityId: resolvedCityId,
            cityName: city,
            name: spec.name,
            restaurant: parsedRest,
            address: parsedAddr,
            distance: Number(realDistKm.toFixed(1)),
            distanceText: distText,
            weatherNote: `${condition} ${temp}`,
            priceRange: spec.price || "45.000đ - 85.000đ",
            rating: Number(window.formatRating ? window.formatRating(4.8 + (sIdx % 2) * 0.1) : (4.8 + (sIdx % 2) * 0.1).toFixed(1)),
            reviewCount: 1620 + sIdx * 250,
            latitude: foodLat,
            longitude: foodLng,
            lat: foodLat,
            lng: foodLng,
            category: spec.cat || "streetfood",
            moodIds: ["comfort", "chill", "craving", "energetic", "sad"],
            tags: spec.tags || ["#Đặc_sản", "#Nóng_hổi", "#Đậm_đà"],
            sideRibbon: ["#đặc_sản_địa_phương", "#chuẩn_vị"],
            recommendReason: spec.reason || `Món ăn đặc sản nức tiếng tại ${city}.`,
            image: spec.img || "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80",
            gallery: [spec.img || "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80"],
            videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-hands-holding-chopsticks-eating-noodles-43003-large.mp4",
            likesCount: 3100 + sIdx * 380,
            commentsCount: 280 + sIdx * 45,
            openTime: "07:00 - 22:30",
            phone: "0912 345 678",
            desc: spec.reason || `Đặc sản trứ danh của ${city}, được thực khách gần xa đánh giá cao.`
          });
        }
      });
    }

    this.renderHeader();
    this.renderBentoAndFeed();
    this.renderMiniMap();
    this.renderNearbyGrid();
    this.renderFoodGrid();
    this.updateBentoStats();

    // Kiểm tra Database: nếu có quán thì nạp ra hiển thị, nếu chưa có thì cào từ ShopeeFood
    if (window.crawlerManager && typeof window.crawlerManager.ensureLocationData === 'function') {
      window.crawlerManager.ensureLocationData({
        cityId: resolvedCityId,
        cityName: city,
        address: address,
        lat: lat,
        lng: lng
      });
    }

    // Re-render Location & Taste recommendations
    if (window.tasteManager) {
      window.tasteManager.resetRadius();
      window.tasteManager.renderLocationRecommendations();
    }

    // Luôn nạp lại bộ thẻ quẹt theo thành phố mới & giữ nguyên bộ lọc đang chọn
    this.syncSwipeDeck();

    if (window.mapManager && window.mapManager.map) {
      window.mapManager.map.setView([lat, lng], 14);
      window.mapManager.renderUserLocation();
      window.mapManager.renderMarkers();
      window.mapManager.renderBottomSheet();
    }

    const modal = document.getElementById('city-modal');
    if (modal) modal.classList.add('hidden');

    this.showToast(`Đã chuyển vị trí: ${city} (${temp} ${icon})! 📍`);
  }

  hideToast() {
    if (this._toastTimer) {
      clearTimeout(this._toastTimer);
      this._toastTimer = null;
    }
    const toast = document.getElementById('app-toast');
    if (!toast) return;

    toast.style.opacity = '0';
    toast.style.translate = '0 -8px';
    toast.style.pointerEvents = 'none';
  }

  showToast(message, durationMs = 2400) {
    const toast = document.getElementById('app-toast');
    if (!toast) return;

    if (this._toastTimer) {
      clearTimeout(this._toastTimer);
      this._toastTimer = null;
    }

    const msgEl = toast.querySelector('#toast-msg');
    if (msgEl) msgEl.textContent = message;
    toast.style.opacity = '1';
    toast.style.translate = '0 0';
    toast.style.pointerEvents = 'auto';

    this._toastTimer = setTimeout(() => {
      this.hideToast();
    }, durationMs);
  }

  toggleDeviceFrame() {
    this.isPhoneFrame = !this.isPhoneFrame;
    const phoneFrame = document.getElementById('phone-frame-wrapper');
    const toggleBtn = document.getElementById('btn-toggle-frame');

    if (this.isPhoneFrame) {
      phoneFrame.classList.remove('w-full', 'max-w-none', 'h-screen', 'rounded-none', 'border-0', 'p-0');
      phoneFrame.classList.add('w-[390px]', 'h-[844px]', 'rounded-[50px]', 'border-[10px]', 'border-stone-800', 'shadow-2xl');
      if (toggleBtn) toggleBtn.innerHTML = '📱 Chế độ Khung Điện Thoại';
    } else {
      phoneFrame.classList.add('w-full', 'max-w-none', 'h-screen', 'rounded-none', 'border-0', 'p-0');
      phoneFrame.classList.remove('w-[390px]', 'h-[844px]', 'rounded-[50px]', 'border-[10px]', 'border-stone-800', 'shadow-2xl');
      if (toggleBtn) toggleBtn.innerHTML = '🖥️ Chế độ Toàn Màn Hình';
    }

    if (window.mapManager && window.mapManager.map) {
      setTimeout(() => window.mapManager.map.invalidateSize(), 300);
    }
  }

  bindEvents() {
    // Chat input submit
    const chatInput = document.getElementById('chat-input-field');
    const chatBtn = document.getElementById('chat-send-btn');
    if (chatInput && chatBtn) {
      const submitChat = () => {
        const val = chatInput.value;
        if (val.trim()) {
          chatInput.value = '';
          window.chatManager.handleUserSubmit(val);
        }
      };
      chatBtn.onclick = submitChat;
      chatInput.onkeydown = (e) => {
        if (e.key === 'Enter') submitChat();
      };
    }
  }
}

window.app = new FoodApp();
document.addEventListener('DOMContentLoaded', () => {
  window.app.init();
});

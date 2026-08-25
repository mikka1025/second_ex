// Hwaseong City tourism data (attractions & recommended courses)
// All text fields are bilingual: { en, ko }

const ATTRACTIONS = [
  {
    id: "hwaseong-haenggung",
    category: "history",
    name: { en: "Hwaseong Haenggung Palace", ko: "화성행궁" },
    tagline: {
      en: "A royal temporary palace inside a UNESCO fortress town",
      ko: "화성 성곽 안에 자리한 왕의 임시 처소",
    },
    description: {
      en: "Hwaseong Haenggung was the largest temporary palace of the Joseon Dynasty, built by King Jeongjo. Wander through restored halls, watch a royal changing-of-the-guard ceremony, and see traditional performances held in the main courtyard on weekends.",
      ko: "화성행궁은 조선 정조대왕이 건립한 조선시대 최대 규모의 행궁입니다. 복원된 전각을 둘러보고 주말에는 마당에서 열리는 왕실 수문장 교대식과 전통 공연을 관람할 수 있습니다.",
    },
    address: { en: "825 Jeongjo-ro, Paldal-gu, Suwon", ko: "경기도 수원시 팔달구 정조로 825" },
    hours: { en: "09:00 - 18:00 (closed Mondays)", ko: "09:00 - 18:00 (매주 월요일 휴무)" },
    lat: 37.2803,
    lng: 127.0187,
    icon: "🏯",
    image: "https://upload.wikimedia.org/wikipedia/commons/7/7b/Hwaseong_Haenggung_Palace.jpg",
    imageCredit: "Wikimedia Commons",
  },
  {
    id: "yungneung-geolleung",
    category: "history",
    name: { en: "Yungneung & Geolleung Royal Tombs", ko: "융건릉" },
    tagline: {
      en: "UNESCO World Heritage royal tombs set in a pine forest",
      ko: "소나무 숲 속 유네스코 세계유산 왕릉",
    },
    description: {
      en: "Part of the UNESCO-listed Royal Tombs of the Joseon Dynasty, Yungneung and Geolleung are the resting places of King Jeongjo's father and grandfather. The peaceful pine-forest walking paths make it one of the most relaxing spots in Hwaseong.",
      ko: "유네스코 세계유산 조선왕릉에 포함된 융릉과 건릉은 정조대왕의 아버지와 정조 본인의 능입니다. 울창한 소나무 숲길이 조성되어 있어 산책하기 좋은 명소입니다.",
    },
    address: { en: "779 Hyowon-ro, Hwaseong", ko: "경기도 화성시 효행로 900번길 91" },
    hours: { en: "09:00 - 17:30 (closed Mondays)", ko: "09:00 - 17:30 (매주 월요일 휴무)" },
    lat: 37.2039,
    lng: 126.9868,
    icon: "🌲",
    image: "https://upload.wikimedia.org/wikipedia/commons/5/5c/%EC%9C%B5%EA%B1%B4%EB%A6%89_%EC%84%9D%EC%96%91.jpg",
    imageCredit: "Wikimedia Commons",
  },
  {
    id: "yongjusa",
    category: "culture",
    name: { en: "Yongjusa Temple", ko: "용주사" },
    tagline: {
      en: "A serene Buddhist temple dedicated to filial piety",
      ko: "효심으로 세워진 고요한 사찰",
    },
    description: {
      en: "Built by King Jeongjo to honor his father, Yongjusa Temple blends Buddhist tradition with royal history. Visitors can join a temple stay program or simply enjoy the calm courtyards and centuries-old bell.",
      ko: "정조대왕이 아버지 사도세자를 기리기 위해 세운 용주사는 왕실의 역사와 불교 전통이 어우러진 사찰입니다. 템플스테이 체험이나 고요한 경내 산책을 즐길 수 있습니다.",
    },
    address: { en: "631 Yongju-ro, Hwaseong", ko: "경기도 화성시 용주로 136" },
    hours: { en: "08:00 - 18:00 daily", ko: "08:00 - 18:00 연중무휴" },
    lat: 37.2059,
    lng: 127.0004,
    icon: "🛕",
    image: "https://upload.wikimedia.org/wikipedia/commons/b/b1/Yongjuagate.JPG",
    imageCredit: "Wikimedia Commons",
  },
  {
    id: "jebudo",
    category: "nature",
    name: { en: "Jebudo Island", ko: "제부도" },
    tagline: {
      en: "The 'sea-parting' island road, open twice a day",
      ko: "하루 두 번 열리는 신비의 바닷길",
    },
    description: {
      en: "Twice a day at low tide, a 2.3km sea road emerges connecting the mainland to Jebudo Island — a real-life version of the 'Moses miracle'. Check tide tables before you go, then enjoy mudflat walking, cafes, and fresh seafood on the island.",
      ko: "하루 두 번 썰물 때 2.3km의 바닷길이 열려 육지와 섬을 연결하는 '모세의 기적' 현장입니다. 방문 전 물때표를 꼭 확인하고, 섬에서는 갯벌 체험과 카페, 신선한 해산물을 즐겨보세요.",
    },
    address: { en: "Jebudo-gil, Seosin-myeon, Hwaseong", ko: "경기도 화성시 서신면 제부로" },
    hours: { en: "Open access; road passable only at low tide — check tide schedule", ko: "상시 개방, 바닷길은 물때에 따라 통행 가능 (사전 확인 필수)" },
    lat: 37.1997,
    lng: 126.6367,
    icon: "🏝️",
    image: "https://upload.wikimedia.org/wikipedia/commons/e/e0/BadatGil.jpg",
    imageCredit: "Wikimedia Commons",
  },
  {
    id: "gungpyeong-port",
    category: "coast",
    name: { en: "Gungpyeong Port", ko: "궁평항" },
    tagline: {
      en: "Famous sunset views and a long wooden pier",
      ko: "낙조 명소로 유명한 궁평항 방파제",
    },
    description: {
      en: "Gungpyeong Port is one of the West Sea's best-known sunset spots. Stroll the long breakwater pier, sample fresh raw fish and grilled shellfish from the seafood market, and watch the sky turn orange over the tidal flats.",
      ko: "궁평항은 서해안 대표 낙조 명소입니다. 긴 방파제를 따라 산책하고 수산시장에서 신선한 회와 조개구이를 맛보며 붉게 물드는 갯벌 노을을 감상할 수 있습니다.",
    },
    address: { en: "1049-24 Gungpyeonghang-ro, Hwaseong", ko: "경기도 화성시 서신면 궁평항로 1049-24" },
    hours: { en: "Open 24 hours (seafood market ~09:00-19:00)", ko: "24시간 개방 (수산시장 09:00~19:00 경)" },
    lat: 37.0333,
    lng: 126.6289,
    icon: "🌅",
    image: "https://upload.wikimedia.org/wikipedia/commons/6/62/Gungpyeong_Port.jpg",
    imageCredit: "Wikimedia Commons",
  },
  {
    id: "jeongok-port",
    category: "coast",
    name: { en: "Jeongok Port & Marina", ko: "전곡항" },
    tagline: {
      en: "Hwaseong's yachting hub and seafood harbor",
      ko: "요트와 해산물이 함께하는 항구",
    },
    description: {
      en: "Home to Hwaseong's international boat show, Jeongok Port mixes a working fishing harbor with a modern marina. Try a yacht cruise, walk the waterfront promenade, or pick up the day's catch at the nearby market.",
      ko: "국제 보트쇼가 열리는 전곡항은 어업항과 현대적인 마리나가 공존하는 곳입니다. 요트 투어를 즐기거나 방파제를 산책하고, 인근 시장에서 싱싱한 해산물을 구매할 수 있습니다.",
    },
    address: { en: "1249 Jeonyong-ro, Hwaseong", ko: "경기도 화성시 서신면 전곡항로 1249" },
    hours: { en: "Open 24 hours", ko: "24시간 개방" },
    lat: 37.0602,
    lng: 126.6425,
    icon: "⚓",
  },
];

const COURSES = [
  {
    id: "history-culture-day",
    title: { en: "History & Culture Day Trip", ko: "역사·문화 당일치기 코스" },
    duration: { en: "Full day", ko: "1일" },
    description: {
      en: "Trace the legacy of King Jeongjo through a palace, a UNESCO tomb, and a temple built out of filial devotion.",
      ko: "정조대왕의 발자취를 따라 행궁, 유네스코 왕릉, 효심 깊은 사찰을 둘러보는 코스입니다.",
    },
    stops: ["hwaseong-haenggung", "yungneung-geolleung", "yongjusa"],
  },
  {
    id: "coastal-day",
    title: { en: "West Sea Coastal Day Trip", ko: "서해안 해안 당일치기 코스" },
    duration: { en: "Full day", ko: "1일" },
    description: {
      en: "Chase the tides at Jebudo, watch the sunset at Gungpyeong Port, and end with fresh seafood at Jeongok Port.",
      ko: "제부도 바닷길을 걷고 궁평항에서 낙조를 감상한 뒤 전곡항에서 신선한 해산물로 마무리하는 코스입니다.",
    },
    stops: ["jebudo", "gungpyeong-port", "jeongok-port"],
  },
  {
    id: "family-2day",
    title: { en: "Family 2-Day Getaway", ko: "가족 1박 2일 코스" },
    duration: { en: "2 days / 1 night", ko: "1박 2일" },
    description: {
      en: "Day 1 explores Hwaseong's royal history; Day 2 heads to the coast for tidal flats, sunsets, and seafood.",
      ko: "첫째 날은 화성의 왕실 역사를 탐방하고, 둘째 날은 해안으로 이동해 갯벌과 낙조, 해산물을 즐기는 코스입니다.",
    },
    stops: ["hwaseong-haenggung", "yungneung-geolleung", "jebudo", "gungpyeong-port"],
  },
];

const CATEGORIES = [
  { id: "all", label: { en: "All", ko: "전체" } },
  { id: "history", label: { en: "History", ko: "역사" } },
  { id: "culture", label: { en: "Culture", ko: "문화" } },
  { id: "nature", label: { en: "Nature", ko: "자연" } },
  { id: "coast", label: { en: "Coast", ko: "해안" } },
];

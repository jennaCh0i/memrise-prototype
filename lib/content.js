// Content for every lesson, scene and flash-card deck in the prototype.
// Lessons count down to the trip (day 17 → day 1, then day 0 = the big recap). Today is day 13.
import { LESSONS, TODAY } from "@/lib/lessons";

export const slugOf = (title) => title.replace("\n", " ").replace(/'/g, "").replace(/\s+/g, "-").toLowerCase();

// photo + the average colour at its top (for the iOS status-bar tint); lessons without a photo use a gradient
const PHOTO = {
  "subway-ride": ["/images/hero-subway.jpg", "#637a68"],
  "convenience-store": ["/images/hero-convenience.jpg", "#ccbda2"],
  "street-food": ["/images/hero-streetfood.jpg", "#918987"],
  "airport-check-in": ["/images/hero-airport.jpg", "#403623"],
  "coffee-order": ["/images/barista.jpg", "#dbd0cb"],
  "t-money-top-up": ["/images/hero-tmoney.jpg", "#919592"],
  pharmacy: ["/images/hero-pharmacy.jpg", "#7a7f79"],
  "dinner-party": ["/images/hero-dinner-party.jpg", "#5e4642"],
  "hair-salon": ["/images/hero-hair-salon.jpg", "#b19e8b"],
  "phone-plan": ["/images/hero-phone-plan.jpg", "#7e5c40"],
  "money-exchange": ["/images/hero-money-exchange.jpg", "#c6b8ac"],
  "doctors-visit": ["/images/hero-doctors-visit.jpg", "#425052"],
  "takeout": ["/images/hero-takeout.jpg", "#8b7b6a"],
  "taxi-ride": ["/images/hero-taxi-ride.jpg", "#4c343a"],
  "museum-tickets": ["/images/hero-museum-tickets.jpg", "#b6b1a7"],
  "hotel-check-in": ["/images/hero-hotel-check-in.jpg", "#5d5650"],
  "asking-for-directions": ["/images/hero-asking-for-directions.jpg", "#f7f7f9"],
};
const GRADS = [["#b1c2fa", "#5b63a8"], ["#e1b3e3", "#8a4a8c"], ["#ffcf00", "#d08a00"], ["#ef6b4d", "#a8321c"]];

// [scene title, who says it to you, their line, your line ko, romanization, english]
const SCENES = {
  "subway-ride": [
    ["Find your line", "station staff", "어디 가세요?", "2호선 어디서 타요?", "i-ho-seon eo-di-seo ta-yo?", "Where do I take line 2?"],
    ["What's this stop?", "a passenger", "네?", "이번 역은 어디예요?", "i-beon yeo-geun eo-di-ye-yo?", "What's this stop?"],
    ["Transfer", "station staff", "어디까지 가세요?", "어디서 갈아타요?", "eo-di-seo ga-ra-ta-yo?", "Where do I transfer?"],
  ],
  "convenience-store": [
    ["Find the price", "the clerk", "어서 오세요.", "이거 얼마예요?", "i-geo eol-ma-ye-yo?", "How much is this?"],
    ["Skip the bag", "the clerk", "봉투 필요하세요?", "봉투는 괜찮아요.", "bong-tu-neun gwaen-chan-a-yo", "No bag, thanks."],
    ["Pay by card", "the clerk", "결제 어떻게 하세요?", "카드 돼요?", "ka-deu dwae-yo?", "Can I pay by card?"],
  ],
  "street-food": [
    ["Point and order", "the vendor", "뭐 드릴까요?", "이거 하나 주세요.", "i-geo ha-na ju-se-yo", "One of these, please."],
    ["Not too spicy", "the vendor", "매운 거 괜찮아요?", "안 맵게 해 주세요.", "an maep-ge hae ju-se-yo", "Not spicy, please."],
    ["Eat here", "the vendor", "여기서 드세요?", "여기서 먹을게요.", "yeo-gi-seo meo-geul-ge-yo", "I'll eat here."],
  ],
  "airport-check-in": [
    ["Hand over your passport", "the agent", "여권 주시겠어요?", "여권 여기 있어요.", "yeo-gwon yeo-gi i-sseo-yo", "Here's my passport."],
    ["Pick a seat", "the agent", "좌석은 어디로 드릴까요?", "창가 자리로 주세요.", "chang-ga ja-ri-ro ju-se-yo", "A window seat, please."],
    ["Check a bag", "the agent", "부치실 짐 있으세요?", "짐 하나 부칠게요.", "jim ha-na bu-chil-ge-yo", "I'll check one bag."],
  ],
  "coffee-order": [
    ["Meet the barista", "the barista", "어서 오세요!", "안녕하세요, 주문할게요.", "an-nyeong-ha-se-yo, ju-mun-hal-ge-yo", "Hi, I'd like to order."],
    ["Order a drink", "the barista", "", "", "", ""], // custom: /lesson/coffee-order/scene-2
    ["“For here or to go?”", "the barista", "드시고 가세요?", "포장해 주세요.", "po-jang-hae ju-se-yo", "To go, please."],
    ["Pay and say thanks", "the barista", "결제 도와드릴게요.", "카드로 할게요.", "ka-deu-ro hal-ge-yo", "I'll pay by card."],
    ["Fix a wrong order", "the barista", "주문하신 음료 나왔습니다.", "이거 제가 시킨 게 아니에요.", "i-geo je-ga si-kin ge a-ni-e-yo", "This isn't what I ordered."],
  ],
  "t-money-top-up": [
    ["Buy a card", "the clerk", "뭐 찾으세요?", "티머니 카드 주세요.", "ti-meo-ni ka-deu ju-se-yo", "A T-money card, please."],
    ["Top it up", "the clerk", "얼마 충전해 드릴까요?", "만 원 충전해 주세요.", "man won chung-jeon-hae ju-se-yo", "Top up 10,000 won, please."],
    ["Check the balance", "the clerk", "또 필요한 거 있으세요?", "잔액 확인해 주세요.", "ja-naek hwa-gin-hae ju-se-yo", "Please check my balance."],
  ],
  pharmacy: [
    ["Ask for medicine", "the pharmacist", "어디가 불편하세요?", "두통약 있어요?", "du-tong-yak i-sseo-yo?", "Do you have headache medicine?"],
    ["How often?", "the pharmacist", "이거 드시면 돼요.", "하루에 몇 번 먹어요?", "ha-ru-e myeot beon meo-geo-yo?", "How many times a day?"],
    ["Cold medicine", "the pharmacist", "또 필요한 거 있으세요?", "감기약도 주세요.", "gam-gi-yak-do ju-se-yo", "Cold medicine too, please."],
  ],
  "dinner-party": [
    ["Before you eat", "your host", "많이 드세요!", "잘 먹겠습니다!", "jal meok-get-seum-ni-da", "Thanks for the meal!"],
    ["Compliment the food", "your host", "입에 맞아요?", "정말 맛있어요.", "jeong-mal ma-si-sseo-yo", "It's really delicious."],
    ["Say no to seconds", "your host", "더 드세요!", "배불러요, 감사합니다.", "bae-bul-leo-yo, gam-sa-ham-ni-da", "I'm full, thank you."],
  ],
  "hair-salon": [
    ["Check in", "the stylist", "예약하셨어요?", "세 시에 예약했어요.", "se si-e ye-ya-kae-sseo-yo", "I booked for three o'clock."],
    ["Just a trim", "the stylist", "어떻게 해 드릴까요?", "조금만 다듬어 주세요.", "jo-geum-man da-deu-meo ju-se-yo", "Just a trim, please."],
    ["Keep the bangs", "the stylist", "앞머리도 자를까요?", "앞머리는 그대로 해 주세요.", "ap-meo-ri-neun geu-dae-ro hae ju-se-yo", "Leave the bangs as they are."],
  ],
  "phone-plan": [
    ["Ask for a SIM", "the shop clerk", "뭐 도와드릴까요?", "유심 카드 있어요?", "yu-sim ka-deu i-sseo-yo?", "Do you sell SIM cards?"],
    ["Pick a plan", "the shop clerk", "요금제는 어떤 걸로 하세요?", "데이터 무제한으로 주세요.", "de-i-teo mu-je-ha-neu-ro ju-se-yo", "Unlimited data, please."],
    ["How long", "the shop clerk", "얼마나 쓰실 거예요?", "한 달만 쓸 거예요.", "han dal-man sseul geo-ye-yo", "Just for one month."],
  ],
  "money-exchange": [
    ["Exchange cash", "the teller", "어떻게 오셨어요?", "환전하고 싶어요.", "hwan-jeon-ha-go si-peo-yo", "I'd like to exchange money."],
    ["Ask the rate", "the teller", "달러 바꾸시게요?", "오늘 환율이 어떻게 돼요?", "o-neul hwa-nyu-ri eo-tteo-ke dwae-yo?", "What's today's rate?"],
    ["Pick the bills", "the teller", "어떻게 드릴까요?", "만 원짜리로 주세요.", "man won-jja-ri-ro ju-se-yo", "In 10,000-won bills, please."],
  ],
  "doctors-visit": [
    ["At reception", "the receptionist", "어떻게 오셨어요?", "진료 받고 싶어요.", "jil-lyo bat-go si-peo-yo", "I'd like to see a doctor."],
    ["Show where it hurts", "the doctor", "어디가 아파요?", "여기가 아파요.", "yeo-gi-ga a-pa-yo", "It hurts here."],
    ["Since when", "the doctor", "언제부터 그랬어요?", "어제부터 열이 나요.", "eo-je-bu-teo yeo-ri na-yo", "I've had a fever since yesterday."],
  ],
  takeout: [
    ["Ask for to-go", "the server", "주문하시겠어요?", "이거 포장돼요?", "i-geo po-jang-dwae-yo?", "Can I get this to go?"],
    ["To go, please", "the server", "드시고 가세요?", "포장해 주세요.", "po-jang-hae ju-se-yo", "To go, please."],
    ["Extra chopsticks", "the server", "더 필요한 거 있으세요?", "젓가락 하나 더 주세요.", "jeot-ga-rak ha-na deo ju-se-yo", "One more pair of chopsticks, please."],
  ],
  "taxi-ride": [
    ["Say where to", "the driver", "어디로 모실까요?", "명동으로 가 주세요.", "myeong-dong-eu-ro ga ju-se-yo", "To Myeongdong, please."],
    ["How long?", "the driver", "네, 출발할게요.", "얼마나 걸려요?", "eol-ma-na geol-lyeo-yo?", "How long will it take?"],
    ["Stop here", "the driver", "어디서 세워 드릴까요?", "여기서 세워 주세요.", "yeo-gi-seo se-wo ju-se-yo", "Please stop here."],
  ],
  "museum-tickets": [
    ["Buy tickets", "the ticket desk", "몇 분이세요?", "어른 두 장 주세요.", "eo-reun du jang ju-se-yo", "Two adult tickets, please."],
    ["Student discount", "the ticket desk", "이만 원입니다.", "학생 할인 돼요?", "hak-saeng ha-rin dwae-yo?", "Is there a student discount?"],
    ["Photos?", "the guard", "즐거운 관람 되세요.", "사진 찍어도 돼요?", "sa-jin jji-geo-do dwae-yo?", "Can I take photos?"],
  ],
  "hotel-check-in": [
    ["At the front desk", "the receptionist", "어서 오세요.", "체크인 부탁드려요.", "che-keu-in bu-tak-deu-ryeo-yo", "Check-in, please."],
    ["Wi-Fi password", "the receptionist", "여기 키 카드예요.", "와이파이 비밀번호가 뭐예요?", "wa-i-pa-i bi-mil-beon-ho-ga mwo-ye-yo?", "What's the Wi-Fi password?"],
    ["Leave your bags", "the receptionist", "또 필요한 거 있으세요?", "짐 좀 맡겨도 돼요?", "jim jom mat-gyeo-do dwae-yo?", "Can I leave my bags here?"],
  ],
  "asking-for-directions": [
    ["Ask the way", "a local", "네?", "명동역이 어디예요?", "myeong-dong-yeo-gi eo-di-ye-yo?", "Where's Myeongdong station?"],
    ["Is it far?", "a local", "저쪽으로 가세요.", "여기서 멀어요?", "yeo-gi-seo meo-reo-yo?", "Is it far from here?"],
    ["Show me on the map", "a local", "음, 설명하기 어렵네요.", "지도에서 보여 주세요.", "ji-do-e-seo bo-yeo ju-se-yo", "Show me on the map, please."],
  ],
};

export const LESSON_LIST = LESSONS.map((l, i) => {
  const slug = slugOf(l.title);
  const [src, top] = PHOTO[slug] || [];
  const g = GRADS[i % GRADS.length];
  const status = l.day > TODAY ? "done" : l.day === TODAY ? "today" : "upcoming";
  const scenes = (SCENES[slug] || []).map(([title, who, them, ko, ro, en], n) => ({ n: n + 1, title, who, them, ko, ro, en }));
  return { ...l, slug, name: l.title.replace("\n", " "), src, top: top || g[0], grad: g, status, scenes };
});
export const lessonBySlug = (slug) => LESSON_LIST.find((l) => l.slug === slug);
export const lessonHref = (l) => (l.slug === "coffee-order" ? "/lesson/coffee-order" : `/lesson/${l.slug}`);
export const sceneHref = (l, n) =>
  l.slug === "coffee-order" ? (n === 2 ? "/lesson/coffee-order/scene-2" : `/lesson/coffee-order/scene/${n}`) : `/lesson/${l.slug}/scene/${n}`;

// Flash-card decks: [ko, romanization/full, meaning, note, due]
const W = (ko, full, meaning, note, due) => ({ ko, full, meaning, en: meaning, note, due });
export const DECKS = {
  takeout: {
    title: "takeout", color: "#e1b3e3", lesson: "takeout",
    cards: [
      W("포장", "po-jang", "to go / takeout", "포장해 주세요 — to go, please.", true),
      W("매장", "mae-jang", "for here (in the shop)", "매장에서 먹을게요 — I'll eat here."),
      W("젓가락", "jeot-ga-rak", "chopsticks", "하나 더 주세요 — one more, please.", true),
      W("영수증", "yeong-su-jeung", "receipt", "영수증 주세요 — receipt, please."),
      W("배달", "bae-dal", "delivery", "Korea delivers almost anything, any hour."),
      W("소스", "so-seu", "sauce", "소스 많이 주세요 — lots of sauce, please.", true),
    ],
  },
  "t-money": {
    title: "t-money", color: "#b1c2fa", lesson: "t-money-top-up",
    cards: [
      W("충전", "chung-jeon", "top-up / recharge", "만 원 충전해 주세요 — top up ₩10,000.", true),
      W("잔액", "ja-naek", "balance", "잔액 확인 — check the balance."),
      W("교통카드", "gyo-tong-ka-deu", "transit card", "T-money is one kind of 교통카드.", true),
      W("현금", "hyeon-geum", "cash", "Most top-up machines only take 현금."),
      W("환승", "hwan-seung", "transfer", "Tap out within 30 minutes for a free 환승."),
    ],
  },
  airport: {
    title: "airport", color: "#430b27", ink: "#deded8", lesson: "airport-check-in",
    cards: [
      W("여권", "yeo-gwon", "passport", "여권 여기 있어요 — here's my passport.", true),
      W("창가 자리", "chang-ga ja-ri", "window seat", "통로 자리 = aisle seat."),
      W("짐", "jim", "luggage", "짐 하나 부칠게요 — I'll check one bag.", true),
      W("탑승권", "tap-seung-gwon", "boarding pass", "Keep it handy at the gate."),
    ],
  },
  pharmacy: {
    title: "pharmacy", color: "#ec4e32", lesson: "pharmacy",
    cards: [
      W("두통약", "du-tong-yak", "headache medicine", "두통 = headache, 약 = medicine.", true),
      W("감기약", "gam-gi-yak", "cold medicine", "감기 = a cold."),
      W("하루에 세 번", "ha-ru-e se beon", "three times a day", "식후 = after meals — you'll hear it a lot.", true),
      W("밴드", "baen-deu", "bandage", "From “Band-Aid”."),
      W("처방전", "cheo-bang-jeon", "prescription", "Some medicines need one, even for tourists."),
    ],
  },
};
export const LOCKED_DECKS = [
  { title: "dinner party", day: 10 },
  { title: "hair salon", day: 9 },
  { title: "phone plan", day: 8 },
];

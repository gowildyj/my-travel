import { useEffect, useState } from "react";
import {
    ArrowLeft,
    ArrowRight,
    CalendarDays,
    Check,
    ChevronDown,
    ChevronLeft,
    ChevronRight,
    Coffee,
    Compass,
    House,
    Languages,
    LayoutGrid,
    ListChecks,
    MapPin,
    NotebookPen,
    Plane,
    Plus,
    ShoppingBag,
    Ticket,
    Trash2,
    Users,
    Utensils,
    Wallet,
    X,
    Copy,
    Heart,
} from "lucide-react";
import "./App.css";

type Page = "home" | "schedule" | "explore" | "manage";
type Section =
    | "checklist"
    | "notes"
    | "reservations"
    | "expenses"
    | "shopping"
    | "phrases"
    | null;

type Place = {
    id: number;
    name: string;
    chinese: string;
    category: string;
    image: string;
    description: string;
};

type ChecklistItem = {
    id: string;
    text: string;
    owner: string;
    done: boolean;
};

type Note = {
    id: string;
    owner: string;
    text: string;
};

type Expense = {
    id: string;
    title: string;
    amount: number;
    currency: "KRW" | "CNY";
    owner: string;
};

type Reservation = {
    id: string;
    title: string;
    detail: string;
    confirmed: boolean;
};

const photo = (id: string) =>
    `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`;

const images = {
    hero: photo("photo-1516483638261-f4dbaf036963"),
    city: photo("photo-1519608487953-e999c86e7455"),
    food: photo("photo-1563245372-f21724e3856d"),
    cafe: photo("photo-1501339847302-ac426a4a7cbb"),
    shopping: photo("photo-1519567241046-7f570eee3ce6"),
    spa: photo("photo-1540555700478-4be289fbecef"),
    airport: photo("photo-1436491865332-7a61a109cc05"),
    market: photo("photo-1511690743698-d9d85f2fbf38"),
};

const members = [
    { name: "엄마", avatar: "👩🏻", color: "#f1e2dc" },
    { name: "아빠", avatar: "👨🏻", color: "#dce8ef" },
    { name: "나", avatar: "👩🏻‍💻", color: "#e1ebdc" },
    { name: "동생", avatar: "👩🏻", color: "#eee4f3" },
];

const days = [
    {
        title: "옌타이 도착",
        image: images.airport,
        events: [
            {
                time: "오전",
                title: "인천공항 출발",
                desc: "항공편 미정",
                image: images.airport,
            },
            {
                time: "오후",
                title: "호텔 체크인",
                desc: "즈푸구 시내 숙소",
                image: images.city,
            },
            {
                time: "저녁",
                title: "현지 음식 맛보기",
                desc: "가족과 함께하는 첫 식사",
                image: images.food,
            },
        ],
    },
    {
        title: "시내 탐방",
        image: images.city,
        events: [
            {
                time: "아침",
                title: "젠빙과 두유",
                desc: "중국식 아침 식사",
                image: images.food,
            },
            {
                time: "오전",
                title: "차오양 거리",
                desc: "朝阳街 · 거리 구경",
                image: images.city,
            },
            {
                time: "오후",
                title: "카페에서 휴식",
                desc: "커피와 디저트",
                image: images.cafe,
            },
            {
                time: "저녁",
                title: "산둥 요리",
                desc: "현지 식당에서 저녁 식사",
                image: images.food,
            },
        ],
    },
    {
        title: "온천과 휴식",
        image: images.spa,
        events: [
            {
                time: "아침",
                title: "여유로운 아침",
                desc: "호텔 주변에서 식사",
                image: images.cafe,
            },
            {
                time: "오후",
                title: "온천과 찜질방",
                desc: "시설 및 예약 미정",
                image: images.spa,
            },
            {
                time: "저녁",
                title: "가족 저녁 식사",
                desc: "먹고 싶은 메뉴 고르기",
                image: images.food,
            },
        ],
    },
    {
        title: "쇼핑 · 귀국",
        image: images.shopping,
        events: [
            {
                time: "오전",
                title: "시장과 기념품 쇼핑",
                desc: "여행의 마지막 쇼핑",
                image: images.shopping,
            },
            {
                time: "오후",
                title: "호텔 체크아웃 및 공항 이동",
                desc: "항공편에 맞춰 조정",
                image: images.airport,
            },
        ],
    },
];

const places: Place[] = [
    {
        id: 1,
        name: "차오양 거리",
        chinese: "朝阳街",
        category: "가볼 곳",
        image: images.city,
        description:
            "옌타이의 역사적인 거리. 골목을 둘러보고 카페에서 쉬어가기 좋은 여행 후보지입니다.",
    },
    {
        id: 2,
        name: "쒀청리",
        chinese: "所城里",
        category: "가볼 곳",
        image: images.city,
        description:
            "옌타이의 오래된 도시 문화를 느낄 수 있는 역사 문화 거리입니다.",
    },
    {
        id: 3,
        name: "젠빙",
        chinese: "煎饼",
        category: "먹거리",
        image: images.market,
        description:
            "중국식 크레페. 채식 주문 시 달걀, 소스와 속재료를 확인하세요.",
    },
    {
        id: 4,
        name: "중국 만두",
        chinese: "饺子",
        category: "먹거리",
        image: images.food,
        description:
            "다양한 소를 넣은 중국식 만두. 가족이 함께 여러 종류를 맛보기 좋습니다.",
    },
    {
        id: 5,
        name: "현지 카페",
        chinese: "咖啡馆",
        category: "식당 · 카페",
        image: images.cafe,
        description: "여행 중 잠시 쉬어갈 카페를 모아두는 공간입니다.",
    },
    {
        id: 6,
        name: "전통 시장",
        chinese: "市场",
        category: "쇼핑",
        image: images.shopping,
        description: "현지 먹거리와 기념품을 구경할 시장 후보입니다.",
    },
    {
        id: 7,
        name: "온천 · 찜질방",
        chinese: "温泉 · 洗浴中心",
        category: "가볼 곳",
        image: images.spa,
        description: "가족 모두 편하게 휴식할 수 있는 온천 시설을 찾아보세요.",
    },
];

const categories = [
    {
        title: "가볼 만한 곳",
        subtitle: "도시의 새로운 발견",
        filter: "가볼 곳",
        image: images.city,
        icon: MapPin,
    },
    {
        title: "현지 먹거리",
        subtitle: "여행의 맛을 찾아서",
        filter: "먹거리",
        image: images.food,
        icon: Utensils,
    },
    {
        title: "식당과 카페",
        subtitle: "맛있는 휴식 시간",
        filter: "식당 · 카페",
        image: images.cafe,
        icon: Coffee,
    },
    {
        title: "쇼핑과 기념품",
        subtitle: "여행의 작은 추억",
        filter: "쇼핑",
        image: images.shopping,
        icon: ShoppingBag,
    },
];

const initialChecklist: ChecklistItem[] = [
    { id: "1", text: "항공권 예약", owner: "공통", done: false },
    { id: "2", text: "호텔 예약", owner: "공통", done: false },
    { id: "3", text: "여행자보험 가입", owner: "공통", done: false },
    { id: "4", text: "알리페이 설정", owner: "공통", done: false },
    { id: "5", text: "여권 확인", owner: "공통", done: false },
    ...members.flatMap((member) =>
        ["겨울 외투", "개인 상비약", "충전기", "수영복"].map((text, index) => ({
            id: `${member.name}-${index}`,
            text,
            owner: member.name,
            done: false,
        })),
    ),
];

const phrases = [
    { ko: "안녕하세요.", cn: "你好。", pinyin: "Nǐ hǎo." },
    {
        ko: "이 주소로 가 주세요.",
        cn: "请带我去这个地址。",
        pinyin: "Qǐng dài wǒ qù zhège dìzhǐ.",
    },
    { ko: "얼마예요?", cn: "多少钱？", pinyin: "Duōshao qián?" },
    {
        ko: "고기와 해산물을 먹지 않아요.",
        cn: "我不吃肉和海鲜。",
        pinyin: "Wǒ bù chī ròu hé hǎixiān.",
    },
    {
        ko: "달걀도 넣지 말아 주세요.",
        cn: "也不要放鸡蛋。",
        pinyin: "Yě bú yào fàng jīdàn.",
    },
    {
        ko: "고기를 넣지 말아 주세요.",
        cn: "请不要放肉。",
        pinyin: "Qǐng bú yào fàng ròu.",
    },
    {
        ko: "고수를 더 넣어 주세요.",
        cn: "请多放一点香菜。",
        pinyin: "Qǐng duō fàng yìdiǎn xiāngcài.",
    },
    {
        ko: "숟가락 하나 더 주세요.",
        cn: "请再给我一个勺子。",
        pinyin: "Qǐng zài gěi wǒ yí ge sháozi.",
    },
];

function useSaved<T>(key: string, initial: T) {
    const [value, setValue] = useState<T>(() => {
        try {
            const saved = localStorage.getItem(key);
            return saved ? (JSON.parse(saved) as T) : initial;
        } catch {
            return initial;
        }
    });

    useEffect(() => {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch {
            console.warn("로컬 데이터 저장 실패:", key);
        }
    }, [key, value]);

    return [value, setValue] as const;
}

const uid = () => crypto.randomUUID();

function App() {
    const [page, setPage] = useState<Page>("home");
    const [section, setSection] = useState<Section>(null);
    const [day, setDay] = useState(0);
    const [filter, setFilter] = useState("전체");
    const [selected, setSelected] = useState<Place | null>(null);
    const [profileOpen, setProfileOpen] = useState(false);
    const [member, setMember] = useSaved("mt:member", "나");
    const [owner, setOwner] = useState("공통");
    const [draft, setDraft] = useState("");
    const [amount, setAmount] = useState("");
    const [currency, setCurrency] = useState<"KRW" | "CNY">("CNY");
    const [toast, setToast] = useState("");

    const [favorites, setFavorites] = useSaved<number[]>("mt:favorites", []);
    const [checklist, setChecklist] = useSaved(
        "mt:checklist",
        initialChecklist,
    );
    const [notes, setNotes] = useSaved<Note[]>("mt:notes", []);
    const [expenses, setExpenses] = useSaved<Expense[]>("mt:expenses", []);
    const [shopping, setShopping] = useSaved<ChecklistItem[]>(
        "mt:shopping",
        [],
    );

    const [reservations, setReservations] = useSaved<Reservation[]>(
        "mt:reservations",
        [
            {
                id: "flight",
                title: "항공권",
                detail: "인천 ↔ 옌타이 · 성인 4명",
                confirmed: false,
            },
            {
                id: "hotel",
                title: "호텔",
                detail: "3박 · 숙소 미정",
                confirmed: false,
            },
            {
                id: "spa",
                title: "온천",
                detail: "시설 및 이용 시간 미정",
                confirmed: false,
            },
        ],
    );

    const profile = members.find((item) => item.name === member) ?? members[2];

    useEffect(() => {
        if (!toast) return;
        const timer = window.setTimeout(() => setToast(""), 2200);
        return () => window.clearTimeout(timer);
    }, [toast]);

    function navigate(next: Page) {
        setPage(next);
        setSection(null);
        setDraft("");
        window.scrollTo({ top: 0, behavior: "instant" });
    }

    function openSection(next: Section) {
        setPage("manage");
        setSection(next);
        setOwner("공통");
        setDraft("");
        window.scrollTo({ top: 0, behavior: "instant" });
    }

    function explore(next: string) {
        setFilter(next);
        navigate("explore");
    }

    function openDay(index: number) {
        setDay(index);
        navigate("schedule");
    }

    function toggleFavorite(id: number) {
        setFavorites((old) =>
            old.includes(id)
                ? old.filter((value) => value !== id)
                : [...old, id],
        );
    }

    async function copy(text: string) {
        try {
            await navigator.clipboard.writeText(text);
            setToast("복사했어요");
        } catch {
            setToast("복사할 수 없습니다. 텍스트를 길게 눌러 복사하세요.");
        }
    }

    function addChecklist(isShopping = false) {
        if (!draft.trim()) return;
        const item = {
            id: uid(),
            text: draft.trim(),
            owner,
            done: false,
        };
        if (isShopping) {
            setShopping((old) => [...old, item]);
        } else {
            setChecklist((old) => [...old, item]);
        }
        setDraft("");
    }

    const ownerTabs = (
        <div className="chips">
            {["공통", ...members.map((item) => item.name)].map((name) => (
                <button
                    key={name}
                    className={`chip ${owner === name ? "active" : ""}`}
                    onClick={() => setOwner(name)}
                >
                    {name}
                </button>
            ))}
        </div>
    );

    const sectionTitles: Record<NonNullable<Section>, string> = {
        checklist: "체크리스트",
        notes: "여행 메모",
        reservations: "예약 관리",
        expenses: "예산 및 지출",
        shopping: "쇼핑 목록",
        phrases: "여행 중국어",
    };

    return (
        <div className="app-shell">
            <header className="app-header">
                <button className="wordmark" onClick={() => navigate("home")}>
                    my travel<span>.</span>
                    <Plane size={21} strokeWidth={1.5} />
                </button>

                <button
                    className="profile-button"
                    onClick={() => setProfileOpen(true)}
                    aria-label="가족 프로필 선택"
                >
                    <span
                        className="avatar"
                        style={{ background: profile.color }}
                    >
                        {profile.avatar}
                    </span>
                    <span>{member}</span>
                    <ChevronDown size={14} />
                </button>
            </header>

            <main className="main-content" key={`${page}-${section ?? ""}`}>
                {page === "home" && (
                    <>
                        <section className="hero">
                            <img
                                src={images.hero}
                                alt="여행 분위기를 표현한 해안 도시 사진"
                            />
                            <div className="hero-shade" />
                            <div className="hero-content">
                                <span className="eyebrow">
                                    CHINA &nbsp; / &nbsp; YANTAI
                                </span>
                                <h1>
                                    우리 가족의
                                    <br />
                                    옌타이 여행
                                </h1>
                                <p>
                                    <CalendarDays size={16} /> 2027년 1월 · 3박
                                    4일
                                </p>
                                <button
                                    className="hero-link"
                                    onClick={() => openDay(0)}
                                >
                                    여행 일정 보기 <ArrowRight size={18} />
                                </button>
                            </div>
                            <span className="hero-caption">
                                TRAVEL TOGETHER
                            </span>
                        </section>

                        <section className="home-section itinerary-preview">
                            <div className="section-heading">
                                <h2>우리의 여행 일정</h2>
                                <button
                                    className="text-link"
                                    onClick={() => navigate("schedule")}
                                >
                                    전체 보기 <ChevronRight size={16} />
                                </button>
                            </div>

                            <div className="day-circles">
                                {days.map((item, index) => (
                                    <button
                                        key={item.title}
                                        className="day-circle"
                                        onClick={() => openDay(index)}
                                    >
                                        <img src={item.image} alt="" />
                                        <span className="day-number">
                                            DAY {index + 1}
                                        </span>
                                        <strong>{item.title}</strong>
                                    </button>
                                ))}
                            </div>
                        </section>

                        <section className="home-section">
                            <div className="section-heading">
                                <div>
                                    <span className="section-kicker">
                                        DISCOVER YANTAI
                                    </span>
                                    <h2>여행을 즐겨볼까요?</h2>
                                </div>
                                <Compass size={23} className="accent-icon" />
                            </div>

                            <div className="category-grid">
                                {categories.map((item) => (
                                    <button
                                        className="category-card"
                                        key={item.title}
                                        onClick={() => explore(item.filter)}
                                    >
                                        <img
                                            src={item.image}
                                            alt=""
                                            loading="lazy"
                                        />
                                        <div className="category-shade" />
                                        <div className="category-content">
                                            <item.icon size={19} />
                                            <strong>{item.title}</strong>
                                            <ChevronRight size={17} />
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </section>

                        <button
                            className="language-banner"
                            onClick={() => openSection("phrases")}
                        >
                            <div className="language-icon">
                                <Languages size={27} />
                            </div>
                            <div>
                                <strong>여행 중국어</strong>
                                <p>필요할 때 바로 보여주는 현지 표현</p>
                            </div>
                            <ChevronRight size={20} />
                        </button>

                        <p className="footer-note">
                            A little journey, a lovely memory.
                        </p>
                    </>
                )}

                {page === "schedule" && (
                    <>
                        <div className="page-heading">
                            <span className="section-kicker">
                                OUR ITINERARY
                            </span>
                            <h1>여행 일정</h1>
                            <p>서두르지 않고, 우리만의 속도로.</p>
                        </div>

                        <div className="day-tabs">
                            {days.map((item, index) => (
                                <button
                                    key={item.title}
                                    className={day === index ? "active" : ""}
                                    onClick={() => setDay(index)}
                                >
                                    <span>DAY {index + 1}</span>
                                    <strong>{item.title}</strong>
                                </button>
                            ))}
                        </div>

                        <div className="schedule-cover">
                            <img src={days[day].image} alt="" />
                            <div>
                                <span>DAY 0{day + 1}</span>
                                <h2>{days[day].title}</h2>
                            </div>
                        </div>

                        <div className="section-heading schedule-heading">
                            <h2>하루 일정</h2>
                            <div className="day-arrows">
                                <button
                                    aria-label="이전 날짜"
                                    disabled={day === 0}
                                    onClick={() => setDay(day - 1)}
                                >
                                    <ChevronLeft size={21} />
                                </button>
                                <button
                                    aria-label="다음 날짜"
                                    disabled={day === days.length - 1}
                                    onClick={() => setDay(day + 1)}
                                >
                                    <ChevronRight size={21} />
                                </button>
                            </div>
                        </div>

                        <div className="timeline">
                            {days[day].events.map((event, index) => (
                                <article className="timeline-item" key={index}>
                                    <div className="timeline-marker">
                                        <span />
                                    </div>
                                    <div className="timeline-body">
                                        <span className="event-time">
                                            {event.time}
                                        </span>
                                        <h3>{event.title}</h3>
                                        <p>{event.desc}</p>
                                    </div>
                                    <img
                                        src={event.image}
                                        alt=""
                                        loading="lazy"
                                    />
                                </article>
                            ))}
                        </div>
                        <p className="muted notice">
                            예시 일정입니다. 항공편과 실제 방문 장소는 확정 후
                            변경할 수 있습니다.
                        </p>
                    </>
                )}

                {page === "explore" && (
                    <>
                        <div className="page-heading">
                            <span className="section-kicker">
                                EXPLORE THE CITY
                            </span>
                            <h1>옌타이 둘러보기</h1>
                            <p>먹고, 보고, 쉬고. 우리만의 여행을 찾아보세요.</p>
                        </div>

                        <div className="chips">
                            {[
                                "전체",
                                "가볼 곳",
                                "먹거리",
                                "식당 · 카페",
                                "쇼핑",
                                "저장한 곳",
                            ].map((item) => (
                                <button
                                    key={item}
                                    className={`chip ${filter === item ? "active" : ""}`}
                                    onClick={() => setFilter(item)}
                                >
                                    {item}
                                </button>
                            ))}
                        </div>

                        <div className="place-grid">
                            {places
                                .filter(
                                    (item) =>
                                        filter === "전체" ||
                                        (filter === "저장한 곳"
                                            ? favorites.includes(item.id)
                                            : item.category === filter),
                                )
                                .map((item) => (
                                    <article
                                        className="place-card"
                                        key={item.id}
                                    >
                                        <div className="place-image">
                                            <button
                                                className="photo-button"
                                                onClick={() =>
                                                    setSelected(item)
                                                }
                                            >
                                                <img
                                                    src={item.image}
                                                    alt=""
                                                    loading="lazy"
                                                />
                                            </button>
                                            <button
                                                className={`favorite-button ${favorites.includes(item.id) ? "liked" : ""}`}
                                                aria-label={`${item.name} 즐겨찾기`}
                                                aria-pressed={favorites.includes(
                                                    item.id,
                                                )}
                                                onClick={() =>
                                                    toggleFavorite(item.id)
                                                }
                                            >
                                                <Heart
                                                    size={19}
                                                    fill={
                                                        favorites.includes(
                                                            item.id,
                                                        )
                                                            ? "currentColor"
                                                            : "none"
                                                    }
                                                />
                                            </button>
                                        </div>
                                        <button
                                            className="place-info"
                                            onClick={() => setSelected(item)}
                                        >
                                            <span>{item.category}</span>
                                            <h3>{item.name}</h3>
                                            <p>{item.chinese}</p>
                                        </button>
                                    </article>
                                ))}
                        </div>

                        {filter === "저장한 곳" && favorites.length === 0 && (
                            <div className="empty-state">
                                <Heart size={35} />
                                <p>마음에 드는 장소를 저장해 보세요.</p>
                            </div>
                        )}
                    </>
                )}

                {page === "manage" && !section && (
                    <>
                        <div className="page-heading">
                            <span className="section-kicker">
                                TRAVEL ORGANIZER
                            </span>
                            <h1>여행 관리</h1>
                            <p>필요한 것만, 편리하게 관리하세요.</p>
                        </div>

                        <section className="family-panel">
                            <div className="section-heading">
                                <h2>우리 가족</h2>
                                <Users size={21} />
                            </div>
                            <div className="family-grid">
                                {members.map((item) => (
                                    <button
                                        key={item.name}
                                        className={
                                            member === item.name
                                                ? "selected-member"
                                                : ""
                                        }
                                        onClick={() => setMember(item.name)}
                                    >
                                        <span
                                            className="family-avatar"
                                            style={{ background: item.color }}
                                        >
                                            {item.avatar}
                                        </span>
                                        <strong>{item.name}</strong>
                                        {member === item.name && (
                                            <span className="member-selected">
                                                선택됨
                                            </span>
                                        )}
                                    </button>
                                ))}
                            </div>
                        </section>

                        {[
                            {
                                title: "여행 준비",
                                items: [
                                    {
                                        name: "체크리스트",
                                        desc: "공통 및 개인별 준비물",
                                        icon: ListChecks,
                                        key: "checklist" as const,
                                    },
                                    {
                                        name: "예약 관리",
                                        desc: "항공권 · 호텔 · 체험",
                                        icon: Ticket,
                                        key: "reservations" as const,
                                    },
                                ],
                            },
                            {
                                title: "여행 기록",
                                items: [
                                    {
                                        name: "여행 메모",
                                        desc: "기억하고 싶은 이야기",
                                        icon: NotebookPen,
                                        key: "notes" as const,
                                    },
                                    {
                                        name: "쇼핑 목록",
                                        desc: "사고 싶은 물건과 선물",
                                        icon: ShoppingBag,
                                        key: "shopping" as const,
                                    },
                                    {
                                        name: "예산 및 지출",
                                        desc: "여행 경비 관리",
                                        icon: Wallet,
                                        key: "expenses" as const,
                                    },
                                    {
                                        name: "여행 중국어",
                                        desc: "현지에서 필요한 표현",
                                        icon: Languages,
                                        key: "phrases" as const,
                                    },
                                ],
                            },
                        ].map((group) => (
                            <section
                                className="management-group"
                                key={group.title}
                            >
                                <h2>{group.title}</h2>
                                {group.items.map((item) => (
                                    <button
                                        className="management-row"
                                        key={item.key}
                                        onClick={() => openSection(item.key)}
                                    >
                                        <span className="management-icon">
                                            <item.icon
                                                size={23}
                                                strokeWidth={1.7}
                                            />
                                        </span>
                                        <span className="management-label">
                                            <strong>{item.name}</strong>
                                            <small>{item.desc}</small>
                                        </span>
                                        <ChevronRight size={19} />
                                    </button>
                                ))}
                            </section>
                        ))}
                    </>
                )}

                {page === "manage" && section && (
                    <>
                        <button
                            className="back-link"
                            onClick={() => setSection(null)}
                        >
                            <ArrowLeft size={19} /> 여행 관리
                        </button>
                        <div className="page-heading compact">
                            <h1>{sectionTitles[section]}</h1>
                        </div>

                        {(section === "checklist" || section === "shopping") &&
                            (() => {
                                const isShopping = section === "shopping";
                                const items = isShopping ? shopping : checklist;
                                const setItems = isShopping
                                    ? setShopping
                                    : setChecklist;
                                const visible = items.filter(
                                    (item) => item.owner === owner,
                                );
                                const completed = visible.filter(
                                    (item) => item.done,
                                ).length;

                                return (
                                    <>
                                        {ownerTabs}
                                        <div className="progress-panel">
                                            <span>{owner} 목록</span>
                                            <strong>
                                                {completed} / {visible.length}
                                            </strong>
                                            <div className="progress-track">
                                                <div
                                                    style={{
                                                        width: `${visible.length ? (completed / visible.length) * 100 : 0}%`,
                                                    }}
                                                />
                                            </div>
                                        </div>

                                        <div className="editable-list">
                                            {visible.map((item) => (
                                                <div
                                                    className="checklist-row"
                                                    key={item.id}
                                                >
                                                    <button
                                                        aria-label={`${item.text} 완료 상태 변경`}
                                                        aria-pressed={item.done}
                                                        className={`check-button ${item.done ? "checked" : ""}`}
                                                        onClick={() =>
                                                            setItems((old) =>
                                                                old.map(
                                                                    (value) =>
                                                                        value.id ===
                                                                        item.id
                                                                            ? {
                                                                                  ...value,
                                                                                  done: !value.done,
                                                                              }
                                                                            : value,
                                                                ),
                                                            )
                                                        }
                                                    >
                                                        {item.done && (
                                                            <Check size={17} />
                                                        )}
                                                    </button>
                                                    <span
                                                        className={
                                                            item.done
                                                                ? "completed-text"
                                                                : ""
                                                        }
                                                    >
                                                        {item.text}
                                                    </span>
                                                    <button
                                                        className="icon-button muted"
                                                        aria-label="항목 삭제"
                                                        onClick={() =>
                                                            setItems((old) =>
                                                                old.filter(
                                                                    (value) =>
                                                                        value.id !==
                                                                        item.id,
                                                                ),
                                                            )
                                                        }
                                                    >
                                                        <Trash2 size={17} />
                                                    </button>
                                                </div>
                                            ))}
                                            {visible.length === 0 && (
                                                <p className="muted notice">
                                                    아직 등록된 항목이 없습니다.
                                                </p>
                                            )}
                                        </div>

                                        <form
                                            className="add-row"
                                            onSubmit={(event) => {
                                                event.preventDefault();
                                                addChecklist(isShopping);
                                            }}
                                        >
                                            <input
                                                value={draft}
                                                onChange={(event) =>
                                                    setDraft(event.target.value)
                                                }
                                                placeholder="새 항목 추가"
                                                aria-label="새 항목"
                                            />
                                            <button
                                                className="primary-button square"
                                                aria-label="추가"
                                                disabled={!draft.trim()}
                                            >
                                                <Plus size={23} />
                                            </button>
                                        </form>
                                    </>
                                );
                            })()}

                        {section === "notes" && (
                            <>
                                {ownerTabs}
                                <form
                                    onSubmit={(event) => {
                                        event.preventDefault();
                                        if (!draft.trim()) return;
                                        setNotes((old) => [
                                            {
                                                id: uid(),
                                                owner,
                                                text: draft.trim(),
                                            },
                                            ...old,
                                        ]);
                                        setDraft("");
                                    }}
                                >
                                    <textarea
                                        value={draft}
                                        onChange={(event) =>
                                            setDraft(event.target.value)
                                        }
                                        placeholder={`${owner} 메모를 작성하세요.`}
                                        rows={4}
                                        aria-label="여행 메모"
                                    />
                                    <button
                                        className="primary-button full"
                                        disabled={!draft.trim()}
                                    >
                                        메모 저장
                                    </button>
                                </form>

                                <div className="note-list">
                                    {notes
                                        .filter((item) => item.owner === owner)
                                        .map((item) => (
                                            <article
                                                className="note-card"
                                                key={item.id}
                                            >
                                                <div className="section-heading">
                                                    <span className="section-kicker">
                                                        {item.owner}의 메모
                                                    </span>
                                                    <button
                                                        className="icon-button"
                                                        aria-label="메모 삭제"
                                                        onClick={() =>
                                                            setNotes((old) =>
                                                                old.filter(
                                                                    (value) =>
                                                                        value.id !==
                                                                        item.id,
                                                                ),
                                                            )
                                                        }
                                                    >
                                                        <Trash2 size={18} />
                                                    </button>
                                                </div>
                                                <p>{item.text}</p>
                                            </article>
                                        ))}
                                </div>
                            </>
                        )}

                        {section === "reservations" && (
                            <div className="reservation-list">
                                {reservations.map((item) => (
                                    <article
                                        className="reservation-card"
                                        key={item.id}
                                    >
                                        <div className="section-heading">
                                            <h3>{item.title}</h3>
                                            <button
                                                className={`status-pill ${item.confirmed ? "confirmed" : ""}`}
                                                onClick={() =>
                                                    setReservations((old) =>
                                                        old.map((value) =>
                                                            value.id === item.id
                                                                ? {
                                                                      ...value,
                                                                      confirmed:
                                                                          !value.confirmed,
                                                                  }
                                                                : value,
                                                        ),
                                                    )
                                                }
                                            >
                                                {item.confirmed
                                                    ? "예약 완료"
                                                    : "예약 미정"}
                                            </button>
                                        </div>
                                        <textarea
                                            aria-label={`${item.title} 예약 상세`}
                                            rows={2}
                                            value={item.detail}
                                            onChange={(event) =>
                                                setReservations((old) =>
                                                    old.map((value) =>
                                                        value.id === item.id
                                                            ? {
                                                                  ...value,
                                                                  detail: event
                                                                      .target
                                                                      .value,
                                                              }
                                                            : value,
                                                    ),
                                                )
                                            }
                                        />
                                    </article>
                                ))}
                                <p className="muted notice">
                                    예약 정보는 현재 사용 중인 기기에만
                                    저장됩니다.
                                </p>
                            </div>
                        )}

                        {section === "expenses" && (
                            <>
                                <div className="expense-summary">
                                    <span>원화 지출</span>
                                    <h2>
                                        ₩
                                        {expenses
                                            .filter(
                                                (item) =>
                                                    item.currency === "KRW",
                                            )
                                            .reduce(
                                                (sum, item) =>
                                                    sum + item.amount,
                                                0,
                                            )
                                            .toLocaleString("ko-KR")}
                                    </h2>
                                    <span>위안화 지출</span>
                                    <h2>
                                        ¥
                                        {expenses
                                            .filter(
                                                (item) =>
                                                    item.currency === "CNY",
                                            )
                                            .reduce(
                                                (sum, item) =>
                                                    sum + item.amount,
                                                0,
                                            )
                                            .toLocaleString("ko-KR")}
                                    </h2>
                                </div>

                                <form
                                    className="expense-form"
                                    onSubmit={(event) => {
                                        event.preventDefault();
                                        const number = Number(amount);
                                        if (
                                            !draft.trim() ||
                                            !Number.isFinite(number) ||
                                            number <= 0
                                        )
                                            return;
                                        setExpenses((old) => [
                                            {
                                                id: uid(),
                                                title: draft.trim(),
                                                amount: number,
                                                currency,
                                                owner: member,
                                            },
                                            ...old,
                                        ]);
                                        setDraft("");
                                        setAmount("");
                                    }}
                                >
                                    <input
                                        value={draft}
                                        onChange={(event) =>
                                            setDraft(event.target.value)
                                        }
                                        placeholder="지출 내용"
                                        aria-label="지출 내용"
                                    />
                                    <div className="add-row">
                                        <select
                                            aria-label="통화"
                                            value={currency}
                                            onChange={(event) =>
                                                setCurrency(
                                                    event.target.value as
                                                        | "KRW"
                                                        | "CNY",
                                                )
                                            }
                                        >
                                            <option value="CNY">CNY ¥</option>
                                            <option value="KRW">KRW ₩</option>
                                        </select>
                                        <input
                                            value={amount}
                                            onChange={(event) =>
                                                setAmount(event.target.value)
                                            }
                                            type="number"
                                            min="0.01"
                                            step="0.01"
                                            placeholder="금액"
                                            aria-label="지출 금액"
                                        />
                                    </div>
                                    <button
                                        className="primary-button full"
                                        disabled={
                                            !draft.trim() || Number(amount) <= 0
                                        }
                                    >
                                        지출 등록
                                    </button>
                                </form>

                                <div className="editable-list">
                                    {expenses.map((item) => (
                                        <div
                                            className="expense-row"
                                            key={item.id}
                                        >
                                            <div>
                                                <strong>{item.title}</strong>
                                                <p>{item.owner}</p>
                                            </div>
                                            <strong>
                                                {item.currency === "KRW"
                                                    ? "₩"
                                                    : "¥"}
                                                {item.amount.toLocaleString(
                                                    "ko-KR",
                                                )}
                                            </strong>
                                            <button
                                                className="icon-button"
                                                aria-label="지출 삭제"
                                                onClick={() =>
                                                    setExpenses((old) =>
                                                        old.filter(
                                                            (value) =>
                                                                value.id !==
                                                                item.id,
                                                        ),
                                                    )
                                                }
                                            >
                                                <Trash2 size={17} />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </>
                        )}

                        {section === "phrases" && (
                            <div className="phrase-list">
                                {phrases.map((item) => (
                                    <article
                                        className="phrase-card"
                                        key={item.cn}
                                    >
                                        <p>{item.ko}</p>
                                        <div className="phrase-chinese">
                                            <h2 lang="zh-CN">{item.cn}</h2>
                                            <button
                                                className="icon-button"
                                                aria-label="중국어 복사"
                                                onClick={() => copy(item.cn)}
                                            >
                                                <Copy size={20} />
                                            </button>
                                        </div>
                                        <span>{item.pinyin}</span>
                                    </article>
                                ))}
                            </div>
                        )}
                    </>
                )}
            </main>

            <nav className="bottom-nav" aria-label="주 메뉴">
                {[
                    { key: "home" as const, title: "홈", icon: House },
                    {
                        key: "schedule" as const,
                        title: "일정",
                        icon: CalendarDays,
                    },
                    { key: "explore" as const, title: "탐색", icon: Compass },
                    {
                        key: "manage" as const,
                        title: "여행관리",
                        icon: LayoutGrid,
                    },
                ].map((item) => (
                    <button
                        key={item.key}
                        className={page === item.key ? "nav-active" : ""}
                        aria-current={page === item.key ? "page" : undefined}
                        onClick={() => navigate(item.key)}
                    >
                        <item.icon
                            size={24}
                            strokeWidth={page === item.key ? 2.3 : 1.7}
                        />
                        <span>{item.title}</span>
                    </button>
                ))}
            </nav>

            {profileOpen && (
                <div className="overlay" onClick={() => setProfileOpen(false)}>
                    <section
                        className="bottom-sheet"
                        role="dialog"
                        aria-modal="true"
                        aria-label="프로필 선택"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <div className="sheet-handle" />
                        <div className="section-heading">
                            <h2>우리 가족</h2>
                            <button
                                className="icon-button"
                                aria-label="닫기"
                                onClick={() => setProfileOpen(false)}
                            >
                                <X size={24} />
                            </button>
                        </div>
                        <p className="muted">사용할 프로필을 선택하세요.</p>
                        <div className="profile-grid">
                            {members.map((item) => (
                                <button
                                    key={item.name}
                                    className={`profile-option ${member === item.name ? "selected" : ""}`}
                                    onClick={() => {
                                        setMember(item.name);
                                        setProfileOpen(false);
                                    }}
                                >
                                    <span
                                        className="family-avatar"
                                        style={{ background: item.color }}
                                    >
                                        {item.avatar}
                                    </span>
                                    <strong>{item.name}</strong>
                                    {member === item.name && (
                                        <Check size={17} />
                                    )}
                                </button>
                            ))}
                        </div>
                    </section>
                </div>
            )}

            {selected && (
                <div className="overlay" onClick={() => setSelected(null)}>
                    <section
                        className="bottom-sheet detail-sheet"
                        role="dialog"
                        aria-modal="true"
                        aria-label={selected.name}
                        onClick={(event) => event.stopPropagation()}
                    >
                        <div className="detail-cover">
                            <img src={selected.image} alt="" />
                            <button
                                className="close-floating"
                                aria-label="닫기"
                                onClick={() => setSelected(null)}
                            >
                                <X size={22} />
                            </button>
                        </div>
                        <div className="detail-content">
                            <span className="section-kicker">
                                {selected.category}
                            </span>
                            <div className="section-heading">
                                <h2>{selected.name}</h2>
                                <button
                                    className={`icon-button ${favorites.includes(selected.id) ? "liked" : ""}`}
                                    aria-label="즐겨찾기"
                                    onClick={() => toggleFavorite(selected.id)}
                                >
                                    <Heart
                                        size={24}
                                        fill={
                                            favorites.includes(selected.id)
                                                ? "currentColor"
                                                : "none"
                                        }
                                    />
                                </button>
                            </div>
                            <div className="chinese-name">
                                <strong lang="zh-CN">{selected.chinese}</strong>
                                <button
                                    className="icon-button"
                                    aria-label="중국어 이름 복사"
                                    onClick={() => copy(selected.chinese)}
                                >
                                    <Copy size={20} />
                                </button>
                            </div>
                            <p>{selected.description}</p>
                            <p className="muted">
                                사진은 디자인 확인용 참고 이미지입니다.
                            </p>
                            <button
                                className="primary-button full"
                                onClick={() => copy(selected.chinese)}
                            >
                                <Copy size={18} /> 중국어 이름 복사
                            </button>
                        </div>
                    </section>
                </div>
            )}

            {toast && (
                <div className="toast" role="status">
                    <Check size={18} />
                    {toast}
                </div>
            )}
        </div>
    );
}

export default App;

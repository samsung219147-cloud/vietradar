// VietRadar 데이터 v2 (2026-10-28 수집)
// 원칙: 출처가 있는 값만 넣습니다. 출처가 없거나 확인하지 못한 항목은 비워 두고 화면에 '자료 없음'으로 표시합니다.

// ---------- 출처 ----------
const SRC = {
  nso: { label: "베트남 통계청(NSO) 2025년 GRDP 보도자료, 2026-01-05", url: "https://www.nso.gov.vn/tin-tuc-thong-ke/2026/01/thong-cao-bao-chi-ve-ket-qua-tang-truong-tong-san-pham-tren-dia-ban-grdp-cua-34-tinh-thanh-pho-nam-2025/" },
  wiki: { label: "위키백과 '베트남의 성' (34개 성·시 인구·면적, 연도 표기 없음, 2024년 말 추정)", url: "https://en.wikipedia.org/wiki/Provinces_of_Vietnam" },
  fdi: { label: "The Investor, 2025년 FDI 지역 순위", url: "https://theinvestor.vn/hcmc-takes-top-spot-in-1-bln-fdi-club-d18208.html" },
  ipark: { label: "Tuoi Tre, 산업단지 수 (2023 기준)", url: "https://vietnamlife.tuoitrenews.vn/news/vietnam-life-vietq/20240308/which-province-has-the-most-industrial-parks-in-vietnam/78637.html" },
  ecom: { label: "Vietnam Briefing 등, 전자상거래 현황 (Metric 자료 인용, 2025). 뷰티 수치는 별도 Metric 보고서 인용으로 원문 페이지 미특정", url: "https://www.vietnam-briefing.com/news/vietnams-e-commerce-sector-outlook-in-2026.html" },
  ecom2: { label: "The Investor, 4대 플랫폼 거래액 (2025년 1~9월)", url: "https://theinvestor.vn/vietnams-e-commerce-sales-soars-34-in-jan-sept-on-stronger-demand-d17498.html" },
  food: { label: "Tuoi Tre, 음식 배달 점유율 (NielsenIQ 2025.4 / Momentum Works 2024)", url: "https://news.tuoitre.vn/shopeefood-tops-vietnams-online-food-delivery-orders-in-survey-grab-leads-by-market-share-103250709133722885.htm" },
  wallet: { label: "Vietstock, 전자지갑 시장 (설문 기반, 연도·방법별 수치 상이)", url: "https://en.vietstock.vn/2024/08/e-wallet-players-look-to-take-hold-of-market-gaps-37-577397.htm" },
  antin: { label: "한국경제, 안틴팟 (2024.03)", url: "https://www.hankyung.com/amp/2024030734535" },
  dongwha: { label: "딜사이트, 동화약품 남부 약국체인 지분 인수 (2023.08)", url: "https://dealsite.co.kr/articles/108073" },
  newsis: { label: "뉴시스, K뷰티 현지 진열 현황 (2025.11)", url: "https://www.newsis.com/view/NISX20251105_0003391570" },
  loctroi: { label: "Bizhub, 록쩌이 글로벌 농자재 공급사 계약", url: "https://bizhub.vietnamnews.vn/loc-troi-inks-deal-with-global-agricultural-materials-suppliers-banks-post331493.html" },
  loctroi2017: { label: "CTS 보고서, 록쩌이 점유율 19.2% (2017년, 오래된 자료)", url: "https://www.cts.vn/wp-content/uploads/migrate/2017/07/24/ltg-bao-cao-ngan.pdf" },
  loctroiHQ: { label: "CB Insights, 록쩌이(구 An Giang Plant Protection) 롱쑤옌 본사", url: "https://www.cbinsights.com/company/an-giang-plant-protection/alternatives-competitors" },
  msm: { label: "MarketsandMarkets, 베트남 농약 시장 주요 기업 (일반 농약 기준)", url: "https://vapt.marketsandmarkets.com/Market-Reports/vietnamese-pesticide-market-18719699.html" },
  bioMkt: { label: "Mordor Intelligence, 베트남 생물농약 시장", url: "https://www.mordorintelligence.kr/industry-reports/vietnam-biopesticides-market" },
  bioMkt2: { label: "농업환경 신문, 생물농약 시장 (식물보호국 인용 2019년 3,070만 달러)", url: "https://nongnghiepmoitruong.vn/thoi-cua-thuoc-bao-ve-sinh-hoc-d305995.html" },
  bioPlayers: { label: "IMARC, 베트남 생물농약 시장", url: "https://imarcgroup.com/vietnam-biopesticides-market" },
  mekong: { label: "Viet Nam News, 메콩델타 농약 사용 실태", url: "https://vietnamnews.vn/environment/1020324/the-use-of-pesticide-in-mekong-delta-remains-high.html" },
  south70: { label: "데일리벳, 크로엔리서치 보도 (남부 농약 70%)", url: "https://www.dailyvet.co.kr/?p=48338" },
  ppd: { label: "농업환경부 2026년 제28호 통칙 (허가 농약 목록 개정)", url: "https://ppd.gov.vn/FileUpload/Documents/Thuoc%20BVTV/26.07.03_TT%2028-2026%20DM%20thuoc%20BVTV_260701151148.pdf" },
  ppdNews: { label: "인민대표 신문, 생물농약 30종 추가 (2026.07)", url: "https://daibieunhandan.vn/danh-muc-thuoc-bao-ve-thuc-vat-co-them-nhieu-thuoc-sinh-hoc-10422507.html" },
  kotraFert: { label: "KOTRA 호치민무역관, 베트남 복합비료 시장동향 (2026-07-07)", url: "https://dream.kotra.or.kr/user/extra/kotranews/bbs/linkView/jsp/Page.do?dataIdx=242559" },
  kotraFair: { label: "한국 농기자재 베트남 농업박람회 성과 보도 (2026.06)", url: "https://sateconomy.co.kr/news/view/1065575073989099" },
  semi1: { label: "IBS Electronics, 베트남 반도체 진출 기업", url: "https://ibselectronics.com/resources/news/global-giants-flock-to-vietnam-the-race-heats-up-for-chip-supremacy" },
  semi2: { label: "Tuoi Tre, 비엣텔 반도체 (2024.04)", url: "https://tuoitrenews.vn/news/business/20240410/vietnam-s-viettel-to-develop-semiconductor-industry-prime-minister-says/79275.html" },
  semi3: { label: "Notebookcheck, 베트남 반도체 투자", url: "https://www.notebookcheck.net/Vietnam-s-semiconductor-push-draws-2-5-billion-in-major-chipmaker-investments.917147.0.html" },
  vines: { label: "VinFast, 하띤 붕앙 배터리 공장 착공", url: "https://vinfastauto.com/vn_en/vingroup-starts-construction-on-ev-battery-manufacturing-factory-in-the-vung-ang-economic-zone-ha-tinh" },
  vines2: { label: "CleanTechnica, 빈그룹 제2 배터리 공장 (2023)", url: "https://cleantechnica.com/2023/10/16/vingroup-invests-in-second-battery-factory-as-vingroup-chief-turns-over-his-shares-in-vines/" },
  hueBat: { label: "VnEconomy, 후에 배터리 단지 (LG에너지솔루션 MOU)", url: "https://en.vneconomy.vn/hue-city-to-become-home-to-vietnams-top-modern-battery-complex.htm" },
  nuclear: { label: "World Nuclear News, 닌투언 원전 정부간 협정 (2026.03)", url: "https://www.world-nuclear-news.org/articles/vietnam-russia-intergovernmental-agreement-on-new-nuclear" },
  h2: { label: "Viet Nam News, PV GAS 그린수소 파일럿", url: "https://vietnamnews.vn/economy/1690540/pv-gas-to-pilot-small-scale-green-hydrogen-production-and-supply.html" },
  h2b: { label: "H2 Bulletin, HDF Energy–PTSC 협력", url: "https://h2bulletin.com/?p=15086" },
  pharma: { label: "VietnamCredit, 베트남 제약사 목록", url: "https://vietnamcredit.com.vn/news/pharmaceutical-companies-in-vietnam-list_14484" },
  imex: { label: "Imexpharm 공식 사이트 (공장 소재지)", url: "https://www.imexpharm.com/en-US/about-us/potential/distribution-system/domestic-1" },
  cyber: { label: "Designveloper 목록 (업체 작성 자료, 순위 아님)", url: "https://www.designveloper.com/blog/cybersecurity-consulting-companies-in-vietnam/" },
  ai: { label: "B-Company, 베트남 AI 현황 2025", url: "https://b-company.jp/zh/?p=23243" },
  fiveG: { label: "Viet Nam News, 비엣텔 5G–페가트론 스마트팩토리(하이퐁)", url: "https://vietnamnews.vn/bizhub/1551449/viettel-s-5g-trial-successfully-tested-at-pegatron-s-smart-factory-in-hai-phong.html" },
  smartf: { label: "Viet Nam News, 스마트 제조 초기 단계 (VINASA 조사)", url: "https://vietnamnews.vn/economy/1690005/smart-manufacturing-still-in-early-stages.html" },
  sdi: { label: "Vietnam Energy, EVN–삼성SDI 에너지저장 협력 논의", url: "https://vietnamenergy.vn/evn-and-samsung-sdi-vietnam-discuss-energy-storage-cooperation-opportunities-35492.html" },
  vinashin: { label: "GlobalSecurity, 베트남 조선업 (자료 오래됨)", url: "https://www.globalsecurity.org/military/world/vietnam/shipbuilding.htm" },
  herb: { label: "GII, 베트남 제초제 시장 요약", url: "https://gii.tw/report/moi1684006-vietnam-herbicide-market-share-analysis-industry.html" },
  syngenta: { label: "VietTimes, 록쩌이–신젠타 협력 종료", url: "https://viettimes.vn/loc-troi-dang-sau-su-cham-dut-voi-syngenta-va-mo-hinh-nha-may-1-trieu-ha-san-xuat-just-in-time-post152632.html" },
  sunCare: { label: "Credence Research·Ken Research 선케어 시장 보고서 (두 보고서의 지역 비중이 서로 다름, 어느 쪽 수치인지 원문 확인 필요. 두 번째: kenresearch.com/industry-reports/vietnam-sun-care-market.md)", url: "https://www.credenceresearch.com/report/vietnam-sun-care-cosmetics-market" },
  beautyGrowth: { label: "The Investor, 베트남 뷰티·퍼스널케어 소매 시장 2025 (칸타 인용)", url: "https://theinvestor.vn/vietnams-retail-beauty-personal-care-market-expands-30-in-2025-amid-intense-competition-d18652.html" },
  worldpanel: { label: "Worldpanel by Numerator, 베트남 FMCG 전망 2026", url: "https://worldpanelbynumerator.com/insights/vietnam-fmcg-outlook-2026" },
  nielsen: { label: "NielsenIQ, 베트남 소비자 분석 2025", url: "https://nielseniq.com/global/en/insights/analysis/2025/from-tariffs-to-opportunity/" },
  pesticideStudy: { label: "Measuring pesticide overuse: Evidence from Vietnamese rice and fruit farms (농가 조사 논문)", url: "https://ageconsearch.umn.edu/record/343055/files/Measuring%20pesticide%20overuse.pdf" },
  ship: { label: "Motorship, 현대비나신 조선소 (칸호아)", url: "https://motorship.com/hyundai-vinashin-launches-first-ship/390003.article" }
};

// ---------- 34개 성·시 (2025년 7월 개편 후) ----------
// pop: 인구(명), area: 면적(km²) → SRC.wiki / g: 2025 GRDP 성장률(%), rg: 순위 / c: 2025 성장 기여도(%), rc: 순위 → SRC.nso
// members: 지도에 쓰는 개편 전 성·시 코드(GADM) / old: 통합된 구 지역
const UNITS = [
  { id: "CB", ko: "까오방", vi: "Cao Bằng", sub: "북부산악", pop: 573119, area: 6700, g: 7.22, rg: 27, c: 0.17, rc: 34, members: ["VN.CB"], old: "" },
  { id: "LS", ko: "랑선", vi: "Lạng Sơn", sub: "북부산악", pop: 881384, area: 8310, g: 8.06, rg: 18, c: 0.37, rc: 31, members: ["VN.LS"], old: "" },
  { id: "PT", ko: "푸토", vi: "Phú Thọ", sub: "북부산악", pop: 4022638, area: 9361, g: 10.52, rg: 4, c: 3.82, rc: 7, members: ["VN.PT", "VN.VC", "VN.HO"], old: "푸토·빈푹·호아빈" },
  { id: "TY", ko: "타이응우옌", vi: "Thái Nguyên", sub: "북부산악", pop: 1799489, area: 8376, g: 6.33, rg: 33, c: 1.05, rc: 24, members: ["VN.TY", "VN.BK"], old: "타이응우옌·박깐" },
  { id: "TQ", ko: "뚜옌꽝", vi: "Tuyên Quang", sub: "북부산악", pop: 1865270, area: 13796, g: 6.40, rg: 32, c: 0.50, rc: 30, members: ["VN.TQ", "VN.HG"], old: "뚜옌꽝·하장" },
  { id: "LO", ko: "라오까이", vi: "Lào Cai", sub: "북부산악", pop: 1778785, area: 13257, g: 8.14, rg: 17, c: 0.92, rc: 26, members: ["VN.LO", "VN.YB"], old: "라오까이·옌바이" },
  { id: "DB", ko: "디엔비엔", vi: "Điện Biên", sub: "북부산악", pop: 673091, area: 9540, g: 7.34, rg: 24, c: 0.22, rc: 32, members: ["VN.DB"], old: "" },
  { id: "LI", ko: "라이쩌우", vi: "Lai Châu", sub: "북부산악", pop: 512601, area: 9069, g: 7.52, rg: 22, c: 0.21, rc: 33, members: ["VN.LI"], old: "" },
  { id: "SL", ko: "선라", vi: "Sơn La", sub: "북부산악", pop: 1404587, area: 14110, g: 8.03, rg: 19, c: 0.53, rc: 29, members: ["VN.SL"], old: "" },
  { id: "BN", ko: "박닌", vi: "Bắc Ninh", sub: "홍강델타", pop: 3619433, area: 4719, g: 10.27, rg: 5, c: 5.32, rc: 5, members: ["VN.BN", "VN.BG"], old: "박닌·박장" },
  { id: "HY", ko: "흥옌", vi: "Hưng Yên", sub: "홍강델타", pop: 3567943, area: 2515, g: 8.78, rg: 11, c: 2.43, rc: 11, members: ["VN.HY", "VN.TB"], old: "흥옌·타이빈" },
  { id: "NB", ko: "닌빈", vi: "Ninh Bình", sub: "홍강델타", pop: 4412464, area: 3943, g: 10.65, rg: 3, c: 3.28, rc: 8, members: ["VN.NB", "VN.HM", "VN.ND"], old: "닌빈·하남·남딘" },
  { id: "HI", ko: "하노이", vi: "Hà Nội", sub: "홍강델타", pop: 8807523, area: 3360, g: 8.16, rg: 16, c: 12.94, rc: 2, members: ["VN.HI"], old: "" },
  { id: "HP", ko: "하이퐁", vi: "Hải Phòng", sub: "홍강델타", pop: 4664124, area: 3195, g: 11.81, rg: 2, c: 8.58, rc: 3, members: ["VN.HP", "VN.HD"], old: "하이퐁·하이즈엉" },
  { id: "QN", ko: "꽝닌", vi: "Quảng Ninh", sub: "홍강델타", pop: 1497477, area: 6208, g: 11.89, rg: 1, c: 3.86, rc: 6, members: ["VN.QN"], old: "" },
  { id: "HT", ko: "하띤", vi: "Hà Tĩnh", sub: "북중부", pop: 1622901, area: 5994, g: 8.78, rg: 10, c: 0.97, rc: 25, members: ["VN.HT"], old: "" },
  { id: "NA", ko: "응에안", vi: "Nghệ An", sub: "북중부", pop: 3831694, area: 16486, g: 8.44, rg: 13, c: 1.71, rc: 16, members: ["VN.NA"], old: "" },
  { id: "QT", ko: "꽝찌", vi: "Quảng Trị", sub: "북중부", pop: 1870845, area: 12700, g: 8.00, rg: 20, c: 0.82, rc: 27, members: ["VN.QT", "VN.QB"], old: "꽝찌·꽝빈" },
  { id: "TH", ko: "타인호아", vi: "Thanh Hóa", sub: "북중부", pop: 4324783, area: 11115, g: 8.27, rg: 15, c: 2.33, rc: 12, members: ["VN.TH"], old: "" },
  { id: "TT", ko: "후에", vi: "Huế", sub: "북중부", pop: 1432986, area: 4947, g: 8.50, rg: 12, c: 0.64, rc: 28, members: ["VN.TT"], old: "" },
  { id: "DC", ko: "닥락", vi: "Đắk Lắk", sub: "중부고원", pop: 3346853, area: 18096, g: 6.68, rg: 30, c: 1.16, rc: 22, members: ["VN.DC", "VN.PY"], old: "닥락·푸옌" },
  { id: "GL", ko: "자라이", vi: "Gia Lai", sub: "중부고원", pop: 3583693, area: 21577, g: 7.20, rg: 28, c: 1.49, rc: 19, members: ["VN.GL", "VN.BD"], old: "자라이·빈딘" },
  { id: "LD", ko: "럼동", vi: "Lâm Đồng", sub: "중부고원", pop: 3872999, area: 24233, g: 6.42, rg: 31, c: 1.66, rc: 17, members: ["VN.LD", "VN.DO", "VN.BU"], old: "럼동·닥농·빈투언" },
  { id: "KH", ko: "칸호아", vi: "Khánh Hòa", sub: "남중부해안", pop: 2243554, area: 8556, g: 7.11, rg: 29, c: 1.20, rc: 21, members: ["VN.KH", "VN.NT"], old: "칸호아·닌투언" },
  { id: "QG", ko: "꽝응아이", vi: "Quảng Ngãi", sub: "남중부해안", pop: 2161755, area: 14833, g: 10.02, rg: 6, c: 1.53, rc: 18, members: ["VN.QG", "VN.KT"], old: "꽝응아이·꼰뚬" },
  { id: "DA", ko: "다낭", vi: "Đà Nẵng", sub: "남중부해안", pop: 3065628, area: 11833, g: 9.18, rg: 9, c: 2.52, rc: 10, members: ["VN.DA", "VN.QM"], old: "다낭·꽝남" },
  { id: "DN", ko: "동나이", vi: "Đồng Nai", sub: "남동부", pop: 4491408, area: 12737, g: 9.63, rg: 7, c: 5.49, rc: 4, members: ["VN.DN", "VN.BP"], old: "동나이·빈프억" },
  { id: "TN", ko: "떠이닌", vi: "Tây Ninh", sub: "남동부", pop: 3254170, area: 8537, g: 9.52, rg: 8, c: 2.80, rc: 9, members: ["VN.TN", "VN.LA"], old: "떠이닌·롱안" },
  { id: "HC", ko: "호찌민", vi: "Hồ Chí Minh", sub: "남동부", pop: 14002598, area: 6773, g: 7.53, rg: 21, c: 23.11, rc: 1, members: ["VN.HC", "VN.BI", "VN.BV"], old: "호찌민·빈즈엉·바리어붕따우" },
  { id: "AG", ko: "안장", vi: "An Giang", sub: "메콩델타", pop: 4952238, area: 9889, g: 8.39, rg: 14, c: 2.17, rc: 13, members: ["VN.AG", "VN.KG"], old: "안장·끼엔장" },
  { id: "CM", ko: "까마우", vi: "Cà Mau", sub: "메콩델타", pop: 2606672, area: 7942, g: 7.23, rg: 26, c: 1.11, rc: 23, members: ["VN.CM", "VN.BL"], old: "까마우·박리에우" },
  { id: "DT", ko: "동탑", vi: "Đồng Tháp", sub: "메콩델타", pop: 4370046, area: 5939, g: 7.38, rg: 23, c: 1.83, rc: 15, members: ["VN.DT", "VN.TG"], old: "동탑·띠엔장" },
  { id: "VL", ko: "빈롱", vi: "Vĩnh Long", sub: "메콩델타", pop: 4257581, area: 6296, g: 5.84, rg: 34, c: 1.37, rc: 20, members: ["VN.VL", "VN.BR", "VN.TV"], old: "빈롱·벤째·짜빈" },
  { id: "CN", ko: "껀터", vi: "Cần Thơ", sub: "메콩델타", pop: 4199824, area: 6361, g: 7.23, rg: 25, c: 1.90, rc: 14, members: ["VN.CN", "VN.ST", "VN.HU"], old: "껀터·속짱·하우장" }
];

// ---------- 분류 ----------
// proxy: 'consumer' | 'industry' | null  (지도 색 '분류별 대리 지표' 계산 방식)
const GROUPS = [
  { id: "b2c", label: "소비재·서비스 (B2C)" },
  { id: "b2b", label: "12대 국가전략기술 (B2B)" },
  { id: "agri", label: "농업·친환경" }
];

const CATEGORIES = [
  { id: "cosmetics", group: "b2c", label: "화장품", proxy: "consumer" },
  { id: "health", group: "b2c", label: "건강기능식품", proxy: "consumer" },
  { id: "home", group: "b2c", label: "방향제·생활용품", proxy: "consumer" },
  { id: "food", group: "b2c", label: "식음료", proxy: "consumer" },
  { id: "delivery", group: "b2c", label: "배달·O2O 서비스", proxy: "consumer" },
  { id: "fintech", group: "b2c", label: "핀테크·간편결제", proxy: "consumer" },
  { id: "semi", group: "b2b", label: "반도체·디스플레이", proxy: "industry" },
  { id: "battery", group: "b2b", label: "이차전지", proxy: "industry" },
  { id: "mobility", group: "b2b", label: "첨단모빌리티", proxy: "industry" },
  { id: "nuclear", group: "b2b", label: "차세대원전", proxy: "industry" },
  { id: "bio", group: "b2b", label: "첨단바이오", proxy: "industry" },
  { id: "aero", group: "b2b", label: "우주항공·해양", proxy: "industry" },
  { id: "hydrogen", group: "b2b", label: "수소", proxy: "industry" },
  { id: "cyber", group: "b2b", label: "사이버보안", proxy: "industry" },
  { id: "ai", group: "b2b", label: "인공지능", proxy: "industry" },
  { id: "comm", group: "b2b", label: "차세대통신", proxy: "industry" },
  { id: "robot", group: "b2b", label: "첨단로봇·제조", proxy: "industry" },
  { id: "quantum", group: "b2b", label: "양자", proxy: "industry" },
  { id: "ecoagri", group: "agri", label: "친환경 농약·농자재", proxy: null },
  { id: "fert", group: "agri", label: "비료·토양 개량", proxy: null },
  { id: "smartfarm", group: "agri", label: "스마트팜·농업 기술", proxy: null }
];

// ---------- 산업 → 제품·서비스 (드롭다운 2단계) ----------
// 12대 국가전략기술은 산업 하나가 곧 제품군 하나라서 세부 제품 구분 자료가 없습니다.
const INDUSTRIES = [
  { id: "beauty", label: "뷰티·건강", group: "b2c", products: ["cosmetics", "health"] },
  { id: "life", label: "생활·식음료", group: "b2c", products: ["home", "food"] },
  { id: "digital", label: "디지털 서비스", group: "b2c", products: ["delivery", "fintech"] },
  ...CATEGORIES.filter((c) => c.group === "b2b").map((c) => ({ id: c.id, label: c.label, group: "b2b", products: [c.id] })),
  { id: "agri", label: "농업·친환경", group: "agri", products: ["ecoagri", "fert", "smartfarm"] }
];

// ---------- 분류별 시장 자료 (전국 단위) ----------
// facts: 시장 구조·규모 / sellers: 주요 판매사·기업 (name, note, src)
const MARKET = {
  cosmetics: {
    facts: [
      { t: "뷰티 온라인 거래: 2025년 4분기 틱톡샵 약 50%, 쇼피 49%, 라자다 1~2%", src: "ecom" },
      { t: "유통 구조: 대형마트·체인 약국이 지방으로 확대되며 표준 채널로 이동 중 (보도)", src: "dongwha" },
      { t: "선케어 지역별 매출 비중은 보고서마다 다름: 북부 약 38%(2025) 주장 vs 호찌민·남동부 약 42%, 하노이·홍강델타 약 28% 주장. 추정치이며 방법이 불명확해 어느 쪽이 맞는지 판단할 수 없음", src: "sunCare" },
      { t: "퍼스널케어 소비는 FMCG 중 가장 빠르게 성장(연 약 12%, 칸타 인용)", src: "beautyGrowth" },
      { t: "FMCG 전체 기준 2025년 가계 소비량은 도시·농촌 모두 감소했고 농촌이 더 크게 줄었으나, 뷰티·헬스·셀프케어는 상대적으로 선방", src: "worldpanel" },
      { t: "유통 특성: 북·중부는 유통의 깊이, 남부는 유통의 폭이 더 효과적이라는 분석 (FMCG 전반)", src: "nielsen" }
    ],
    sellers: [
      { n: "틱톡샵 (TikTok Shop)", d: "뷰티 온라인 약 50% (2025 Q4)", src: "ecom" },
      { n: "쇼피 (Shopee)", d: "뷰티 온라인 49% (2025 Q4)", src: "ecom" },
      { n: "안틴팟 (An Tin Phat)", d: "하노이 본사. 한국 건기식·화장품을 수입해 호찌민·다낭 등 전국 유통", src: "antin" },
      { n: "남부 약국체인 (동화약품 지분 인수)", d: "남부 140여 개 약국 운영", src: "dongwha" },
      { n: "이니스프리·토리든·라운드랩 등 한국 브랜드", d: "현지 H&B 매장 마스크팩 진열 확인 (브랜드 점유율은 아님)", src: "newsis" }
    ]
  },
  health: {
    facts: [{ t: "한국 건기식 유통의 한 축: 안틴팟이 하노이 본사에서 전국 유통", src: "antin" }],
    sellers: [
      { n: "안틴팟 (An Tin Phat)", d: "하노이 본사. 한국 건기식·화장품 수입 유통", src: "antin" },
      { n: "남부 약국체인 (동화약품 지분 인수)", d: "남부 140여 개 약국", src: "dongwha" },
      { n: "쇼피·틱톡샵", d: "온라인 4대 플랫폼 중 양대 채널 (2025 Q3 쇼피 56%, 틱톡샵 41%)", src: "ecom" }
    ]
  },
  home: {
    facts: [{ t: "온라인 4대 플랫폼 거래액 약 116억 달러 (2025년 1~9월, +34.4%)", src: "ecom2" }],
    sellers: [
      { n: "쇼피 (Shopee)", d: "전체 온라인 56% (2025 Q3)", src: "ecom" },
      { n: "틱톡샵 (TikTok Shop)", d: "전체 온라인 41% (2025 Q3)", src: "ecom" }
    ]
  },
  food: {
    facts: [{ t: "온라인 4대 플랫폼 거래액 약 116억 달러 (2025년 1~9월, +34.4%)", src: "ecom2" }],
    sellers: [
      { n: "쇼피푸드·그랩푸드", d: "음식 배달 양대 채널 (배달·O2O 분류 참조)", src: "food" },
      { n: "쇼피·틱톡샵", d: "온라인 양대 채널", src: "ecom" }
    ]
  },
  delivery: {
    facts: [
      { t: "주문 기준(2025.4, NielsenIQ): 쇼피푸드 56%, 그랩푸드 36%, 비푸드 8%", src: "food" },
      { t: "매출 기준(2024, Momentum Works): 그랩 48%, 쇼피푸드 47%, 비 4%", src: "food" },
      { t: "도시별: 하노이는 쇼피푸드 56%, 호찌민은 그랩푸드 약 50% 우세 (보도)", src: "food" }
    ],
    sellers: [
      { n: "쇼피푸드 (ShopeeFood)", d: "주문 기준 1위 (2025.4)", src: "food" },
      { n: "그랩푸드 (GrabFood)", d: "매출 기준 1위 (2024)", src: "food" },
      { n: "비푸드 (BeFood)", d: "4~8%", src: "food" }
    ]
  },
  fintech: {
    facts: [
      { t: "모모(MoMo)가 전자지갑 1위, 잘로페이 2위로 일관되게 언급 (설문·연도별 수치 상이)", src: "wallet" }
    ],
    sellers: [
      { n: "모모 (MoMo)", d: "전자지갑 1위", src: "wallet" },
      { n: "잘로페이 (ZaloPay)", d: "2위권", src: "wallet" },
      { n: "쇼피페이·비엣텔페이 (ViettelPay)", d: "3위권 경쟁", src: "wallet" },
      { n: "VNPay", d: "가맹점 결제망에 강점 (보도)", src: "wallet" }
    ]
  },
  semi: {
    facts: [
      { t: "후공정(조립·테스트·패키징) 중심 외국계 공장 위주, 현지 기업은 설계·제조로 진출 시작", src: "semi1" },
      { t: "정부 목표: 2030년까지 첨단 테스트·패키징 공장 10개, 반도체 인력 5만 명 양성", src: "semi1" }
    ],
    sellers: [
      { n: "암코 테크놀로지 (Amkor)", d: "박닌에 2035년까지 최대 16억 달러 투자 계획", src: "semi3" },
      { n: "하나마이크론 (Hana Micron)", d: "박장(현 박닌) 패키징 공장, 레거시 메모리 중심", src: "semi1" },
      { n: "삼성", d: "타이응우옌에서 반도체 부품 양산 준비 보도, 삼성전기는 기판 생산", src: "semi1" },
      { n: "비엣텔 (Viettel)", d: "하노이 호아락 하이테크파크 32nm 공장 착공 보도, 시험 생산 2028년 예정", src: "semi2" },
      { n: "FPT", d: "하노이 인근 테스트 공장 계획 (약 3,000만 달러)", src: "semi1" },
      { n: "시놉시스·마벨·르네사스", d: "호찌민 설계센터", src: "semi1" }
    ]
  },
  battery: {
    facts: [{ t: "하띤 붕앙 경제구역에 빈그룹 배터리 공장 2곳 (VinES, 고션 합작)", src: "vines2" }],
    sellers: [
      { n: "VinES / 빈패스트", d: "하띤 붕앙 배터리 공장. 2023년 빈패스트가 VinES 자산 인수", src: "vines" },
      { n: "고션(Gotion)–빈그룹 합작", d: "하띤 LFP 셀 공장, 연 5GWh 계획 (가동 여부 미확인)", src: "vines2" },
      { n: "LG에너지솔루션–킴롱모터", d: "후에 배터리 단지 MOU, 2026년 초 가동 예정으로 보도 (LGES 직접 공장 여부 불명)", src: "hueBat" },
      { n: "삼성SDI", d: "ESS 분야 EVN과 협력 논의. EV 배터리 공장 위치는 확인 못함", src: "sdi" }
    ]
  },
  mobility: {
    facts: [{ t: "빈패스트가 하이퐁에 배터리 조립 공장 운영 (보도 사진 설명 근거, 상세 미확인)", src: "vines2" }],
    sellers: [
      { n: "빈패스트 (VinFast)", d: "하이퐁·하띤 거점", src: "vines2" }
    ]
  },
  nuclear: {
    facts: [{ t: "2026.03.23 러시아와 정부간 협정: VVER-1200 2기(2,400MW), 1호기 2031년 이전 가동 목표", src: "nuclear" }],
    sellers: [
      { n: "로자톰 (Rosatom, 러시아)", d: "닌투언1 원전 건설 협정. 부지는 현 칸호아", src: "nuclear" },
      { n: "EVN", d: "베트남 전력공사, 사업 주체", src: "nuclear" }
    ]
  },
  bio: {
    facts: [{ t: "제약 상위권: DHG파마, 트라파코, 비디파, 하떠이파마 (2022 순위)", src: "pharma" }],
    sellers: [
      { n: "DHG 파마 (DHG Pharma)", d: "껀터 본사, 매출 기준 최대 제약사", src: "pharma" },
      { n: "임엑스파마 (Imexpharm)", d: "동탑·호찌민·빈즈엉 공장, 전국 18개 영업지점", src: "imex" },
      { n: "트라파코 · 비디파(빈딘)", d: "상위 제약사", src: "pharma" },
      { n: "나노젠 (Nanogen)", d: "바이오 제약", src: "pharma" },
      { n: "빈메크·빈바이오케어 (빈그룹)", d: "병원·줄기세포 연구 / 제약 (소재지 미확인)", src: "pharma" }
    ]
  },
  aero: {
    facts: [{ t: "조선: 현대비나신(칸호아)은 현대미포가 지분 다수, 비나신 30%", src: "ship" }],
    sellers: [
      { n: "현대비나신 조선소 (Hyundai Vinashin)", d: "칸호아 소재. 벌크선·탱커·컨테이너선 수리·개조", src: "ship" },
      { n: "비나신 (Vinashin)", d: "남찌에우·하롱·중부 둥꽛 조선소 (자료 오래됨)", src: "vinashin" }
    ],
    gap: "항공우주 분야 기업 자료는 확인하지 못했습니다."
  },
  hydrogen: {
    facts: [{ t: "PV GAS가 동남부 산업·운송용 소규모 그린수소 파일럿 시행 중 (2024.12 기준)", src: "h2" }],
    sellers: [
      { n: "PV GAS (페트로베트남 가스)", d: "그린수소 파일럿, 암모니아·메탄올 등 파생품 검토", src: "h2" },
      { n: "PTSC × HDF Energy", d: "수소 발전소 공동 개발 MOU", src: "h2b" }
    ]
  },
  cyber: {
    facts: [{ t: "객관적 점유율 자료 없음. 아래는 업체 작성 목록에 근거한 이름이며 순위가 아닙니다.", src: "cyber" }],
    sellers: [
      { n: "비엣텔 사이버시큐리티 (VCS)", d: "가장 큰 존재감으로 언급", src: "cyber" },
      { n: "CMC 사이버시큐리티", d: "2023년 정보보안 상위 10대 기업 언급", src: "cyber" },
      { n: "FPT IS Security", d: "FPT 보안 자회사", src: "cyber" },
      { n: "Bkav · CyStack · Verichains · VSEC", d: "현지 보안 기업", src: "cyber" }
    ]
  },
  ai: {
    facts: [{ t: "FPT는 AI를 5대 전략 축으로 지정, 80개 이상 AI 솔루션", src: "ai" }],
    sellers: [
      { n: "FPT", d: "AI 솔루션 80개 이상", src: "ai" },
      { n: "VNPT", d: "자체 AI 모델 100개 이상, 생체인증 BioID", src: "ai" },
      { n: "VNG (잘로 AI) · CMC", d: "소비자·기업 AI", src: "ai" }
    ]
  },
  comm: {
    facts: [{ t: "비엣텔: 5G 기지국 6,500여 개 (2024.10), 통신 서비스와 장비 제조를 모두 수행", src: "fiveG" }],
    sellers: [
      { n: "비엣텔 (Viettel)", d: "하이퐁 페가트론 스마트팩토리 5G 전용망 (2023)", src: "fiveG" },
      { n: "VNPT · 모비폰 (MobiFone)", d: "국영 통신사", src: "smartf" }
    ]
  },
  robot: {
    facts: [{ t: "호찌민 산업단지 98개사 조사: 61%가 전부 수작업, 부분 자동화 25%, 스마트 기술 전무 25%", src: "smartf" }],
    sellers: [],
    gap: "로봇 제조사·통합업체 자료는 확인하지 못했습니다."
  },
  quantum: { facts: [], sellers: [], gap: "양자 분야 자료는 확인하지 못했습니다." },
  ecoagri: {
    facts: [
      { t: "메콩델타 평균 농약 사용 6.27kg/ha로 전국 평균보다 약 39.5% 높음", src: "mekong" },
      { t: "허가 농약 상품명 4,021건 중 메콩델타 소재 업체가 1,207건(31.2%) 보유 (등록 건수이며 판매량 아님)", src: "mekong" },
      { t: "보도: 전체 농약의 약 70%가 남부에서 살포 (크로엔리서치 인용, 원자료 미확인)", src: "south70" },
      { t: "농가 조사 연구: 쌀 농가가 농약 사용량의 약 63%를 차지하고, 농가당 지출은 과수 농가가 가장 큼. 쌀·과수 농가의 약 95%가 과다 사용했고, 메콩델타 쌀 농가의 과다 사용 수준이 다른 두 지역보다 높음", src: "pesticideStudy" },
      { t: "생물농약 시장 규모(Mordor): 2025년 약 1,695만 달러 → 2030년 약 2,631만 달러", src: "bioMkt" },
      { t: "같은 시장을 식물보호국 인용 현지 보도는 2019년 3,070만 달러, 2024년 6,570만 달러 예상으로 제시. 추정치가 서로 달라 직접 비교 불가", src: "bioMkt2" },
      { t: "2026년 개정 목록에 생물농약 30종 추가 (정확한 제품·업체는 공식 목록 PDF 확인)", src: "ppdNews" }
    ],
    sellers: [
      { n: "록쩌이 (Lộc Trời)", d: "안장 롱쑤옌 본사. 현지 최대 농약 업체 (점유율 19.2%는 2017년 자료)", src: "loctroi2017" },
      { n: "코르테바·바이엘·UPL·Map Pacific", d: "록쩌이와 공급 계약 체결 (연도 미확인)", src: "loctroi" },
      { n: "신젠타 · 누팜 · UPL", d: "제초제 주요 기업 (점유율 없음)", src: "herb" },
      { n: "신젠타–록쩌이 협력", d: "2021년 종료. 신젠타 유통은 록쩌이 농약 매출의 약 30%였음", src: "syngenta" },
      { n: "하롱 아그로켐 (Ha Long Agrochem)", d: "2008년 호찌민 설립, 유기비료·농약", src: "bioPlayers" },
      { n: "탄탄바이오켐 · 골든라이스 · ADC · 사이공식물보호 · 흡찌 · 푸농", d: "현지 농약 기업 (일반 농약 기준, 생물농약 전용 아님)", src: "msm" }
    ]
  },
  fert: {
    facts: [
      { t: "전체 비료 시장 2026년 약 38.5억 달러 전망 (Mordor 인용, NPK 단독 수치 아님)", src: "kotraFert" },
      { t: "2025년 비료 수입 1위 러시아 1억 5,555만 달러, 한국 3위 2,153만 달러", src: "kotraFert" },
      { t: "소농은 지역 딜러망에 크게 의존, 벼가 비료 소비의 큰 비중", src: "kotraFert" }
    ],
    sellers: [
      { n: "PVFCCo (푸미 브랜드)", d: "국영, 내수 선두", src: "kotraFert" },
      { n: "비나켐 (Vinachem)", d: "국영, 내수 선두", src: "kotraFert" },
      { n: "바코코 (Baconco)", d: "민간, 작물별 NPK·유기·미생물 비료", src: "kotraFert" },
      { n: "KVF (한-베 비료 합작)", d: "2024년 PVCFC가 인수", src: "kotraFert" },
      { n: "야라·유로켐·킹엔타", d: "노르웨이·러시아·중국계 외국 기업", src: "kotraFert" }
    ]
  },
  smartfarm: {
    facts: [
      { t: "한국 농기자재 한국관 수출 상담 790만 달러, 계약·협약 61만 달러 (호티앤애그리 2026, 호찌민)", src: "kotraFair" }
    ],
    sellers: [],
    gap: "스마트팜·농업 기술 판매사 자료는 확인하지 못했습니다."
  }
};

// ---------- 입지·지역 연결 자료 (성·시별) ----------
// cat: 분류 id 또는 그룹 id('b2b')
const SITES = {
  HC: [
    { cat: "b2b", t: "2025년 FDI 등록자본 71억 달러, 전국 1위 (구 빈즈엉·바리어붕따우 합산 포함, 전년과 직접 비교 불가)", src: "fdi" },
    { cat: "hydrogen", t: "PV GAS 그린수소 파일럿 (동남부 대상, 티바이 항만 단지는 구 바리어붕따우)", src: "h2" },
    { cat: "semi", t: "시놉시스·마벨 설계센터, 르네사스 2004년부터 설계센터", src: "semi1" },
    { cat: "bio", t: "임엑스파마 공장 일부 (호찌민·빈즈엉)", src: "imex" },
    { cat: "ecoagri", t: "하롱 아그로켐 (2008년 호찌민 설립)", src: "bioPlayers" },
    { cat: "delivery", t: "그랩푸드 약 50% 우세 (보도)", src: "food" }
  ],
  BN: [
    { cat: "b2b", t: "2025년 FDI 등록자본 약 57억 달러, 전국 2위", src: "fdi" },
    { cat: "semi", t: "암코 최대 16억 달러 투자 계획 / 하나마이크론 (구 박장) 패키징 공장", src: "semi3" }
  ],
  HI: [
    { cat: "b2b", t: "2025년 FDI 44.4억 달러, 전국 3위, 전년 대비 105.3% 증가", src: "fdi" },
    { cat: "semi", t: "비엣텔 호아락 반도체 공장 착공 보도, FPT 테스트 공장 계획", src: "semi2" },
    { cat: "cosmetics", t: "안틴팟 본사 (한국 화장품·건기식 유통)", src: "antin" },
    { cat: "health", t: "안틴팟 본사 (한국 건기식 유통)", src: "antin" },
    { cat: "bio", t: "빈메크 본사 (줄기세포·암 연구)", src: "pharma" },
    { cat: "delivery", t: "쇼피푸드 56% 우세 (보도)", src: "food" }
  ],
  TY: [{ cat: "semi", t: "삼성 반도체 부품 양산 준비 보도", src: "semi1" }],
  HT: [
    { cat: "battery", t: "빈그룹 VinES 배터리 공장 (붕앙 경제구역) + 고션 합작 LFP 셀 공장", src: "vines2" }
  ],
  HP: [
    { cat: "mobility", t: "빈패스트 배터리 조립 공장 (보도 사진 설명 근거)", src: "vines2" },
    { cat: "comm", t: "비엣텔 5G 전용망, 페가트론 스마트팩토리", src: "fiveG" }
  ],
  TT: [{ cat: "battery", t: "LG에너지솔루션–킴롱모터 배터리 단지 MOU (2026년 초 가동 예정으로 보도)", src: "hueBat" }],
  KH: [
    { cat: "nuclear", t: "닌투언1·2 원전 부지 (구 닌투언, 칸호아에 통합)", src: "nuclear" },
    { cat: "aero", t: "현대비나신 조선소", src: "ship" }
  ],
  DN: [{ cat: "b2b", t: "산업단지 31개 가동, 전국 최다 (2023년 기준, 구 동나이)", src: "ipark" }],
  AG: [{ cat: "ecoagri", t: "록쩌이(Lộc Trời) 본사 (롱쑤옌)", src: "loctroiHQ" }],
  CN: [{ cat: "bio", t: "DHG 파마 본사", src: "pharma" }],
  DT: [{ cat: "bio", t: "임엑스파마 공장 (동탑)", src: "imex" }]
};

// ---------- 품목 분류 (제품·서비스 드롭다운) ----------
// 품목 이름은 분류 체계로 정리한 것입니다. 품목별 판매사·시장 수치는 아직 없어서,
// 품목을 고르면 그 품목이 속한 분류(위 CATEGORIES)의 자료를 보여주고 그 사실을 화면에 표시합니다.
const ITEMS = {
  cosmetics: ["선케어(선크림)", "클렌징·세안", "토너·에센스", "세럼·앰플", "보습 크림", "마스크팩", "아이케어", "안티에이징", "더마(민감성) 스킨케어", "베이스 메이크업(쿠션·파운데이션)", "립 메이크업", "아이 메이크업", "네일", "헤어케어(샴푸·트리트먼트)", "염모제", "바디로션·바디워시", "핸드·풋케어", "향수·바디미스트", "남성 그루밍", "구강케어(치약)"],
  health: ["비타민·미네랄", "오메가3", "프로바이오틱스", "홍삼·인삼", "콜라겐·뷰티 이너푸드", "관절·뼈 건강", "눈 건강(루테인)", "간 건강", "면역 케어", "다이어트 보조제", "수면·스트레스", "단백질·스포츠 영양", "어린이 영양제", "시니어 영양제"],
  home: ["차량용 방향제", "실내 방향제·디퓨저", "세탁세제", "섬유유연제", "주방세제", "욕실 청소용품", "탈취·제습제", "살충·방충용품", "휴지·물티슈", "위생용품(생리대 등)", "주방용품", "수납·정리용품", "침구·홈패브릭", "소형 생활가전", "반려동물 용품"],
  food: ["라면·즉석면", "간편식·밀키트", "과자·스낵", "커피(원두·믹스)", "차·음료", "건강음료", "소스·조미료", "김치·반찬", "냉동식품", "유제품", "제과·제빵", "건강식·비건식품"],
  delivery: ["음식 배달", "식료품 퀵커머스", "택시·차량 호출", "오토바이 택시", "택배·물류 배송", "홈서비스 중개(청소·수리)", "숙박·여행 예약", "티켓·공연 예약", "뷰티·미용 예약", "병원·약국 예약"],
  fintech: ["간편결제·전자지갑", "QR 결제", "개인 간 송금", "후불결제(BNPL)", "소액 대출", "개인 자산관리", "투자 앱", "보험 중개", "가상계좌·B2B 결제", "해외송금"],
  semi: ["조립·패키징", "테스트·검사", "웨이퍼 소재", "포토레지스트", "가스·케미칼", "장비 부품", "후공정 장비", "반도체 설계(팹리스)", "메모리 반도체", "시스템 반도체", "전력 반도체", "센서·MEMS", "디스플레이 패널(OLED)", "디스플레이 소재", "인쇄회로기판(PCB)", "클린룸 설비", "세정·식각 장비", "검사 소프트웨어", "반도체 물류·보관", "인력 교육·훈련"],
  battery: ["셀 제조", "모듈·팩 조립", "양극재", "음극재", "전해액", "분리막", "배터리 관리 시스템(BMS)", "충·방전 장비", "에너지저장장치(ESS)", "전기이륜차 배터리", "배터리 재활용", "폐배터리 처리", "리튬 정제", "니켈·코발트 소재", "배터리 부품(캔·탭)", "전극 코팅 장비", "안전·화재 방지", "배터리 시험·인증", "충전기", "배터리 교체(스왑) 서비스"],
  mobility: ["전기자동차", "전기이륜차", "전기버스", "전기 택시·차량 호출", "충전 인프라", "급속 충전기", "차량용 반도체", "차량용 소프트웨어", "자율주행·ADAS", "차량 통신(V2X)", "모터·인버터", "차량 부품(샤시·시트)", "타이어", "경량 소재", "차량 정비·AS", "중고차 거래", "차량 보험", "차량 공유·렌탈", "물류 트럭 전동화", "드론·UAM"],
  nuclear: ["원자로 기자재", "증기발생기·열교환기", "펌프·밸브", "계측제어(I&C)", "핵연료", "방사성 폐기물 처리", "원전 해체", "안전 점검·검사", "엔지니어링 설계", "건설·시공", "특수 용접", "방사선 차폐 소재", "소형모듈원전(SMR)", "원전 인력 양성", "운영·정비(O&M)", "품질보증 인증", "부지 환경평가", "방사선 측정기기", "부품 공급망 관리", "방사선 응용(의료·산업)"],
  bio: ["의약품 위탁생산(CMO)", "제네릭 의약품", "바이오시밀러", "백신", "진단키트", "체외진단기기", "의료기기(영상·수술)", "소모성 의료용품", "임플란트", "세포·유전자 치료", "줄기세포", "바이오 소재·원료", "의약품 원료(API)", "임상시험 대행", "헬스케어 소프트웨어", "원격의료", "병원 설비", "동물용 의약품", "한방·생약 원료", "건강검진 서비스"],
  aero: ["선박 건조", "선박 수리·개조", "해양플랜트", "선박 엔진·부품", "조선 기자재", "항만 장비", "항공기 정비(MRO)", "항공 부품", "항공 물류", "위성 통신 장비", "위성 영상 서비스", "드론", "우주 부품", "해양 장비", "해상풍력 설치선", "선박 도장·소재", "선박 검사·인증", "항만 물류 시스템", "해양 관측·센서", "항공 교육·훈련"],
  hydrogen: ["수소 생산(수전해)", "그린수소", "수소 저장 탱크", "수소 운송(튜브트레일러)", "수소 충전소", "연료전지", "수소 연료전지차", "암모니아·메탄올 파생 연료", "수소 혼소 발전", "수소 배관·밸브", "수소 센서·안전", "수소 압축기", "촉매·분리막 소재", "수소 인증·표준", "수소 활용 제철", "수소 지게차·물류", "수소 발전소 설계(EPC)", "수소 시험·검사", "재생에너지 연계 수소", "탄소 포집·활용(CCUS)"],
  cyber: ["네트워크 보안", "방화벽", "엔드포인트 보안(백신)", "클라우드 보안", "금융 보안", "접근·인증관리(IAM)", "생체인증", "보안 관제(SOC)", "침투 테스트", "보안 컨설팅", "침해사고 대응", "데이터 암호화", "개인정보 보호", "이메일 보안", "웹 보안(WAF)", "사물인터넷(IoT) 보안", "블록체인 보안", "보안 교육·훈련", "위협 인텔리전스", "보안 인증 대행"],
  ai: ["챗봇·상담 자동화", "음성 인식", "번역·자연어 처리", "영상 분석", "얼굴·객체 인식", "수요 예측", "추천 시스템", "제조 품질 검사", "예지 정비", "문서 자동화(OCR)", "생성형 AI 서비스", "로봇 비전", "의료 영상 AI", "금융 AI(신용평가)", "농업 AI(병해충 진단)", "교육 AI", "데이터 라벨링", "AI 반도체", "AI 학습용 클라우드(GPU)", "AI 컨설팅·도입"],
  comm: ["5G 기지국 장비", "광케이블·통신 부품", "통신망 구축", "사설 5G 망", "IoT 연결", "데이터센터", "클라우드 인프라", "위성 통신", "와이파이 장비", "통신 단말(스마트폰)", "네트워크 소프트웨어", "해저 케이블", "통신 타워·철탑", "이동통신 서비스", "인터넷 서비스(FTTH)", "기업용 전용회선", "통신 보안 장비", "통신망 운영·관리", "스마트시티 통신", "6G 연구·표준"],
  robot: ["산업용 로봇", "협동 로봇", "물류 자동화(AGV·AMR)", "스마트팩토리 시스템", "공정 제어(PLC)", "머신비전", "로봇 그리퍼·부품", "감속기·모터", "용접 로봇", "도장 로봇", "조립 자동화 설비", "CNC·공작기계", "3D 프린팅", "서비스 로봇(서빙)", "청소 로봇", "농업 로봇", "의료·재활 로봇", "MES·생산관리 소프트웨어", "센서·계측기", "로봇 시스템 통합(SI)"],
  quantum: ["양자 컴퓨팅", "양자 시뮬레이션", "양자 암호 통신", "양자 난수 생성", "양자 센서", "양자 측정", "양자 소재", "극저온 장비", "양자 소프트웨어", "양자 알고리즘 연구", "양자 클라우드 서비스", "양자 내성 암호", "양자 교육·인력", "양자 통신망 시험", "양자 반도체", "광자 소자", "레이저·광학 부품", "양자 연구 협력", "양자 컨설팅", "양자 표준·인증"],
  ecoagri: ["미생물 제제(살균·살충)", "식물 추출 살충제", "식물 추출 살균제", "생물 농약(BT 등)", "천적 곤충", "페로몬 트랩", "유기농 자재", "토양 살균제(친환경)", "제초제(친환경)", "종자 코팅·처리제", "농약 보조제(전착제)", "유기농 인증 자재", "시설 원예 방제 자재", "수출용 저잔류 방제", "병해충 진단 서비스", "방제 드론 서비스", "방제 장비(분무기)", "농약 포장·용기", "농약 수거·처리", "농약 유통 딜러"],
  fert: ["유기질 비료", "퇴비", "액비", "복합비료(NPK)", "요소 비료", "인산·칼리 비료", "미량요소 비료", "토양 개량제", "바이오차(숯)", "석회·규산질", "미생물 비료", "지렁이 분변토", "상토·배지", "해조류 추출 비료", "아미노산 비료", "엽면시비제", "완효성 비료", "비료 살포 장비", "토양 분석 서비스", "비료 유통"],
  smartfarm: ["관개·점적 시스템", "토양 센서", "기상 센서", "온실 시설", "수직농장", "수경재배 시스템", "드론 촬영·방제", "농업 데이터 플랫폼", "환경 제어(온습도)", "LED 생육등", "자동 급이·급수", "수확 로봇", "농업 기계(트랙터)", "저온 저장·콜드체인", "농산물 선별기", "가축 사육 IoT", "양식 IoT(새우)", "농업 보험·금융 서비스", "농업 컨설팅·교육", "농산물 유통 플랫폼"]
};
// ---------- 해외시장정보: KOTRA·무역협회 보고서 링크 (산업별) ----------
// 제목은 KOTRA 해외시장뉴스·해외경제정보드림·무역협회 원문 그대로입니다. 연도는 제목에 있는 경우만 적었습니다.
// 수치는 옮기지 않았고, 원문 링크로 확인하도록 했습니다. 이 목록은 검색으로 찾은 일부이며 전체가 아닙니다.
const K = "https://dream.kotra.or.kr/kotranews/cms/news/actionKotraBoardDetail.do?SITE_NO=3&MENU_ID=180&CONTENTS_NO=1&bbsGbn=243&bbsSn=243&pNttSn=";
const REPORTS = {
  agri: [
    { t: "베트남 비료시장 동향", u: K + "189756" },
    { t: "베트남 농업 발전의 밑거름, 유기비료 시장 분석", u: K + "207276" },
    { t: "Agri Vietnam 2025로 보는 베트남 스마트팜 트렌드", y: 2025, u: K + "231598" },
    { t: "베트남 식품시장에 부는 유기농 열풍", u: K + "194300" },
    { t: "2023년 베트남 농림어업 정보", y: 2023, u: "https://dream.kotra.or.kr/user/extra/kotranews/bbs/linkView/jsp/Page.do?dataIdx=209347" },
    { t: "베트남 농업, 고부가산업으로 도약 준비", u: "https://news.kotra.or.kr/user/globalAllBbs/kotranews/album/2/globalBbsDataAllView.do?dataIdx=141394" }
  ],
  beauty: [
    { t: "Global Market Report 25-098 소비재 정책·트렌드 변화 속 베트남 생활소비재 진출 전략", y: 2025, u: "https://dl.kotra.or.kr/pyxis-api/2/digital-files/79fb6eb2-694b-44bf-acbd-20def1358549" },
    { t: "베트남 화장품 시장의 새로운 도약, 현지 생산 확대에 주목", u: "https://dream.kotra.or.kr/dream/cms/news/actionKotraBoardDetail.do?SITE_NO=2&MENU_ID=3550&bbsSn=243&pNttSn=233969&CONTENTS_NO=1" },
    { t: "베트남 뷰티 시장 트렌드, 친환경 천연 화장품", u: K + "215202" },
    { t: "베트남 건강기능식품 시장동향", u: "https://dream.kotra.or.kr/user/extra/kotranews/bbs/linkView/jsp/Page.do?dataIdx=184279" },
    { t: "최근 3년간 우리 기업의 문의가 많았던 베트남 건강기능식품 시장동향", u: K + "207937" },
    { t: "베트남 식용 콜라겐 시장 동향", u: "https://dream.kotra.or.kr/kotranews/cms/news/actionKotraBoardDetail.do?SITE_NO=3&MENU_ID=190&CONTENTS_NO=2&bbsGbn=254&bbsSn=254&pNttSn=192364" },
    { t: "베트남, '건강한 소비'에 빠지다 (무역협회 무역뉴스)", u: "https://www.kita.net/cmmrcInfo/cmmrcNews/cmmrcNews/cmmrcNewsDetail.do?nIndex=59754&recommendId=0" }
  ],
  life: [
    { t: "Global Market Report 25-098 소비재 정책·트렌드 변화 속 베트남 생활소비재 진출 전략", y: 2025, u: "https://dl.kotra.or.kr/pyxis-api/2/digital-files/79fb6eb2-694b-44bf-acbd-20def1358549" },
    { t: "베트남 식품시장에 부는 유기농 열풍", u: K + "194300" }
  ],
  digital: [
    { t: "QR결제에서 BNPL까지, 베트남 핀테크의 끝없는 진화", u: K + "227815" },
    { t: "사라지는 현금 결제: 성장하는 베트남 전자결제 시장", u: K + "216223" },
    { t: "전통 금융서비스를 건너뛴 베트남의 핀테크산업", u: K + "188555" },
    { t: "베트남 전자지갑 시장 동향", u: K + "189750" },
    { t: "베트남 디지털 전환 본격 추진... 5G·AI·핀테크 등 성장 기회 확대", u: "https://dream.kotra.or.kr/dream/cms/news/actionKotraBoardDetail.do?SITE_NO=2&MENU_ID=3550&CONTENTS_NO=1&bbsGbn=243&bbsSn=243&pNttSn=225637" },
    { t: "베트남의 디지털 전환: 최근 정부의 주요 정책과 현황", u: K + "216656" }
  ],
  semi: [
    { t: "2025년 베트남 전자산업 정보", y: 2025, u: "https://dream.kotra.or.kr/kotranews/cms/news/actionKotraBoardDetail.do?CONTENTS_NO=1&MENU_ID=200&SITE_NO=3&bbsGbn=403&bbsSn=403&pNttSn=229175" },
    { t: "동남아 반도체 허브로 도약하는 베트남", u: K + "210412" },
    { t: "베트남 FDI 유입 증가 요인과 글로벌 제조기지로 도약하기 위한 과제", u: "https://dream.kotra.or.kr/kotranews/cms/news/actionKotraBoardDetail.do?SITE_NO=3&MENU_ID=100&bbsSn=322&pNttSn=223240&CONTENTS_NO=1" },
    { t: "2026 진출 환경 시장 분석 진출전략 (KOTRA 자료 25-172, 베트남)", y: 2026, u: "https://dl.kotra.or.kr/pyxis-api/2/digital-files/1237a32c-9525-4854-9ffd-3edf7a9983d7" }
  ],
  battery: [
    { t: "빠르게 성장하는 베트남 E 모빌리티 시장, 어디까지 왔나?", u: "https://dream.kotra.or.kr/kotranews/cms/news/actionKotraBoardDetail.do?SITE_NO=3&MENU_ID=180&bbsSn=243&pNttSn=225490&CONTENTS_NO=1" },
    { t: "2026 진출 환경 시장 분석 진출전략 (KOTRA 자료 25-172, 베트남)", y: 2026, u: "https://dl.kotra.or.kr/pyxis-api/2/digital-files/1237a32c-9525-4854-9ffd-3edf7a9983d7" }
  ],
  mobility: [
    { t: "빠르게 성장하는 베트남 E 모빌리티 시장, 어디까지 왔나?", u: "https://dream.kotra.or.kr/kotranews/cms/news/actionKotraBoardDetail.do?SITE_NO=3&MENU_ID=180&bbsSn=243&pNttSn=225490&CONTENTS_NO=1" },
    { t: "베트남에서 VF3 흥행, 소형 전기차 유행 시작되나?", u: "https://dream.kotra.or.kr/user/extra/kotranews/bbs/linkView/jsp/Page.do?dataIdx=218722" },
    { t: "2025년 베트남 자동차산업 정보", y: 2025, u: "https://dream.kotra.or.kr/kotranews/cms/news/actionKotraBoardDetail.do?SITE_NO=3&MENU_ID=200&bbsSn=403&pNttSn=227419&CONTENTS_NO=1" }
  ],
  nuclear: [
    { t: "베트남 제8차 국가전력개발계획(PDP8) 훑어보기", u: "https://dream.kotra.or.kr/kotranews/cms/news/actionKotraBoardDetail.do?SITE_NO=3&MENU_ID=100&CONTENTS_NO=1&bbsGbn=322&bbsSn=322&pNttSn=203159" },
    { t: "2024년 베트남 전력 및 에너지 산업 정보", y: 2024, u: "https://dream.kotra.or.kr/dream/cms/news/actionKotraBoardDetail.do?SITE_NO=2&MENU_ID=3350&CONTENTS_NO=1&bbsGbn=403&bbsSn=403&pNttSn=222857" },
    { t: "에너지 전환과 인프라 투자가 견인하는 베트남 전력기자재 시장", u: "https://dream.kotra.or.kr/kotranews/cms/news/actionKotraBoardDetail.do?SITE_NO=3&MENU_ID=180&bbsSn=243&pNttSn=238417&CONTENTS_NO=1" },
    { t: "성장하는 베트남 전력 및 전력기자재 시장", u: K + "195716" }
  ],
  hydrogen: [
    { t: "베트남에 불어오는 신재생에너지 바람", u: K + "187859" },
    { t: "베트남 제8차 국가전력개발계획(PDP8) 훑어보기", u: "https://dream.kotra.or.kr/kotranews/cms/news/actionKotraBoardDetail.do?SITE_NO=3&MENU_ID=100&CONTENTS_NO=1&bbsGbn=322&bbsSn=322&pNttSn=203159" },
    { t: "에너지 전환과 인프라 투자가 견인하는 베트남 전력기자재 시장", u: "https://dream.kotra.or.kr/kotranews/cms/news/actionKotraBoardDetail.do?SITE_NO=3&MENU_ID=180&bbsSn=243&pNttSn=238417&CONTENTS_NO=1" }
  ],
  bio: [
    { t: "베트남 의료기기 시장동향", u: "https://dream.kotra.or.kr/kotranews/cms/news/actionKotraBoardDetail.do?SITE_NO=3&MENU_ID=190&bbsSn=254&pNttSn=221167&CONTENTS_NO=2" },
    { t: "베트남 의료용기기 시장 동향", u: "https://dream.kotra.or.kr/user/extra/kotranews/bbs/linkView/jsp/Page.do?dataIdx=230277" },
    { t: "편리하고 스마트하게! 성장하는 베트남 헬스케어 시장", u: K + "217563" },
    { t: "베트남 디지털 헬스케어 및 의료기기 시장의 도약", u: "https://news.kotra.or.kr/user/globalBbs/kotranews/782/globalBbsDataView.do?setIdx=243&dataIdx=190237" },
    { t: "베트남의 공립·민간의료 시장 비교 및 베트남 의료시장 진출 기회", u: K + "196881" }
  ],
  ai: [
    { t: "베트남 디지털 전환 본격 추진... 5G·AI·핀테크 등 성장 기회 확대", u: "https://dream.kotra.or.kr/dream/cms/news/actionKotraBoardDetail.do?SITE_NO=2&MENU_ID=3550&CONTENTS_NO=1&bbsGbn=243&bbsSn=243&pNttSn=225637" },
    { t: "베트남의 디지털 전환: 최근 정부의 주요 정책과 현황", u: K + "216656" }
  ],
  comm: [
    { t: "베트남 디지털 전환 본격 추진... 5G·AI·핀테크 등 성장 기회 확대", u: "https://dream.kotra.or.kr/dream/cms/news/actionKotraBoardDetail.do?SITE_NO=2&MENU_ID=3550&CONTENTS_NO=1&bbsGbn=243&bbsSn=243&pNttSn=225637" },
    { t: "2025년 베트남 전자산업 정보", y: 2025, u: "https://dream.kotra.or.kr/kotranews/cms/news/actionKotraBoardDetail.do?CONTENTS_NO=1&MENU_ID=200&SITE_NO=3&bbsGbn=403&bbsSn=403&pNttSn=229175" }
  ]
};

// ---------- 베트남 전시회 (산업별) ----------
// 목록 사이트(tradefairdates, ntradeshows)에 등록된 일정이며 확정이 아닌 것이 많습니다. 참가 전 주최 측 공식 사이트로 확인해야 합니다.
const EXPO_SRC = [
  { label: "tradefairdates, 호찌민 2027년 6월 전시회 목록", url: "https://www.tradefairdates.com/Fairs-Ho+Chi+Minh-R3341-T2-S3.html" },
  { label: "tradefairdates, 하노이 2027년 3월 전시회 목록", url: "https://www.tradefairdates.com/Fairs-Hanoi-R3339-T2-S2.html" },
  { label: "ntradeshows, 베트남 전시회 목록", url: "https://www.ntradeshows.com/vietnam?page=3" }
];
const EXPOS = {
  agri: [
    { n: "Agri Vietnam 2027", w: "2027-06-23~25 · SECC, 호찌민", note: "농기계·장비·기술 국제전. 2025년 행사는 수용성 비료·영양제 부스가 많고 스마트팜 관심이 커졌다고 KOTRA가 보고", s: 0 },
    { n: "Hortex Vietnam 2027", w: "일정 확인 필요 · SECC, 호찌민", note: "농기계 분야로 분류된 목록", s: 0 },
    { n: "Livestock Vietnam 2027", w: "일정 확인 필요", note: "국제 농산품 가공업 전문 전시회로 등록", s: 2 }
  ],
  beauty: [
    { n: "VietBeauty 2027", w: "일정 확인 필요 · SECC, 호찌민", note: "뷰티·헬스 분야로 분류된 목록", s: 2 }
  ],
  semi: [
    { n: "Vietnam ETE 2027", w: "일정 확인 필요 · SECC, 호찌민", note: "전기·전자 장비 기술 분야로 분류된 목록", s: 2 }
  ],
  robot: [
    { n: "Viet Industry 2027 (Cleanfact & RHVAC Vietnam 2027 동시 개최)", w: "2027-06-09~11 · VEC, 하노이", note: "산업 인프라·건설·유틸리티 분야 국제전", s: 1 }
  ]
};
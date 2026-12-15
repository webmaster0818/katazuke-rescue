import type { Source } from "@/components/ArticleParts";

// 品目別の処分ガイドで共通して使う公式ページ（2026-12-13 確認）
export const CHECKED = "2026年12月13日";
export const CHECKED_1214 = "2026年12月14日";
export const CHECKED_1215 = "2026年12月15日";
export const CHECKED_1216 = "2026年12月16日";
export const SRC = {
  shinjukuFee: { label: "粗大ごみの処理手数料一覧", org: "新宿区", url: "https://www.city.shinjuku.lg.jp/seikatsu/file09_05_00001.html" },
  shinjukuRule: { label: "粗大ごみの出し方", org: "新宿区", url: "https://www.city.shinjuku.lg.jp/seikatsu/file09_01_00016.html" },
  shinjukuBattery: { label: "小型充電式電池の排出方法について", org: "新宿区", url: "https://www.city.shinjuku.lg.jp/kankyo/seiso01_002052.html" },
  mitakaA: { label: "粗大ごみ料金表（50音順・あ〜し）", org: "三鷹市", url: "https://www.city.mitaka.lg.jp/c_service/090/090156.html" },
  mitakaSu: { label: "粗大ごみ料金表（50音順・す〜わ）", org: "三鷹市", url: "https://www.city.mitaka.lg.jp/c_service/090/090162.html" },
  kawasaki: { label: "粗大ごみ処理手数料", org: "川崎市", url: "https://www.city.kawasaki.jp/300/page/0000005445.html" },
  nagoyaFee: { label: "粗大ごみ処理手数料の例", org: "名古屋市", url: "https://www.city.nagoya.jp/kurashi/gomi/1012183/1035058/1012184/1012185.html" },
  nagoyaChange: { label: "令和8年10月から、粗大ごみの対象が変わりました", org: "名古屋市", url: "https://www.city.nagoya.jp/kurashi/gomi/1012183/1035058/1012184/1050522.html" },
  osakaFee: { label: "粗大ごみ処理手数料一覧表", org: "大阪市", url: "https://www.city.osaka.lg.jp/kankyo/page/0000384507.html" },
  osakaRule: { label: "粗大ごみの収集について", org: "大阪市", url: "https://www.city.osaka.lg.jp/kankyo/page/0000369355.html" },
  fukuokaFee: { label: "粗大ごみ受付 品目一覧", org: "福岡市", url: "https://sodaigomi-kankyo.city.fukuoka.lg.jp/list.cgi" },
  fukuokaRule: { label: "粗大ごみの出し方", org: "福岡市", url: "https://www.city.fukuoka.lg.jp/kankyo/kateigomi/life/katei-bunbetsu/sodaigomi.html" },
  sendaiA: { label: "五十音で引くワケ方事典（ア行）", org: "仙台市", url: "https://www.city.sendai.jp/haiki-shido/kurashi/machi/genryo/gomi/yobi/gojuon-a.html" },
  sendaiSa: { label: "五十音で引くワケ方事典（サ行）", org: "仙台市", url: "https://www.city.sendai.jp/haiki-shido/kurashi/machi/genryo/gomi/yobi/gojuon-sa.html" },
  sendaiTa: { label: "五十音で引くワケ方事典（タ行、ナ行）", org: "仙台市", url: "https://www.city.sendai.jp/haiki-shido/kurashi/machi/genryo/gomi/yobi/gojuon-ta.html" },
  sendaiHa: { label: "五十音で引くワケ方事典（ハ行）", org: "仙台市", url: "https://www.city.sendai.jp/haiki-shido/kurashi/machi/genryo/gomi/yobi/gojuon-ha.html" },
  kobeTa: { label: "品目 た行", org: "神戸市", url: "https://www.city.kobe.lg.jp/a04164/kurashi/recycle/gomi/dashikata/hayamihyo/c03_ta.html" },
  kobeSa: { label: "品目 さ行", org: "神戸市", url: "https://www.city.kobe.lg.jp/a04164/kurashi/recycle/gomi/dashikata/hayamihyo/c03_sa.html" },
  kobeHa: { label: "品目 は行", org: "神戸市", url: "https://www.city.kobe.lg.jp/a04164/kurashi/recycle/gomi/dashikata/hayamihyo/c03_ha.html" },
  kobeKogata: { label: "小型家電リサイクル回収事業", org: "神戸市", url: "https://www.city.kobe.lg.jp/a25748/kurashi/recycle/gomi/genryo/kogatakaden.html" },
  sendaiKa: { label: "五十音で引くワケ方事典（カ行）", org: "仙台市", url: "https://www.city.sendai.jp/haiki-shido/kurashi/machi/genryo/gomi/yobi/gojuon-ka.html" },
  kobeKa: { label: "品目 か行", org: "神戸市", url: "https://www.city.kobe.lg.jp/a04164/kurashi/recycle/gomi/dashikata/hayamihyo/c03_ka.html" },
  kawasakiFee: { label: "粗大ごみ処理手数料（処理券の取り扱い場所）", org: "川崎市", url: "https://www.city.kawasaki.jp/300/page/0000005445.html" },
  bunkyoTicket: { label: "有料粗大ごみ処理券取扱所", org: "文京区", url: "https://www.city.bunkyo.lg.jp/b039/p000933.html" },
  taitoTicket: { label: "有料ごみ処理券取扱所", org: "台東区", url: "https://www.city.taito.lg.jp/kurashi/gomi/wakekata/gomiinfo/sodaigomi/gomikentoriastukaijo.html" },
  saitamaRule: { label: "粗大ごみの出し方", org: "さいたま市", url: "https://www.city.saitama.lg.jp/001/006/010/003/p072165.html" },
  takasakiRule: { label: "粗大ごみの出し方", org: "高崎市", url: "https://www.city.takasaki.gunma.jp/page/4935.html" },
  takamatsuRule: { label: "臨時ごみ・粗大ごみの出し方", org: "高松市", url: "https://www.city.takamatsu.kagawa.jp/kurashi/kurashi/gomi/rinjisodai/dashikata.html" },
  kobeA: { label: "品目 あ行", org: "神戸市", url: "https://www.city.kobe.lg.jp/a04164/kurashi/recycle/gomi/dashikata/hayamihyo/c02_a.html" },
  osakaHinmoku: { label: "品目別収集区分一覧表（50音順）", org: "大阪市", url: "https://www.city.osaka.lg.jp/kankyo/page/0000201907.html" },
  osakaKyoten: { label: "乾電池・リチウムイオン電池等・蛍光灯管・使用済小型家電等の拠点回収", org: "大阪市", url: "https://www.city.osaka.lg.jp/kankyo/page/0000009050.html" },
  nagoyaSearch: { label: "ごみ・資源分別検索", org: "名古屋市", url: "https://www.city.nagoya.jp/kurashi/gomi/1012183/1035233.html" },
  fukuokaRare: { label: "小型電子機器と小型充電式電池を回収しています！", org: "福岡市", url: "https://www.city.fukuoka.lg.jp/kankyo/jigyokeigomi/life/raremetals.html" },
  kyotoBatt: { label: "リチウムイオン電池などの正しい捨て方", org: "京都市", url: "https://www.city.kyoto.lg.jp/kankyo/page/0000353568.html" },
  sapporoKogata: { label: "小型家電の無料回収", org: "札幌市", url: "https://www.city.sapporo.jp/s066/71438.html" },
  kawasakiBatt: { label: "充電式電池（リチウムイオン電池、モバイルバッテリー等）の出し方", org: "川崎市", url: "https://www.city.kawasaki.jp/300/page/0000176397.html" },
  kawasakiMayo: { label: "ごみの分別に迷ったら", org: "川崎市", url: "https://www.city.kawasaki.jp/kurashi/category/261-1-10-2-0-0-0-0-0-0.html" },
  kawasakiMetal: { label: "家庭から出る、金属を含んだごみの出し方について知りたい", org: "川崎市", url: "https://www.city.kawasaki.jp/templates/faq/300/0000013355.html" },
  hiroshimaKa: { label: "家庭ごみ分別50音事典（か行）", org: "広島市", url: "https://www.city.hiroshima.lg.jp/living/gomi-kankyo/1021277/1003072/1026094/1008420.html" },
  hiroshimaTa: { label: "家庭ごみ分別50音事典（た行）", org: "広島市", url: "https://www.city.hiroshima.lg.jp/living/gomi-kankyo/1021277/1003072/1026094/1008422.html" },
  hiroshimaMa: { label: "家庭ごみ分別50音事典（ま行）", org: "広島市", url: "https://www.city.hiroshima.lg.jp/living/gomi-kankyo/1021277/1003072/1026094/1008425.html" },
  hiroshimaKogata: { label: "小型家電リサイクルについて", org: "広島市", url: "https://www.city.hiroshima.lg.jp/living/gomi-kankyo/1021285/1026106/1052296/1003235.html" },
  setagayaJiten: { label: "資源・ごみの分別（50音順）", org: "世田谷区", url: "https://www.city.setagaya.lg.jp/02241/407.html" },
  sapporoJiten: { label: "家庭ごみ五十音分別辞典", org: "札幌市", url: "https://www.city.sapporo.jp/seiso/bunbetsu/index.html" },
  kogataLaw: { label: "使用済小型電子機器等の再資源化の促進に関する法律施行令（対象品目）", org: "e-Gov法令検索", url: "https://laws.e-gov.go.jp/law/425CO0000000045" },
  kadenLaw: { label: "特定家庭用機器再商品化法施行令（家電リサイクル法の対象4品目）", org: "e-Gov法令検索", url: "https://laws.e-gov.go.jp/law/410CO0000000378" },
  sendaiMa: { label: "五十音で引くワケ方事典（マ行、ヤ行、ラ行、ワ行）", org: "仙台市", url: "https://www.city.sendai.jp/haiki-shido/kurashi/machi/genryo/gomi/yobi/gojuon-ma.html" },
  sendaiRule: { label: "粗大ごみの出し方・受付", org: "仙台市", url: "https://www.city.sendai.jp/haiki-kanri/kurashi/machi/genryo/gomi/wakekata/sodaigomi.html" },
  kobeRa: { label: "品目 ら行", org: "神戸市", url: "https://www.city.kobe.lg.jp/a04164/kurashi/recycle/gomi/dashikata/hayamihyo/c03_ra.html" },
  toyonaka: { label: "粗大ごみインターネット申込み受付品目一覧", org: "豊中市", url: "https://www.city.toyonaka.osaka.jp/kurashi/gomi_risaikuru_bika/bunbetsu_dashikata/sodaigomi_dashikata.files/2026.3sodai.htm" },
  nishinomiya: { label: "粗大（大型）ごみ料金表", org: "西宮市", url: "https://www.nishi.or.jp/kurashi/gomi/gominoshushu/seikatsugomi/ryokinhyo.html" },
  recall: { label: "リコール情報サイト", org: "消費者庁", url: "https://www.recall.caa.go.jp/" },
  envKyoka: { label: "廃棄物の処分に「無許可」の回収業者を利用しないでください！", org: "環境省", url: "https://www.env.go.jp/recycle/kaden/tv-recycle/qa.html" },
} satisfies Record<string, Source>;

// 横浜市ごみ分別辞典の検索結果ページ（検索文字列は Shift_JIS）
export const yokohama = (q: string, name: string): Source => ({
  label: `横浜市ごみ分別辞典「MIctionary」（「${name}」の検索結果）`,
  org: "横浜市",
  url: `https://cgi.city.yokohama.lg.jp/shigen/bunbetsu/search2.html?lang=ja&txt=${q}`,
});

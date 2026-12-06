/*
 * 葬儀見積もりシミュレーター 料金データ
 * 出典: 請求書Excel（ホール葬30〜150プラン、直葬8・12プラン）2026-12-04 読み取り
 * 金額はすべて税込（円）。会員の会場使用料（memberFree）は無料。enabled:false の項目は画面に出しません。
 * 画面（index.html）はこのデータだけを見て計算するので、料金改定はこのファイルの修正だけで済みます。
 * image には写真のパス（index.html から見た相対パス。例: "img/hall50.jpg"）を入れます。空なら写真なしで表示します。
 * 写真は img フォルダにあり、プラン 720×288、形式・納棺 640×360、項目 320×240 に揃えています。
 * 将来アプリ化する際は、この FUNERAL_PRICING の中身をそのまま JSON として使えます。
 */
window.FUNERAL_PRICING = {
  version: "2026-12-04",
  // ルピナス安らぎ会の入会案内ページ（①の「会員とは？」とお見積結果の入会ボタンのリンク先）
  membershipUrl: "https://www.lupinushall.com/%E3%81%8A%E8%91%AC%E5%BC%8F%E8%B2%BB%E7%94%A8%E3%81%8C%E3%81%8A%E5%AE%89%E3%81%8F%E3%81%AA%E3%82%8B%E3%81%8A%E5%BE%97%E3%81%AA%E4%BC%9A%E5%93%A1%E5%88%B6%E5%BA%A6-%E3%83%AB%E3%83%94%E3%83%8A%E3%82%B9%E5%AE%89%E3%82%89%E3%81%8E%E4%BC%9A/",
  memberDiscountRate: 0.2,          // 安らぎ会会員：葬儀一式Aのみ2割引
  taxRates: { A: 0.10, B: 0.10, C: 0.08 }, // その他分（立替）は請求書の税計算の対象外

  formats: [
    { id: "hall",   label: "ホール葬", image: "img/format-hall.jpg", note: "ルピナスホールでお通夜・ご葬儀を行います" },
    { id: "direct", label: "直葬",     image: "img/format-direct.jpg", note: "お通夜・告別式を行わず、火葬のみでお見送りします" }
  ],

  plans: [
    { id: "hall30",  format: "hall",   name: "家族葬30プラン", tagline: "少人数でのお別れ", badge: "", image: "img/hall30.jpg",  price: 330000,  includes: ["祭壇","祭壇生花","お棺","布団","納棺用具","役所手続","線香","ローソク","儀式進行","骨箱","アルバム","後飾り一式"] },
    { id: "hall40",  format: "hall",   name: "家族葬40プラン", tagline: "一般的な家族葬", badge: "好評！", image: "img/hall40.jpg",  price: 440000,  includes: ["祭壇","祭壇生花","お棺","布団","納棺用具","役所手続","線香","ローソク","儀式進行","骨箱","アルバム","後飾り一式"] },
    { id: "hall50",  format: "hall",   name: "家族葬50プラン", tagline: "ゆったりした家族葬", badge: "推奨！", image: "img/hall50.jpg",  price: 550000,  includes: ["祭壇","祭壇生花","お棺","布団","納棺用具","役所手続","線香","ローソク","儀式進行","骨箱","アルバム","後飾り一式"] },
    { id: "hall60",  format: "hall",   name: "お葬式60プラン", tagline: "一般的なお葬式", badge: "", image: "img/hall60.jpg",  price: 660000,  includes: ["祭壇","祭壇生花","お棺","布団","納棺用具","役所手続","線香","ローソク","儀式進行","骨箱","アルバム","後飾り一式"] },
    { id: "hall70",  format: "hall",   name: "お葬式70プラン", tagline: "お花の多いお葬式", badge: "", image: "img/hall70.jpg",  price: 770000,  includes: ["祭壇","祭壇生花","お棺","布団","納棺用具","役所手続","線香","ローソク","儀式進行","骨箱","アルバム","後飾り一式"] },
    { id: "hall80",  format: "hall",   name: "お葬式80プラン", tagline: "ゆったりしたお葬式", badge: "", image: "img/hall80.jpg",  price: 880000,  includes: ["祭壇","祭壇生花","お棺","布団","納棺用具","役所手続","線香","ローソク","儀式進行","骨箱","アルバム","後飾り一式"] },
    { id: "hall100", format: "hall",   name: "お葬式100プラン", tagline: "お花のラインが際立つお葬式", badge: "", image: "img/hall100.jpg", price: 1100000, includes: ["祭壇","祭壇生花","お棺","布団","納棺用具","役所手続","線香","ローソク","儀式進行","骨箱","アルバム","後飾り一式","メモリアルメッセージ"] },
    { id: "hall150", format: "hall",   name: "お葬式150プラン", tagline: "最上級花祭壇でのお葬式", badge: "", image: "img/hall150.jpg", price: 1650000, includes: ["祭壇","祭壇生花","お棺","布団","納棺用具","役所手続","線香","ローソク","儀式進行","骨箱","アルバム","後飾り一式","メモリアルメッセージ"] },
    { id: "direct8", format: "direct", name: "直葬8プラン", tagline: "小さい火葬式", badge: "", image: "img/direct8.jpg",   price: 88000,   includes: ["お棺","布団","納棺用具","役所手続","骨箱"] },
    { id: "direct12",format: "direct", name: "直葬12プラン", tagline: "お見送り火葬式（面会あり）", badge: "", image: "img/direct12.jpg",  price: 132000,  includes: ["お棺","布団","納棺用具","役所手続","骨箱","線香","ローソク","花束（棺の上）"] }
  ],

  /*
   * 追加項目
   * section: "B" 葬儀その他（10%）/ "C" 軽減税率（8%）/ "other" その他分（立替・税計算外）
   * formats: どの形式で選べるか / plans: 特定プランのみ（省略時は全プラン）
   * input: "check" 有無 / "qty" 個数・日数 / "people" 人数連動 / "choice" 択一
   * default: 初期値（check は true/false、qty は数）
   */
  items: [
    { id: "transport1", section: "B", formats: ["hall","direct"], step: "care", label: "ご遺体搬送（病院など → 会館）", image: "img/transport.jpg", unitPrice: 19943, input: "check", default: true,  hint: "早朝・昼間・夜間・深夜とも距離10キロまでの同額を目安として計算しています" },
    { id: "transport2", section: "B", formats: ["hall"],          step: "care", label: "ご遺体搬送（ご自宅 → 会館）",   unitPrice: 19943, input: "check", default: false, hint: "一度ご自宅へお帰りになる場合" },
    { id: "dryice",     section: "B", formats: ["hall","direct"], step: "care", label: "ドライアイス", image: "img/dryice.jpg", unitPrice: 8800, input: "qty", unit: "日分", priceNote: "季節により変動あり", default: 2, max: 7 },
    { id: "deodorant",  section: "B", formats: ["hall","direct"], step: "care", label: "脱臭パック", image: "img/deodorant.jpg", unitPrice: 6600, input: "check", default: true },
    { id: "futon",      section: "B", formats: ["hall","direct"], step: "care", label: "布団使用料", unitPrice: 3300, input: "check", default: true, enabled: false },
    { id: "amenity",    section: "B", formats: ["hall","direct"], step: "care", label: "アメニティ", unitPrice: 1100, input: "check", default: true, enabled: false },

    { id: "encoffin", section: "B", formats: ["hall","direct"], step: "encoffin", label: "納棺の方法", input: "choice", default: "none",
      choices: [
        { id: "none",  label: "通常の納棺（プランに含む）", unitPrice: 0 },
        { id: "biso",  label: "美装納棺", image: "img/biso.jpg", unitPrice: 44000, hint: "お顔やお身体を整えてから納棺します" },
        { id: "yukan", label: "湯灌納棺", image: "img/yukan.jpg", unitPrice: 77000, hint: "湯灌でお身体を清めてから納棺します" }
      ] },

    { id: "hallPrev",   section: "B", formats: ["hall"],   step: "venue", label: "会場使用料（通夜前日より利用）", unitPrice: 22000, input: "check", default: false },
    { id: "hallMain",   section: "B", formats: ["hall"],   step: "venue", label: "会場使用料（通夜・葬儀）", image: "img/venue.jpg", unitPrice: 55000, input: "fixed", default: true, memberFree: true, hint: "安らぎ会会員は会員サービスで無料" },
    { id: "hall7th",    section: "B", formats: ["hall"],   step: "venue", label: "会場使用料（初七日）", unitPrice: 11000, input: "check", default: true },
    { id: "keep24",     section: "B", formats: ["direct"], step: "venue", label: "会場使用料（24時間ご遺体お預かり）", unitPrice: 22000, input: "check", default: true, memberFree: true, hint: "安らぎ会会員は会員サービスで無料" },
    { id: "hearseHall", section: "B", formats: ["hall"],   step: "venue", label: "霊柩車（洋型タイプ）", image: "img/hearse.jpg", unitPrice: 38500, input: "check", default: true },
    { id: "hearseDir",  section: "B", formats: ["direct"], step: "venue", label: "斎場までの霊柩車", image: "img/hearse.jpg", unitPrice: 38500, input: "check", default: true },
    { id: "portrait",   section: "B", formats: ["hall","direct"], step: "venue", label: "遺影写真（額・リボン付き）", image: "img/portrait.jpg", unitPrice: 25300, input: "check", default: true },
    { id: "temple",     section: "B", formats: ["hall"], plans: ["hall30"], step: "venue", label: "寺院対応費（御本尊・仏具一式・焼香設備・儀式進行）", unitPrice: 55000, input: "check", default: true, enabled: false, hint: "30プランのみの料金。現在はシミュレーションから外しています（enabled を true にすると表示）" },

    { id: "giftWake",    section: "C", formats: ["hall"],          step: "guests", label: "通夜会葬御礼品", input: "people", people: "wake",    options: "gifts", default: "towel660" },
    { id: "giftFuneral", section: "C", formats: ["hall","direct"], step: "guests", label: "葬儀会葬御礼品", input: "people", people: "funeral", options: "gifts", default: "towel660" },
    { id: "letter",      section: "B", formats: ["hall","direct"], step: "guests", label: "会葬礼状", unitPrice: 88, input: "people", people: "all" },

    { id: "crematorium", section: "other", formats: ["hall","direct"], step: "other", label: "呉市斎場使用料", input: "choice", default: "kure",
      choices: [
        { id: "kure",  label: "呉市斎場使用料（故人の住民票が呉市の場合）",     unitPrice: 21000 },
        { id: "other", label: "呉市斎場使用料（故人の住民票が呉市以外の場合）", unitPrice: 72000 }
      ] },
    { id: "bentoWake",   section: "other", formats: ["hall"],          step: "other", label: "通夜弁当", input: "qty", unit: "個", default: 0, max: 100, options: "bento", optionDefault: "bento1620" },
    { id: "bentoFuneral",section: "other", formats: ["hall","direct"], step: "other", label: "葬儀弁当", input: "qty", unit: "個", default: 0, max: 100, options: "bento", optionDefault: "bento1620" },
    { id: "bus",         section: "other", formats: ["hall","direct"], step: "other", label: "貸切マイクロバス", unitPrice: 42000, input: "qty", unit: "台", default: 0, max: 3 },
    { id: "taxi",        section: "other", formats: ["hall","direct"], step: "other", label: "貸切タクシー", unitPrice: 22000, input: "qty", unit: "台", default: 0, max: 5 }
  ],

  /*
   * 商品の選択肢。section を持つものは、その商品の税区分で計上します
   * （食品は軽減税率8%の C、タオルなど食品以外は10%の B）。
   */
  options: {
    gifts: [
      { id: "towel660",   label: "フェイスタオル",                 unitPrice: 660,  section: "B" },
      { id: "moshio756",  label: "海人の藻塩",                     unitPrice: 756,  section: "C" },
      { id: "komeda864",  label: "コメダコーヒークッキーセット",   unitPrice: 864,  section: "C" },
      { id: "imabari880", label: "今治フェイスタオル",             unitPrice: 880,  section: "B" },
      { id: "komeda1080", label: "コメダコーヒークッキーセット",   unitPrice: 1080, section: "C" },
      { id: "miso1080",   label: "フリーズドライみそ汁セット",     unitPrice: 1080, section: "C" },
      { id: "senshu1100", label: "今治泉州フェイスタオル",         unitPrice: 1100, section: "B" }
    ],
    bento: [1620, 2700, 2970, 3564, 3780, 5940].map(p => ({ id: "bento" + p, label: "仕出弁当", unitPrice: p }))
  },

  guestDefaults: { hall: { wake: 30, funeral: 30 }, direct: { wake: 0, funeral: 0 } }
};

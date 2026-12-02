// ---------- Navbar titles
const jpNavbarData = {
  title: "アチララット・チョッティアンチャイワット",
  Home: "ホーム",
  publications: "出版物",
  Education: "学歴",
  Research: "研究",
  Project: "プロジェクト",
  Jobs: "職務経歴",
  Hobby: "趣味",
  Contact: "コンタクト",
};

// ---------- Home page data
const jpHomePageData = {
  name: "アチララット\nチョッティアンチャイワット",
  jobTitle: "組込みソフトウェアエンジニア",
  home_title: "自己紹介",
  home_content: `
  <div>
    <p>電気・ソフトウェアエンジニアです。情報通信工学の修士号と、工業電気工学の学士号（二等優等、Second-Class Honors）を持っています。
    自動車と鉄道信号システムの分野で、実務経験があります。<br>
    現在は、<b>「情報理論」</b>や<b>「MIMO通信」</b>などの通信分野に取り組んでいます。
    また、<b>「分子通信」</b>や<b>「バイオインフォメーション」</b>を専門に学び、医療への応用にも取り組んでいます。
    目標は、新しいヘルスケア技術を開発することです。
    組込みシステム、信号処理、凸最適化の知識があり、MATLAB、C、Pythonでプログラミングができます。
    理論を実際の開発に活かし、いろいろな業界で役立てることができます。
    </p>
    
  <h2 class='title'>学歴</h2>
  <ul style="list-style-type: none; padding-left: 0;">
    <li style="margin-bottom: 15px;">
      <div style="display: flex; justify-content: space-between;">
        <div>
          <b>ダルムシュタット工科大学</b>, ダルムシュタット、ヘッセン州、ドイツ<br> 
          <i>情報通信工学修士</i>
        </div>
        <div style="text-align: right;">
          <i>2021年10月 - 2025年3月</i>
        </div>
      </div>
    </li>
    <li style="margin-bottom: 15px;">
      <div style="display: flex; justify-content: space-between;">
        <div>
          <b>タマサート大学</b>, パトゥムタニ、タイ<br>
          <i>工業電気工学学士</i>
        </div>
        <div style="text-align: right;">
          <i>2013年5月 - 2017年5月</i>
        </div>
      </div>
    </li>
  </ul>

  <h2 class='title'>話せる言語 (だいたいペラペラ、時々混乱)</h2>
  <ul style="list-style-type: none; padding-left: 0;">
    <li>タイ語 (母国語)</li>
    <li>英語 (流暢)</li>
    <li>ドイツ語 (中級)</li>
    <li>日本語 (中級)</li>
  </ul>
  <h2 class='title'>プログラミング言語 (コピペには自信あり)</h2>
  <ul style="list-style-type: none; padding-left: 0;">
    <li>MATLAB/ SIMULINK</li>
    <li>C/ C++</li>
    <li>Python</li>
    <li>SQL</li>
    <li>R</li>
    <li> <u>学習中</u>: Rust</li>
  </ul>

  </div>
  `,
};

// ---------- Publications page data
const jpPublicationsPageData = {
  type_one_title: "学術論文",

  type_one_items: [
    {
      title: `気候変動の鼓動に合わせて踊る：米国の政治家における左右の分断を通じてTikTokの視覚的フレームを研究する（...と共著）。`,
      abstract: `政治家は、若い有権者にアピールするため、オリジナル動画を制作してTikTokに参入しています。この新しいトレンドは、TikTokを政治的コミュニケーションの新たな分極化の場へと変え、気候変動などの問題に関する党派間の溝を深めています。しかし...`,
      date: "",
      link: "http://link.com",
      github: "",
      download: "",
      writers: ["Claudio Cioffi-Revilla", "masoud Claudio "],
    },
    {
      title: `「今、私の言語を話している」欧州連合理事会における言語固有の透明性と立法交渉（...と共著）。`,
      abstract: `政治家は、若い有権者にアピールするため、オリジナル動画を制作してTikTokに参入しています。この新しいトレンドは、TikTokを政治的コミュニケーションの新たな分極化の場へと変え、気候変動などの問題に関する党派間の溝を深めています。しかし...`,
      date: "1996",
      link: "",
      github: "http://github.com",
      writers: ["Claudio Cioffi-Revilla", ""],
    },
  ],

  type_two_title: "審査中",
  type_two_items: [
    {
      title: `Elena Reinaga. 2016. もし生まれ変わっても、私はまだセックスワーカーになるだろう。P. Purdy and N. Umansky. OpenDemocracy.`,
      abstract: ``,
      date: "1996",
      link: "",
      github: "",
      writers: [],
    },
    {
      title: `「今、私の言語を話している」欧州連合理事会における言語固有の透明性と立法交渉（...と共著）。`,
      abstract: `私たちはエリートに焦点を当てたアプローチを採用し、左右の傾向を持つアメリカの政治エリートが、気候変動の視覚的・感情的フレーミングにおいてどのように異なるかを探ります。全体として、この研究は、政党間の政治家が、新しいオンラインコミュニケーションチャネルに適応することで、気候変動のような重要で分極化する政治問題についてどのようにコミュニケーションをとっているかについて、新たな洞察を提供します。`,
      date: "1996",
      link: "http://link.com",
      github: "http://github.com",
      writers: ["Claudio Cioffi-Revilla", "masoud Claudio "],
    },
  ],

  type_three_title: "書籍章",
  type_three_items: [
    {
      title: `Elena Reinaga. 2016. もし生まれ変わっても、私はまだセックスワーカーになるだろう。P. Purdy and N. Umansky. OpenDemocracy.`,
      abstract: ``,
      date: "",
      link: "",
      github: "",
      writers: [],
    },
    {
      title: `「今、私の言語を話している」欧州連合理事会における言語固有の透明性と立法交渉（...と共著）。`,
      abstract: `私たちはエリートに焦点を当てたアプローチを採用し、左右の傾向を持つアメリカの政治エリートが、気候変動の視覚的・感情的フレーミングにおいてどのように異なるかを探ります。全体として、この研究は、政党間の政治家が、新しいオンラインコミュニケーションチャネルに適応することで、気候変動のような重要で分極化する政治問題についてどのようにコミュニケーションをとっているかについて、新たな洞察を提供します。`,
      date: "1996",
      link: "http://link.com",
      github: "http://github.com",
      writers: ["Claudio Cioffi-Revilla"],
    },
  ],

  type_four_title: "",
  type_four_items: [
    {
      title: `Elena Reinaga. 2016. もし生まれ変わっても、私はまだセックスワーカーになるだろう。P. Purdy and N. Umansky. OpenDemocracy.`,
      abstract: ``,
      date: "",
      link: "",
      github: "",
      writers: [],
    },
    {
      title: `「今、私の言語を話している」欧州連合理事会における言語固有の透明性と立法交渉（...と共著）。`,
      abstract: `私たちはエリートに焦点を当てたアプローチを採用し、左右の傾向を持つアメリカの政治エリートが、気候変動の視覚的・感情的フレーミングにおいてどのように異なるかを探ります。全体として、この研究は、政党間の政治家が、新しいオンラインコミュニケーションチャネルに適応することで、気候変動のような重要で分極化する政治問題についてどのようにコミュニケーションをとっているかについて、新たな洞察を提供します。`,
      date: "1996",
      link: "http://link.com",
      github: "http://github.com",
      writers: ["Claudio Cioffi-Revilla"],
    },
  ],
};


// ---------- Research page data
const jpResearchPageData = {
  title: "研究",
  content: `
    <div class='research_content'>
        <p>私は、分子通信（MC）システムの効率を高める研究をしています。特に、拡散を利用した通信路のビット誤り率（BER）を詳しく分析しています。
        分子の拡散は確率的に起こるため、信頼できる通信は簡単ではありません。システムの性能を分析して最適化することも難しくなります。
        一番の目標は、この確率的な動きを正確に表せる拡散モデルを作り、より効率の良いMCシステムを設計できるようにすることです。
        具体的には、従来の電磁波を使う方法が難しいナノスケールの環境で、通信の信頼性を数値で評価し、改善するための理論的な枠組みを作ります。</p>


        <h2 class='title'> 修士論文 </h2>
        <b>分子通信における分子混合物と交差反応性センシングアレイの最適化</b>
        <br> <i>指導教員</i>：バスティアン・ハインライン（修士）、ヴァヒド・ジャマリ教授（工学博士）<br>
        <br>

        <div style="display: flex; gap: 5px; flex-wrap: wrap;">
          <img src="research_pic/SER_vahmat_numpnts_10_75.png" alt="SER" width="330">
          <img src="research_pic/ra_mm_pri_nml_2d.png" alt="prio" width="330">
          <img src="research_pic/min_dist_l2_dis.png" alt="min dist" width="330">
        </div>  
        
        <b>概要</b> : 分子通信（MC）は、分子を使って情報を送る研究分野です。医療、環境モニタリング、バイオテクノロジーなどへの応用が期待されています。
        その中でも、生き物の嗅覚をまねた「嗅覚型MC（OMC）」は有望な方法です。OMCでは、いろいろな分子に反応するセンサー（交差反応性センサー）を使い、受容体の数より多くの種類の分子を扱います。
        そのため、分子の混合物を使って効率よく情報を送れますが、どの混合物を「アルファベット」（信号の組）にするかを選ぶのが難しいという課題があります。
        これまでの研究では複雑な非類似度の指標が使われていましたが、本論文では、ユークリッド距離に基づく、より簡単な方法を提案します。
        具体的には、2つの方法を検討しました。混合物をできるだけ区別しやすくする「Max-Min法」と、自然界の粒子の反発をヒントにした「反発ベースの方法」です。
        また、重要なデータをより低い誤り率で送るために、優先メッセージも導入しました。
        センサーの選び方については、高速二分探索と条件数の最小化を評価し、どちらもランダムに選ぶより、精度とコストの面で優れていることを示しました。
        この成果は、安定したバイオ通信システムの開発に役立つと考えています。現在は、大規模な場合にも使える最適化と、受容体の設計に取り組んでいます。

        <h2 class='title'> 学士論文 </h2>
        <b>車両データロガー</b><br> <i>指導教員</i>：スパチャイ・ヴォラポピスティ准教授（博士）<br>
        <br>
        
        <div style="display: flex; gap: 5px; flex-wrap: wrap;">
          <img src="research_pic/be_over.png" alt="overall" width="330">
          <img src="research_pic/be_over2.png" alt="overall2" width="330">
          <img src="research_pic/simu.png" alt="simulink" width="330">
        </div>
        
        <b>概要</b> : 車はとても身近な乗り物で、定期的な点検が必要です。エンジンの状態を調べる方法はいくつかありますが、一番簡単なのは、自動車サービスセンターのスタッフに頼むことです。
        しかし、車のコンピュータからデータを読み取るだけでも、お店に行くのは不便で、お金もかかります。
        そこで私たちは、OBD-IIからリアルタイムでデータを読み取る車両データロガーを研究・開発しました。
        この装置は、集めたデータをSDカードに保存し、コンピュータに送ることができます。これにより、エンジンの性能を推定し、問題を早めに見つけることができます。
        さらに、チューニングカー業界にも興味があったので、大きいサービスショップと小さいサービスショップで、Web掲示板やSNSを使ったデジタルマーケティングがどう違うかも調べました。
    </div>
  `,

};

// ---------- Jobs page data
const jpJobsPageData = {
  title: "職務経歴",
  items: [
    {
      title: `学生研究アシスタント`,
      company: "レジリエント通信システム, ダルムシュタット工科大学",
      startData: "2024年10月",
      endDate: "2025年4月",
      location: "ダルムシュタット、ドイツ",
      abstract: "",
      achievements: ["PythonとPyQt5を使用して分子通信用のオフラインデコーダーとリアルタイムデコーダーを実装",
         "色付きインク（メッセージ）とオイルの流れ（通信路）を使った、2チャネルの通信システムを設計",
        "信号の符号化には色による変調を、復号には光センサーを実装"],
    },
    {
      title: `研究開発ソフトウェア開発者 (インターン)`,
      company: "キサイト・テクノロジーズ・ドイチュラント GmbH",
      startData: "2022年10月",
      endDate: "2023年3月",
      location: "ベーブリンゲン、ドイツ",
      abstract: "",
      achievements: ["GSG‑8のRTCM/RTKメッセージをUS‑CV2Xスタックに統合", 
        "GSG‑8システムのGNSSトラッカーのテスト",
        "GSG‑8の実験室テスト環境をサポート"],
    },
    {
      title: `ソフトウェアエンジニア`,
      company: "アルストム・トランスポーテーション・タイランド",
      startData: "2020年9月",
      endDate: "2021年10月",
      location: "バンコク、タイ",
      abstract: "",
      achievements: ["CITYFLO650の信号システムで、C言語によるソフトウェアの設計・実装とサブシステム統合を担当（タイ・バンコクのゴールドラインAPM、ピンク/イエローラインのモノレール）",
        "ゴールドラインAPMの現場で起きた問題への対応をサポート",
        "走行性能を高めるため、列車の推進装置とブレーキをテスト・調整"],
    },
    {
      title: `ソフトウェアエンジニア`,
      company: "トヨタ通商デンソーエレクトロニクス タイランド (TDET)",
      startData: "2017年7月",
      endDate: "2020年8月",
      location: "バンコク、タイ",
      abstract: "",
      achievements: ["車両機能の要件を分析し、MATLAB＆SIMULINKでソフトウェアを実装",
        "dSPACEの制御ユニットを使い、MIL（Model in the loop）とHIL（Hardware in the loop）で車載ソフトウェアをテスト",
        "Vector CANoeを使って、CANとLINの通信システムを実装・テスト",
        "構成管理担当として、開発プロセスと、ソフトウェア・文書のバージョンを管理",
        "新卒社員に、ソフトウェア開発、MATLABライブラリの使い方、開発プロセスを指導"],
    },
  ],
};

// ---------- Hobby data
const jpHobbyPageData = {
  title: "自由時間は何をしている？",
  content: `
  <div class='hobby_content'>

  ドイツに来てから、美しい景色や豊かな文化を楽しむのが好きになりました。ハイデルベルク、マールブルク、マインツなどの街を訪れて、その土地の歴史や建物に触れてきました。
  特に、オーデンヴァルトの山でのハイキングが好きで、自然の美しさを楽しんでいます。
  <br>
  <br>
  ドイツでこれまでに行った場所を見てみてください。（地図は、お城やほかの国の表示にも切り替えられます）
    <div class="map-container">
    <iframe
      src="https://www.google.com/maps/d/u/0/embed?mid=1VBmZiomJYBizWITalLoaPgEg9kwB7T4&ehbc=2E312F"
      width="100%"
      height="600"
      style="border:0;"
      allowfullscreen=""
      loading="lazy"
      referrerpolicy="no-referrer-when-downgrade"
      title="私の旅行地図"
    ></iframe>
  </div>

<div class="ビール">
  <h2 class="title">ビール</h2>
  ドイツに留学して、学んだことがあります。  
  ビールは酔うためのものではなく、<b>文化</b>です。🍺  
  ドイツには約5,000種類のビールと1,300以上の醸造所があり、地域ごとに自慢のビールがあります。

  いろいろなビールを飲んできましたが、  
  切手を集める人がいるように、<b>私はビールのラベルを集めています</b>。  
  ラベルの一枚一枚が、街や醸造所の思い出です。

  近いうちに、このサイトにビールラベルのPDFギャラリーを追加する予定です  
  （PDFをきれいに表示する方法が分かれば、ですが）。
</div>


<div class="gallery">
  <h2 class='title'>ギャラリー</h2>
    自由な時間には、山でハイキングをしたり、景色のいい道をサイクリングしたり、公園を散歩したりしています。
    そんな時に写真を撮るのが大好きです。お気に入りの写真をいくつか紹介します。

    <div class="full-gallery">
      ${galleryHTML}
    </div>
</div>
  `,
};

// ---------- Project data
const jpProjectPageData = {
  title: "プロジェクト",
  content: `
    <h1 class='title' align="center"> "現在構築中" </h1>

    <div class = "Projects">
      <h2 class='title'> プロジェクトセミナー 信号検出とパラメータ推定 </h2>
      論文「OFDMレーダーの最尤速度および距離推定」に基づき、推定器の尤度をMATLABで実装・解析

      <h2 class='title'> プロジェクトセミナー MIMO通信ネットワークにおける新興トピックス </h2>
      論文「5G New Radioに基づく共同センシングおよび通信のシステムレベル分析」に基づき、ターゲット検出とパラメータ推定をMATLABで実装

      <h2 class='title'> 凸最適化 </h2>
      論文「凸最適化を用いたユニオンバウンド最小化に基づく受信アンテナ選択」に基づき、BERを改善するために最適な送受信アンテナを決定するMATLABおよびCVXライブラリを実装

      <h2 class='title'> 強化学習 </h2>
      Pythonで強化学習を用いた自動スネークゲームを作成

    </div>

  `,

};
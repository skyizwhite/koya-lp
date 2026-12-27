export type Locale = "en" | "ja";

const en = {
  meta: {
    title: "koya | A small headless CMS you host yourself",
    description:
      "koya is an open-source, self-hosted headless CMS optimized for personal use. Models are typed code, the server is one Docker image, and your data is one volume.",
  },
  skip: "Skip to content",
  nav: { start: "Quick start", other: "日本語", otherLabel: "日本語で読む" },
  hero: {
    title: ["Your content,", "under your own roof."],
    lead: "koya is a small, open-source, self-hosted headless CMS optimized for personal use.\nEdit your content in the admin UI and define your models in code.",
    start: "Get started",
    github: "View on GitHub",
    alt: "The koya admin UI listing eleven posts of a travel journal, each with its status, title, slug, cover photo and excerpt",
  },
  writing: {
    title: "The admin UI",
    lead: "Rich text, images, references to other posts and repeating blocks, all edited in one plain form.",
    editorAlt: "The rich text editor holding a post about a slow coastal train, with its tags below",
    mobileAlt: "The same post opened on a phone",
    historyTitle: "Drafts and history",
    historyBody:
      "Edit a published post as a draft, preview it on your own site, and publish when it is ready. With history turned on, you can open any saved version and restore it.",
    historyAlt: "The history of a post: six saved versions with their times and a Restore button on each",
    mediaTitle: "Media library",
    mediaBody:
      "Upload several images at once, then pick them from any post in the space. They stay on your own server.",
    mediaAlt: "The media library showing sixteen travel photographs",
  },
  inquiries: {
    title: "Contact form inquiries",
    lead: "Your site’s server passes on what its form receives. As you read each message, you can set its status and keep notes only you see.",
    alt: "An inquiry from a library inviting the author to a reading, marked Replied, with a private note underneath",
  },
  spaces: {
    title: "One login, a space for each site",
    lead: "Your blog, your reading log and your portfolio can share one server. Each space has its own content, media and keys, and you can export one and import it on another server.",
    alt: "The spaces page with three spaces: journal, reading-log and portfolio",
  },
  models: {
    title: "Models as code",
    lead: "Your schema lives in your site’s repository. Deploy a schema change and the form in the admin UI follows.",
    formAlt: "The editor for a post, with title, slug, cover and excerpt fields in the order the code declares them",
  },
  reading: {
    title: "Reading it from your site",
    lead: "The TypeScript client runs on Node, Deno, Bun and edge runtimes, and uses nothing but fetch.",
    points: [
      ["References on request", "Name them in include and they arrive as whole contents instead of ids."],
      ["Webhooks for each change", "Publish a post and koya tells your site which one, so it can revalidate that page alone."],
      ["A plain REST API", "It is described in OpenAPI 3.1, for any other language."],
    ],
  },
  start: {
    title: "Quick start",
    lead: "You need Docker, and a site to put the content in.",
    steps: [
      { title: "Run the server", body: "The secret is your login password, so keep it in a password manager." },
      { title: "Make a space and its keys", body: "Open localhost:3100, log in, and create a space for your site. Its Auth Keys page makes the keys that go in your site’s .env." },
      { title: "Deploy your models", body: "Write koya.config.ts, add the koya commands to your npm scripts, then plan and deploy." },
    ],
    more: "The README has the full walkthrough",
    copy: "Copy",
    copied: "Copied",
    copyFailed: "Select and copy it",
  },
  footer: {
    links: { github: "GitHub", releases: "Releases" },
  },
};

export type Content = typeof en;

const ja: Content = {
  meta: {
    title: "koya | 自分で動かす、小さなヘッドレスCMS",
    description:
      "koyaは、個人利用に特化した、オープンソースでセルフホスト型のヘッドレスCMSです。モデルは型付きのコードで書き、サーバーはDockerイメージひとつ、データはボリュームひとつにまとまります。",
  },
  skip: "本文へ移動",
  nav: { start: "はじめかた", other: "English", otherLabel: "Read in English" },
  hero: {
    title: ["コンテンツは、", "自分の小屋に。"],
    // \u200b marks where a line may break: browsers do not agree on phrases in Japanese.
    lead: "koyaは、個人利用に\u200b特化した、オープンソースで\u200bセルフホスト型の\u200b小さな\u200bヘッドレスCMSです。\nコンテンツは\u200b管理画面で\u200b編集し、モデルは\u200bコードで\u200b定義します。",
    start: "はじめる",
    github: "GitHubで見る",
    alt: "koyaの管理画面。旅日誌の記事11件が、公開状態、タイトル、スラッグ、カバー写真、抜粋とともに並んでいる",
  },
  writing: {
    title: "管理画面",
    lead: "リッチテキストも画像も、ほかの記事への参照も、繰り返しのブロックも、ひとつの素直なフォームで編集します。",
    editorAlt: "海沿いの鈍行列車についての記事を開いたリッチテキストエディター。下にタグが並んでいる",
    mobileAlt: "同じ記事をスマートフォンで開いた画面",
    historyTitle: "下書きと履歴",
    historyBody:
      "公開中の記事も下書きとして直し、自分のサイトでプレビューしてから公開できます。履歴を残す設定にしておけば、保存した版を開いて元に戻せます。",
    historyAlt: "記事の履歴。保存された6つの版に、日時と復元ボタンが付いている",
    mediaTitle: "メディアライブラリ",
    mediaBody: "画像はまとめてアップロードでき、同じスペースのどの記事からも選べます。保存先は自分のサーバーです。",
    mediaAlt: "旅の写真16枚が並ぶメディアライブラリ",
  },
  inquiries: {
    title: "お問い合わせの管理",
    lead: "サイトのフォームに届いた内容を、サイトのサーバーからkoyaへ送ります。メッセージを確認しながら、対応状況を付けたり、自分用のメモを残したりできます。",
    alt: "図書館から朗読会への招待が届いたお問い合わせ。「返信済み」の状態で、下に自分用のメモがある",
  },
  spaces: {
    title: "サイトごとのスペース",
    lead: "自分のブログも、読書記録も、ポートフォリオも、1台のサーバーに置けます。コンテンツとメディアとキーはスペースごとに分かれ、書き出して別のサーバーへ移すこともできます。",
    alt: "スペースの一覧。journal、reading-log、portfolioの3つがある",
  },
  models: {
    title: "コードで書くモデル",
    lead: "スキーマはサイトのリポジトリに置きます。スキーマの変更をデプロイすると、そのまま入力フォームに反映されます。",
    formAlt: "記事の編集画面。コードに書いた順に、title、slug、cover、excerptの入力欄が並んでいる",
  },
  reading: {
    title: "サイトからの読み込み",
    lead: "TypeScriptのクライアントは、Node、Deno、Bun、エッジ環境で動きます。実行時に使うのはfetchだけです。",
    points: [
      ["参照の埋め込み", "includeに名前を書いた参照は、IDの代わりに中身ごと返ります。"],
      ["変更ごとのWebhook", "記事を公開すると、どの記事かをサイトに知らせます。サイトはそのページだけを再検証できます。"],
      ["素直なREST API", "OpenAPI 3.1の定義があるので、ほかの言語からも使えます。"],
    ],
  },
  start: {
    title: "はじめかた",
    lead: "必要なのは、Dockerと、コンテンツを載せるサイトです。",
    steps: [
      { title: "サーバーを起動する", body: "シークレットはログインのパスワードになります。パスワードマネージャーに保管してください。" },
      { title: "スペースとキーを作る", body: "localhost:3100を開いてログインし、サイト用のスペースを作ります。サイトの.envに書くキーは、スペースの「認証キー」のページで作ります。管理画面は最初は英語なので、日本語にするにはSettings → Generalで切り替えます。" },
      { title: "モデルをデプロイする", body: "koya.config.tsを書き、npmスクリプトにkoyaのコマンドを加えたら、planで確認してデプロイします。" },
    ],
    more: "詳しい手順はREADMEへ(英語)",
    copy: "コピー",
    copied: "コピーしました",
    copyFailed: "選択してコピーしてください",
  },
  footer: {
    links: { github: "GitHub", releases: "リリース" },
  },
};

export const content: Record<Locale, Content> = { en, ja };

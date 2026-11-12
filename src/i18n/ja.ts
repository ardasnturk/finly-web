import type { BaseDictionary } from "./types";

export const ja: BaseDictionary = {
  meta: {
    title: "Finly – iPhone と Apple Watch のための家計簿・予算管理",
    description:
      "「コーヒー 480」と入力、銀行のSMSを貼り付け、明細を取り込むだけ。Finly がすべて iPhone 上で記録します。予算、上限、レポート、サブスク管理。銀行ログイン不要、広告なし。",
  },
  nav: {
    features: "機能",
    automation: "自動化",
    privacy: "プライバシー",
    pro: "Pro",
    faq: "よくある質問",
    download: "ダウンロード",
    language: "言語",
    menu: "メニュー",
    skip: "本文へスキップ",
  },
  appStore: { small: "ダウンロード", large: "App Store" },
  footer: {
    tagline: "iPhone と Apple Watch のための、シンプルでプライベートな家計簿。",
    product: "製品",
    legal: "法的情報",
    privacy: "プライバシーポリシー",
    terms: "利用規約",
    support: "サポート",
    rights: "All rights reserved.",
  },
  legal: {
    updated: "最終更新日：2026 年 10 月 13 日",
    back: "ホームに戻る",
    privacyTitle: "プライバシーポリシー",
    privacyIntro:
      "本ポリシーは、Arda Sentürk が開発した iPhone および Apple Watch 用アプリ Finly（以下「Finly」「本アプリ」）が情報をどのように扱うかを説明します。要点：Finly はあなたの個人データを収集しません。",
    privacySections: [
      { title: "1. 収集するデータ", paragraphs: ["ありません。Finly にはユーザーアカウント、解析、広告、トラッキングはありません。本アプリで作成した記録、予算、目標、カテゴリ、メモなどのコンテンツを当方が受け取ることはありません。"] },
      { title: "2. デバイスに保存されるデータ", paragraphs: ["入力した内容はすべて iPhone にローカル保存され、Apple Watch アプリを使う場合は iPhone と Apple Watch の間で直接転送されます。データはアプリ内から、またはアプリを削除することでいつでも消去できます。"] },
      { title: "3. iCloud 同期と家族共有（任意）", paragraphs: ["iCloud 同期をオンにすると、データは Apple が提供するあなた専用の iCloud データベースに保存されます。読み取れるのはあなたの Apple アカウントでサインインしたデバイスのみで、開発者はアクセスできません。", "家族共有を使う場合、共有を選んだ記録と目標はあなたの iCloud に保存され、招待した人が閲覧できます。共有はいつでも停止できます。iCloud には Apple のプライバシーポリシーが適用されます。"] },
      { title: "4. 為替レート", paragraphs: ["通貨換算のため、Finly は欧州中央銀行のレートを公開している Frankfurter サービス（api.frankfurter.dev）から公開の日次レート表をダウンロードします。このリクエストにはあなたや記録に関する情報は含まれません。一般的なインターネット通信と同様、提供者は IP アドレスを確認できます。手動レートに切り替えると無効にできます。"] },
      { title: "5. カメラ、Face ID、通知", paragraphs: ["カメラはレシートを読み取るときにのみ使用され、画像はデバイス上で処理され、保存やアップロードはされません。Face ID は iOS が管理し、Finly は認証の成否のみを受け取ります。リマインダーはデバイス上で予約されるローカル通知です。"] },
      { title: "6. デバイス上のインテリジェンス", paragraphs: ["レシート認識、アシスタント、カテゴリ提案は Apple のデバイス上のフレームワークを使用します。データが当方や第三者の AI サービスに送信されることはありません。"] },
      { title: "7. 購入", paragraphs: ["サブスクリプションと購入は Apple が処理します。当方があなたの氏名、支払い情報、Apple アカウント情報を受け取ることはなく、本アプリが知るのは有効なプランのみです。"] },
      { title: "8. バックアップと書き出し", paragraphs: ["バックアップおよび書き出しファイルはデバイス上で作成され、あなたが選んだ場所にのみ保存・共有されます。パスワード付きバックアップは AES-256-GCM で暗号化され、忘れたパスワードを当方が復元することはできません。"] },
      { title: "9. 子ども", paragraphs: ["Finly は 13 歳未満の子どもを対象としておらず、子どもを含め誰からも意図的にデータを収集しません。"] },
      { title: "10. 変更とお問い合わせ", paragraphs: ["本ポリシーを変更する場合は、このページと上記の日付を更新します。ご質問は support@ardasnturk.com までお寄せください。"] },
    ],
    termsTitle: "利用規約",
    termsIntro: "Finly は、Apple の標準使用許諾契約（EULA）および以下の条件に基づいてライセンスされます。",
    termsSections: [
      { title: "1. ライセンス", paragraphs: ["Finly の利用には Apple の標準 EULA が適用されます：https://www.apple.com/legal/internet-services/itunes/dev/stdeula/"] },
      { title: "2. Finly Pro サブスクリプション", paragraphs: ["Finly Pro は自動更新サブスクリプション（月額・3 か月・年額）または買い切りでご利用いただけます。代金は購入確定時、または無料トライアル終了時に Apple アカウントに請求されます。", "サブスクリプションは、現在の期間終了の 24 時間以上前に解約しない限り自動的に更新されます。管理や解約は Apple アカウントの設定から行えます。サブスクリプションを購入すると、無料トライアルの未使用期間は失効します。返金は Apple が対応します。"] },
      { title: "3. 金融アドバイスではありません", paragraphs: ["Finly はご自身の支出の記録と把握を助けるものです。金融、税務、投資に関する助言は行いません。為替レートは参考値であり、銀行のレートと異なる場合があります。"] },
      { title: "4. データについて", paragraphs: ["データはあなたのものです。iCloud 同期や書き出し・バックアップ機能などを使ったバックアップはご自身の責任で行ってください。"] },
      { title: "5. お問い合わせ", paragraphs: ["本規約に関するご質問：support@ardasnturk.com"] },
    ],
  },
  support: {
    title: "サポート",
    intro: "うまく動かないことや、Finly をもっと良くするアイデアはありますか？ぜひお聞かせください。",
    emailLabel: "メールで問い合わせる",
    emailHint: "不具合のご報告には iPhone の機種と iOS のバージョンを添えてください。パスワードや銀行情報は絶対に送らないでください。",
    topics: [
      { title: "購入を復元", text: "アプリの「設定」›「Finly Pro」を開き、「購入を復元」をタップしてください。Pro を購入したときと同じ Apple アカウントを使用してください。" },
      { title: "iCloud 同期", text: "すべてのデバイスで iCloud にサインインしていることを確認し、各デバイスで Finly ›「設定」›「iCloud 同期」をオンにしてください。" },
      { title: "Apple Watch", text: "インストール後、iPhone で Finly を一度開くと、通貨とカテゴリが Watch に送られます。" },
      { title: "新しい iPhone への移行", text: "iCloud 同期を使うか、「設定」›「バックアップ」でバックアップを作成し、新しい iPhone でそのファイルを開いてください。" },
    ],
  },
};

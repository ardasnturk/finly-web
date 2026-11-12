import type { BaseDictionary } from "./types";

export const zh: BaseDictionary = {
  meta: {
    title: "Finly – 适用于 iPhone 和 Apple Watch 的记账与预算应用",
    description:
      "输入“咖啡 28”、粘贴银行短信或导入账单：Finly 在你的 iPhone 上完成记录。预算、限额、报告和订阅一应俱全。无需登录银行，没有广告。",
  },
  nav: {
    features: "功能",
    automation: "自动化",
    privacy: "隐私",
    pro: "Pro",
    faq: "常见问题",
    download: "下载",
    language: "语言",
    menu: "菜单",
    skip: "跳到正文",
  },
  appStore: { small: "下载于", large: "App Store" },
  footer: {
    tagline: "适用于 iPhone 和 Apple Watch 的简单、私密的记账应用。",
    product: "产品",
    legal: "法律",
    privacy: "隐私政策",
    terms: "使用条款",
    support: "支持",
    rights: "保留所有权利。",
  },
  legal: {
    updated: "最后更新：2026 年 11 月 12 日",
    back: "返回首页",
    privacyTitle: "隐私政策",
    privacyIntro: "本政策说明由 Arda Sentürk 开发的 iPhone 和 Apple Watch 应用 Finly（“Finly”或“本应用”）如何处理你的信息。简而言之：Finly 不收集你的个人数据。",
    privacySections: [
      { title: "1. 我们收集的数据", paragraphs: ["我们不收集你的个人数据。没有用户账户、广告或跟踪，我们也不会收到你在应用中创建的记录、预算、目标、类别、备注、银行短信、账单或任何其他内容。", "为了解哪些功能被使用，Finly 会向 Mixpanel（数据存储在欧盟）发送匿名使用统计：操作名称（例如“导入了账单”或“显示了 Pro 页面”）、“支出”或“PDF”等粗略标签、数量、应用版本以及是否开通 Pro。这些统计关联到安装时生成的随机标识符；它不是你的 Apple 账户、设备标识符或广告标识符，重新安装后会重置。不会发送金额、标题、商家、短信、文件、设备型号、操作系统或位置，并要求 Mixpanel 不根据你的 IP 地址推断位置。统计数据不会与你的身份关联，也不会用于广告或跟踪。", "你可以随时在“设置 › 安全 › 共享匿名使用情况”中关闭。关闭后，标识符和尚未发送的统计也会被删除。"] },
      { title: "2. 保存在你设备上的数据", paragraphs: ["你输入的所有内容都保存在你的 iPhone 本地；如果使用 Apple Watch 应用，数据会在 iPhone 与手表之间直接传输。你可以随时在应用内或通过删除应用来删除所有数据。"] },
      { title: "3. iCloud 同步与家人共享（可选）", paragraphs: ["开启 iCloud 同步后，你的数据会保存在 Apple 提供的私有 iCloud 数据库中。只有登录了你的 Apple 账户的设备可以读取，开发者无法访问。", "使用家人共享时，你选择共享的记录和目标会保存在你的 iCloud 中，并对你邀请的人可见。你可以随时停止共享。iCloud 适用 Apple 的隐私政策。"] },
      { title: "4. 汇率", paragraphs: ["为换算货币，Finly 会从发布欧洲中央银行汇率的 Frankfurter 服务（api.frankfurter.dev）下载公开的每日汇率表。该请求不包含任何关于你或你记录的信息。与所有网络请求一样，服务提供方可以看到你的 IP 地址。切换为手动汇率即可关闭此功能。"] },
      { title: "5. 相机、面容 ID 与通知", paragraphs: ["相机仅在扫描小票时使用；图像在设备上处理，不会被保存或上传。面容 ID 由 iOS 管理，Finly 只知道验证是否成功。提醒是在你设备上安排的本地通知。"] },
      { title: "6. 设备端智能", paragraphs: ["小票识别、助手和类别建议均使用 Apple 的设备端框架。你的数据不会发送给我们或第三方 AI 服务。", "你粘贴、分享或通过快捷指令自动化传入的银行短信，以及导入的账单（PDF、CSV、截图），都在设备上读取，其内容绝不会上传。"] },
      { title: "7. 购买", paragraphs: ["订阅和购买由 Apple 处理。我们不会收到你的姓名、付款信息或 Apple 账户信息；本应用只知道当前有效的方案。"] },
      { title: "8. 备份与导出", paragraphs: ["备份和导出文件在你的设备上创建，只会保存或分享到你选择的位置。密码保护的备份使用 AES-256-GCM 加密；我们无法找回遗忘的密码。"] },
      { title: "9. 儿童", paragraphs: ["Finly 不面向 13 岁以下儿童，也不会有意收集他们——或任何其他人——的数据。"] },
      { title: "10. 变更与联系方式", paragraphs: ["如本政策发生变更，我们会更新本页面及上方日期。如有疑问，请发邮件至 support@ardasnturk.com。"] },
    ],
    termsTitle: "使用条款",
    termsIntro: "Finly 依据 Apple 的标准许可应用程序最终用户许可协议（EULA）及以下条款授权你使用。",
    termsSections: [
      { title: "1. 许可", paragraphs: ["你对 Finly 的使用受 Apple 标准 EULA 约束：https://www.apple.com/legal/internet-services/itunes/dev/stdeula/"] },
      { title: "2. Finly Pro 订阅", paragraphs: ["Finly Pro 提供自动续期订阅（按月、按季或按年）以及一次性终身购买。确认购买时或免费试用结束时，将从你的 Apple 账户扣款。", "除非在当前周期结束前至少 24 小时取消，订阅将自动续期。你可以在 Apple 账户设置中管理或取消订阅。购买订阅后，免费试用中未使用的部分将失效。退款由 Apple 处理。"] },
      { title: "3. 不构成财务建议", paragraphs: ["Finly 帮助你记录和了解自己的支出，不提供财务、税务或投资建议。汇率仅供参考，可能与你银行使用的汇率不同。"] },
      { title: "4. 你的数据", paragraphs: ["你的数据归你所有。请自行负责备份，例如使用 iCloud 同步或导出与备份功能。"] },
      { title: "5. 联系方式", paragraphs: ["关于本条款的问题：support@ardasnturk.com。"] },
    ],
  },
  support: {
    title: "支持",
    intro: "遇到问题，或者有让 Finly 更好的想法？欢迎告诉我们。",
    emailLabel: "给我们发邮件",
    emailHint: "报告问题时请注明 iPhone 型号和 iOS 版本。切勿发送密码或银行信息。",
    topics: [
      { title: "恢复购买", text: "在应用中打开“设置”›“Finly Pro”，然后轻点“恢复购买”。请使用购买 Pro 时的同一个 Apple 账户。" },
      { title: "iCloud 同步", text: "确保每台设备都已登录 iCloud，并在每台设备上开启 Finly ›“设置”›“iCloud 同步”。" },
      { title: "Apple Watch", text: "安装后请在 iPhone 上打开一次 Finly，这样手表就会收到你的货币和类别。" },
      { title: "换用新 iPhone", text: "使用 iCloud 同步，或在“设置”›“备份”中创建备份，然后在新 iPhone 上打开该文件。" },
    ],
  },
};

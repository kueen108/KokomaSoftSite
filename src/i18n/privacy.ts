import type { Lang } from './translations';

export const privacy: Record<Lang, {
  title: string;
  lastUpdated: string;
  intro: (appName: string) => string;
  sections: { heading: string; content: string }[];
  contact: string;
}> = {
  ko: {
    title: '개인정보처리방침',
    lastUpdated: '최종 수정일: 2026년 5월 13일',
    intro: (appName) => `KokomaSoft(이하 "회사")는 ${appName}(이하 "앱") 이용자의 개인정보를 중요하게 생각하며, 관련 법령을 준수합니다. 본 개인정보처리방침은 앱이 수집하는 정보와 그 사용 방식에 대해 설명합니다.`,
    sections: [
      {
        heading: '1. 수집하는 개인정보 항목',
        content: '본 앱은 서비스 제공을 위해 최소한의 정보를 수집합니다. 자동으로 수집되는 정보에는 기기 정보(기기 모델, OS 버전), 앱 사용 로그, 광고 식별자(Google Advertising ID) 등이 포함될 수 있습니다. 회원가입이 필요한 경우 이메일 주소 등의 정보가 추가로 수집될 수 있습니다.',
      },
      {
        heading: '2. 개인정보의 수집 및 이용 목적',
        content: '수집된 정보는 앱 서비스 제공 및 개선, 맞춤형 콘텐츠 제공, 광고 게재, 오류 분석 및 서비스 안정성 확보, 이용자 문의 대응을 위해 사용됩니다.',
      },
      {
        heading: '3. 개인정보의 보유 및 이용 기간',
        content: '이용자의 개인정보는 수집 목적이 달성된 후 지체 없이 파기합니다. 단, 관련 법령에 의해 보존이 필요한 경우 해당 기간 동안 보관합니다.',
      },
      {
        heading: '4. 개인정보의 제3자 제공',
        content: '회사는 이용자의 동의 없이 개인정보를 제3자에게 제공하지 않습니다. 다만, 앱 내 광고 서비스를 위해 Google AdMob 등의 광고 파트너가 광고 식별자 등의 정보를 수집할 수 있습니다.',
      },
      {
        heading: '5. 광고 및 분석 서비스',
        content: '본 앱은 Google AdMob을 통한 광고 서비스를 사용할 수 있으며, Google Firebase Analytics를 통해 앱 사용 통계를 수집할 수 있습니다. 이러한 서비스는 각각의 개인정보처리방침에 따라 운영됩니다.',
      },
      {
        heading: '6. 이용자의 권리',
        content: '이용자는 언제든지 개인정보의 열람, 수정, 삭제를 요청할 수 있습니다. 광고 식별자는 기기 설정에서 재설정하거나 비활성화할 수 있습니다.',
      },
      {
        heading: '7. 개인정보처리방침의 변경',
        content: '본 방침은 법령 또는 서비스 변경에 따라 수정될 수 있으며, 변경 시 앱 내 공지를 통해 알려드립니다.',
      },
    ],
    contact: '개인정보 관련 문의는 아래 이메일로 연락해 주세요.',
  },
  en: {
    title: 'Privacy Policy',
    lastUpdated: 'Last updated: May 13, 2026',
    intro: (appName) => `KokomaSoft ("Company") values the privacy of ${appName} ("App") users and complies with applicable laws and regulations. This Privacy Policy explains what information the App collects and how it is used.`,
    sections: [
      {
        heading: '1. Information We Collect',
        content: 'The App collects minimal information necessary to provide its services. Automatically collected information may include device information (device model, OS version), app usage logs, and advertising identifiers (Google Advertising ID). If account registration is required, additional information such as email addresses may be collected.',
      },
      {
        heading: '2. How We Use Information',
        content: 'Collected information is used to provide and improve app services, deliver personalized content, display advertisements, analyze errors and ensure service stability, and respond to user inquiries.',
      },
      {
        heading: '3. Data Retention',
        content: 'Personal information is deleted without delay once the purpose of collection has been fulfilled. However, if retention is required by applicable laws, the information will be stored for the legally mandated period.',
      },
      {
        heading: '4. Sharing with Third Parties',
        content: 'The Company does not share personal information with third parties without user consent. However, advertising partners such as Google AdMob may collect advertising identifiers and related information for in-app advertising purposes.',
      },
      {
        heading: '5. Advertising and Analytics',
        content: 'The App may use advertising services through Google AdMob and collect app usage statistics through Google Firebase Analytics. These services operate under their respective privacy policies.',
      },
      {
        heading: '6. Your Rights',
        content: 'Users may request access to, correction of, or deletion of their personal information at any time. Advertising identifiers can be reset or disabled through device settings.',
      },
      {
        heading: '7. Changes to This Policy',
        content: 'This policy may be updated due to changes in laws or services. Any changes will be notified through in-app announcements.',
      },
    ],
    contact: 'For privacy-related inquiries, please contact us at the email below.',
  },
  zh: {
    title: '隐私政策',
    lastUpdated: '最后更新：2026年5月13日',
    intro: (appName) => `KokomaSoft（以下简称"公司"）重视${appName}（以下简称"应用"）用户的隐私，并遵守相关法律法规。本隐私政策说明应用收集的信息及其使用方式。`,
    sections: [
      {
        heading: '1. 我们收集的信息',
        content: '本应用收集提供服务所需的最少信息。自动收集的信息可能包括设备信息（设备型号、操作系统版本）、应用使用日志和广告标识符（Google Advertising ID）。如需注册账户，可能会额外收集电子邮件地址等信息。',
      },
      {
        heading: '2. 信息使用目的',
        content: '收集的信息用于提供和改进应用服务、提供个性化内容、展示广告、分析错误并确保服务稳定性，以及回应用户咨询。',
      },
      {
        heading: '3. 数据保留',
        content: '个人信息在收集目的达成后将立即删除。但如法律要求保留，将在法定期限内保存。',
      },
      {
        heading: '4. 向第三方提供信息',
        content: '未经用户同意，公司不会向第三方提供个人信息。但广告合作伙伴（如Google AdMob）可能会为应用内广告目的收集广告标识符等信息。',
      },
      {
        heading: '5. 广告与分析服务',
        content: '本应用可能通过Google AdMob使用广告服务，并通过Google Firebase Analytics收集应用使用统计数据。这些服务按照各自的隐私政策运营。',
      },
      {
        heading: '6. 您的权利',
        content: '用户可以随时请求查阅、更正或删除其个人信息。广告标识符可以通过设备设置重置或停用。',
      },
      {
        heading: '7. 政策变更',
        content: '本政策可能因法律或服务变更而更新。任何变更将通过应用内通知告知。',
      },
    ],
    contact: '如有隐私相关问题，请通过以下邮箱联系我们。',
  },
  ja: {
    title: 'プライバシーポリシー',
    lastUpdated: '最終更新日：2026年5月13日',
    intro: (appName) => `KokomaSoft（以下「当社」）は、${appName}（以下「アプリ」）のユーザーのプライバシーを重視し、関連法令を遵守しています。本プライバシーポリシーは、アプリが収集する情報とその使用方法について説明します。`,
    sections: [
      {
        heading: '1. 収集する情報',
        content: '本アプリは、サービス提供に必要な最小限の情報を収集します。自動的に収集される情報には、デバイス情報（デバイスモデル、OSバージョン）、アプリ使用ログ、広告識別子（Google Advertising ID）などが含まれる場合があります。アカウント登録が必要な場合、メールアドレスなどの情報が追加で収集されることがあります。',
      },
      {
        heading: '2. 情報の利用目的',
        content: '収集された情報は、アプリサービスの提供・改善、パーソナライズされたコンテンツの提供、広告の表示、エラー分析・サービス安定性の確保、ユーザーからのお問い合わせ対応のために使用されます。',
      },
      {
        heading: '3. データの保持期間',
        content: '個人情報は、収集目的が達成された後、遅滞なく削除されます。ただし、関連法令により保存が必要な場合は、法定期間中保管されます。',
      },
      {
        heading: '4. 第三者への情報提供',
        content: '当社は、ユーザーの同意なく個人情報を第三者に提供しません。ただし、Google AdMobなどの広告パートナーが、アプリ内広告のために広告識別子などの情報を収集する場合があります。',
      },
      {
        heading: '5. 広告・分析サービス',
        content: '本アプリは、Google AdMobによる広告サービスを使用し、Google Firebase Analyticsによるアプリ使用統計を収集する場合があります。これらのサービスは、それぞれのプライバシーポリシーに従って運営されます。',
      },
      {
        heading: '6. ユーザーの権利',
        content: 'ユーザーはいつでも個人情報の閲覧、修正、削除を要求できます。広告識別子は、デバイスの設定からリセットまたは無効化できます。',
      },
      {
        heading: '7. ポリシーの変更',
        content: '本ポリシーは、法令またはサービスの変更に伴い更新される場合があります。変更がある場合は、アプリ内のお知らせでお伝えします。',
      },
    ],
    contact: 'プライバシーに関するお問い合わせは、以下のメールアドレスまでご連絡ください。',
  },
};

export const appPrivacySections: Partial<Record<string, Record<Lang, { heading: string; content: string }[]>>> = {
  ungyeol: {
    ko: [
      {
        heading: '왕꽃선녀 AI 풀이 기능 안내',
        content: '왕꽃선녀는 오늘 운세, 현재 대운, 자유 질문, 타로, 궁합, 히스토리 기능 제공을 위해 생년월일시, 성별, 출생 도시, 질문 및 상황 입력, 선택한 타로 카드, 궁합 대상자의 생년월일시와 별칭, AI가 생성한 풀이 결과를 처리할 수 있습니다. 모든 풀이는 엔터테인먼트 목적의 참고 정보이며, 만 14세 미만 사용자는 가입할 수 없습니다.',
      },
    ],
    en: [
      {
        heading: 'Ungyeol AI Reading Features',
        content: 'Ungyeol may process birth details, gender, birth city, free-form question text, selected tarot cards, another person’s birth details and nickname for compatibility, and AI-generated reading results to provide daily fortune, current major fortune, free-form question, tarot, compatibility, and history features. All readings are for entertainment and reflection only, and users under 14 are not allowed to sign up.',
      },
    ],
    zh: [
      {
        heading: 'Ungyeol AI 解读功能说明',
        content: 'Ungyeol 可能会处理出生信息、性别、出生城市、自由提问文字、所选塔罗牌、配对对象的出生信息和昵称，以及 AI 生成的解读结果，以提供每日运势、当前大运、自由提问、塔罗、配对和历史记录功能。所有解读仅用于娱乐和自我反思，14 岁以下用户不可注册。',
      },
    ],
    ja: [
      {
        heading: 'Ungyeol AI鑑定機能について',
        content: 'Ungyeolは、今日の運勢、現在の大運、自由質問、タロット、相性、履歴機能を提供するため、生年月日時、性別、出生都市、質問や状況の入力、選択したタロットカード、相性相手の生年月日時とニックネーム、AIが生成した鑑定結果を処理する場合があります。すべての鑑定はエンターテインメントと振り返り目的の参考情報であり、14歳未満のユーザーは登録できません。',
      },
    ],
  },
  lifepension: {
    ko: [
      {
        heading: '인생연금 720 기능 데이터 안내',
        content: '인생연금 720은 연금복권720+ 당첨 확인, QR 스캔, 구매 번호 저장, 통계 분석, 알림, 클라우드 동기화 기능을 제공하기 위해 사용자가 저장한 복권 번호, 메모, 즐겨찾기, QR 스캔 이력, 알림 설정, 선택한 동기화 계정 정보를 처리할 수 있습니다. 본 앱은 복권 당첨을 보장하지 않으며, 통계와 추천 결과는 참고용 정보입니다.',
      },
    ],
    en: [
      {
        heading: 'Life Pension 720 Feature Data',
        content: 'Life Pension 720 may process saved lottery numbers, memos, favorites, QR scan history, notification settings, and selected sync account information to provide Pension Lottery 720+ result checks, QR scanning, saved numbers, statistics, alerts, and cloud sync features. The App does not guarantee lottery winnings; statistics and recommendations are reference information only.',
      },
    ],
    zh: [
      {
        heading: '人生年金 720 功能数据说明',
        content: '人生年金 720 可能会处理已保存的彩票号码、备注、收藏、QR 扫描历史、通知设置和所选同步账号信息，以提供 Pension Lottery 720+ 结果查询、QR 扫描、号码保存、统计、提醒和云同步功能。本应用不保证中奖；统计和推荐结果仅供参考。',
      },
    ],
    ja: [
      {
        heading: '人生年金 720 の機能データについて',
        content: '人生年金 720 は、Pension Lottery 720+ の結果確認、QRスキャン、保存番号、統計、通知、クラウド同期機能を提供するため、保存した宝くじ番号、メモ、お気に入り、QRスキャン履歴、通知設定、選択した同期アカウント情報を処理する場合があります。本アプリは当選を保証するものではなく、統計とおすすめ結果は参考情報です。',
      },
    ],
  },
};

export const appPrivacySectionOverrides: Partial<Record<string, Record<Lang, { heading: string; content: string }[]>>> = {
  harugarden: {
    ko: [
      {
        heading: "1. 처리하는 정보",
        content: "하루 기록: 날짜, 선택한 기분, 표시한 활동, 한 줄 메모. 로그인하지 않으면 이 기록은 기기에만 저장되며 회사 서버로 보내지 않습니다.\n로그인 정보(선택): Google 또는 Apple로 로그인하면 이메일 주소, 이름, 프로필 사진 주소, 사용자 식별자를 처리하고, 하루 기록을 계정에 백업합니다. Apple 로그인에서 이메일을 가리면 가린 주소만 받습니다.\n자동으로 생성되는 정보: 기기 모델, OS 버전, 앱 사용 기록, 오류 기록, 앱 설치 식별자. 추적을 허용한 경우 광고 식별자(IDFA)도 처리됩니다.\n광고를 표시할 때 AdMob이 IP 주소로 대략적인 위치(국가나 도시 수준)를 추정할 수 있습니다.\n앱은 생년월일, 연락처, 사진을 수집하지 않고 기기의 위치 권한을 요청하지 않습니다.",
      },
      {
        heading: "2. 이용 목적",
        content: "하루 기록은 꽃밭과 기록 요약을 보여 주고, 로그인한 경우 백업하고 복원하는 데만 사용합니다. 기분, 활동, 메모는 광고에 사용하지 않습니다.\n자동으로 생성되는 정보는 사용 통계, 오류 해결, 광고 표시와 성과 측정에 사용합니다.",
      },
      {
        heading: "3. 함께 이용하는 서비스",
        content: "Google Firebase: 로그인, 기록 백업, 사용 통계, 오류 기록, 원격 설정.\nGoogle AdMob: 광고 표시와 측정. 추적을 허용하지 않아도 모든 기능을 쓸 수 있으며, 그 경우 맞춤형이 아닌 광고가 나옵니다.\nApple, Google: 선택한 로그인 처리.\n이 서비스들은 이용자의 국가 밖에 있는 서버에서 정보를 처리할 수 있으며, 각 회사의 개인정보처리방침이 함께 적용됩니다. 회사는 이 밖의 제3자에게 개인정보를 판매하거나 제공하지 않습니다. 법령에 따른 요청이 있는 경우는 예외입니다.",
      },
      {
        heading: "4. 보관과 삭제",
        content: "로그인하지 않은 기록은 앱에서 지우거나 앱을 삭제할 때까지 기기에 남습니다. 내 정보에서 내 데이터 삭제를 누르면 모두 지워집니다.\n로그인한 기록은 계정을 삭제할 때까지 보관합니다. 내 정보에서 계정 삭제를 누르면 계정과 서버, 기기의 기록이 지워집니다. 로그아웃만 하면 백업은 남습니다.\n같은 계정으로 KokomaSoft의 왕꽃선녀를 쓰는 경우 두 앱이 계정을 함께 쓰므로, 계정을 삭제하면 그 앱의 기록도 함께 지워집니다.\n앱을 쓸 수 없는 경우 아래 이메일로 삭제를 요청할 수 있습니다.",
      },
      {
        heading: "5. 이용자의 권리",
        content: "기록은 앱에서 언제든 보고 고치고 지울 수 있습니다. 추적 허용은 기기의 설정에서 바꿀 수 있습니다. 그 밖의 열람, 정정, 삭제 요청은 이메일로 받습니다.",
      },
      {
        heading: "6. 아동의 개인정보",
        content: "이 앱은 만 14세 미만 아동을 대상으로 하지 않으며, 만 14세 미만 아동의 개인정보를 알면서 수집하지 않습니다.",
      },
      {
        heading: "7. 방침의 변경",
        content: "내용이 바뀌면 이 페이지에 새 내용과 수정일을 올립니다.",
      },
    ],
    en: [
      {
        heading: "1. Information we process",
        content: "Daily records: the date, the mood you choose, the activities you mark, and your short note. If you do not sign in, these records stay on your device and are not sent to our servers.\nSign-in information (optional): if you sign in with Google or Apple, we process your email address, name, profile photo address, and user identifier, and back up your daily records to your account. If you hide your email with Apple, we receive only the hidden address.\nInformation created automatically: device model, OS version, app usage, crash records, and an app installation identifier. If you allow tracking, the advertising identifier (IDFA) is processed too.\nWhen showing ads, AdMob may estimate your general location, such as country or city, from the IP address.\nThe app does not collect your birth date, contacts, or photos, and does not ask for location permission.",
      },
      {
        heading: "2. How we use it",
        content: "Daily records are used only to show your garden and summaries and, if you sign in, to back them up and restore them. Your moods, activities, and notes are not used for advertising.\nInformation created automatically is used for usage statistics, fixing errors, and showing and measuring ads.",
      },
      {
        heading: "3. Services we use",
        content: "Google Firebase: sign-in, backup, usage statistics, crash records, and remote settings.\nGoogle AdMob: showing and measuring ads. Every feature works if you do not allow tracking. You then see ads that are not personalized.\nApple and Google: the sign-in you choose.\nThese services may process information on servers outside your country, and their own privacy policies also apply. We do not sell or give personal information to other third parties, except where the law requires it.",
      },
      {
        heading: "4. Retention and deletion",
        content: "Records made without signing in stay on your device until you delete them or remove the app. Delete My Data in Profile erases all of them.\nRecords in an account are kept until you delete the account. Delete Account in Profile erases the account and the records on our server and your device. Signing out keeps the backup.\nIf you use the same account in Ungyeol by KokomaSoft, both apps share it, so deleting the account also deletes your records in that app.\nIf you cannot use the app, you can ask for deletion at the email address below.",
      },
      {
        heading: "5. Your rights",
        content: "You can view, change, and delete your records in the app at any time. You can change the tracking permission in your device settings. Send any other request for access, correction, or deletion by email.",
      },
      {
        heading: "6. Children",
        content: "The app is not directed to children under 14, and we do not knowingly collect their personal information.",
      },
      {
        heading: "7. Changes",
        content: "If this policy changes, we will post the new text and date on this page.",
      },
    ],
    zh: [
      {
        heading: "1. 我们处理的信息",
        content: "每日记录：日期、所选心情、标记的活动和简短备注。未登录时，这些记录只保存在设备上，不会发送到我们的服务器。\n登录信息（可选）：使用 Google 或 Apple 登录时，我们会处理电子邮件地址、姓名、头像地址和用户标识符，并将每日记录备份到账号。若通过 Apple 隐藏邮箱，我们只会收到隐藏后的地址。\n自动生成的信息：设备型号、系统版本、应用使用情况、崩溃记录和应用安装标识符。如果您允许跟踪，还会处理广告标识符（IDFA）。\n展示广告时，AdMob 可能根据 IP 地址推测您的大致位置（如国家或城市）。\n本应用不收集出生日期、通讯录或照片，也不会请求位置权限。",
      },
      {
        heading: "2. 使用目的",
        content: "每日记录仅用于显示花园和汇总，以及在登录后进行备份和恢复。心情、活动和备注不会用于广告。\n自动生成的信息用于使用统计、修复错误以及展示和衡量广告。",
      },
      {
        heading: "3. 使用的服务",
        content: "Google Firebase：登录、备份、使用统计、崩溃记录和远程设置。\nGoogle AdMob：展示和衡量广告。不允许跟踪也可以使用全部功能，此时显示非个性化广告。\nApple 与 Google：处理您选择的登录方式。\n这些服务可能在您所在国家以外的服务器上处理信息，并适用各自的隐私政策。除法律要求外，我们不会向其他第三方出售或提供个人信息。",
      },
      {
        heading: "4. 保存与删除",
        content: "未登录时的记录会保留在设备上，直到您删除记录或卸载应用。在个人页面选择删除我的数据即可全部清除。\n账号中的记录会保留到您删除账号为止。在个人页面选择删除账号，会清除账号以及服务器和设备上的记录。仅退出登录时备份会保留。\n如果您在 KokomaSoft 的 Ungyeol 中使用同一账号，两个应用共用该账号，删除账号也会删除该应用中的记录。\n如果无法使用应用，可通过下方邮箱申请删除。",
      },
      {
        heading: "5. 您的权利",
        content: "您可以随时在应用中查看、修改和删除记录，并可在设备设置中更改跟踪权限。其他查阅、更正或删除请求请通过电子邮件联系我们。",
      },
      {
        heading: "6. 儿童",
        content: "本应用不面向 14 岁以下儿童，我们也不会在知情的情况下收集其个人信息。",
      },
      {
        heading: "7. 政策变更",
        content: "如政策有变更，我们会在本页面公布新内容和日期。",
      },
    ],
    ja: [
      {
        heading: "1. 取り扱う情報",
        content: "毎日の記録：日付、選んだ気分、印をつけた過ごし方、ひとことメモ。ログインしない場合、記録は端末にのみ保存され、当社のサーバーには送信されません。\nログイン情報（任意）：GoogleまたはAppleでログインすると、メールアドレス、名前、プロフィール写真のアドレス、ユーザー識別子を取り扱い、毎日の記録をアカウントにバックアップします。Appleでメールを非公開にした場合は、非公開用のアドレスのみを受け取ります。\n自動的に生成される情報：端末の機種、OSのバージョン、アプリの利用状況、クラッシュ記録、アプリのインストール識別子。トラッキングを許可した場合は広告識別子（IDFA）も取り扱います。\n広告を表示する際、AdMobがIPアドレスからおおよその位置（国や都市など）を推定する場合があります。\n生年月日、連絡先、写真は収集せず、位置情報の許可も求めません。",
      },
      {
        heading: "2. 利用目的",
        content: "毎日の記録は、花畑とまとめの表示、ログインした場合のバックアップと復元にのみ利用します。気分、過ごし方、メモを広告に利用することはありません。\n自動的に生成される情報は、利用統計、エラーの修正、広告の表示と測定に利用します。",
      },
      {
        heading: "3. 利用するサービス",
        content: "Google Firebase：ログイン、バックアップ、利用統計、クラッシュ記録、リモート設定。\nGoogle AdMob：広告の表示と測定。トラッキングを許可しなくてもすべての機能を利用でき、その場合はパーソナライズされない広告が表示されます。\nApple、Google：選択したログインの処理。\nこれらのサービスは、お住まいの国以外のサーバーで情報を処理する場合があり、各社のプライバシーポリシーも適用されます。法令に基づく場合を除き、当社がその他の第三者に個人情報を販売または提供することはありません。",
      },
      {
        heading: "4. 保管と削除",
        content: "ログインせずに作った記録は、記録を消すかアプリを削除するまで端末に残ります。プロフィールのデータ削除ですべて消去できます。\nアカウントの記録は、アカウントを削除するまで保管します。プロフィールのアカウント削除で、アカウントと、サーバーおよび端末の記録が消去されます。ログアウトだけの場合、バックアップは残ります。\n同じアカウントでKokomaSoftのUngyeolを利用している場合、両方のアプリがアカウントを共有するため、削除するとそのアプリの記録も削除されます。\nアプリを使えない場合は、下記のメールアドレスで削除を依頼できます。",
      },
      {
        heading: "5. 利用者の権利",
        content: "記録はアプリでいつでも確認、変更、削除できます。トラッキングの許可は端末の設定で変更できます。その他の開示、訂正、削除の依頼はメールで受け付けます。",
      },
      {
        heading: "6. 子どもの個人情報",
        content: "本アプリは14歳未満の子どもを対象としておらず、14歳未満の子どもの個人情報を故意に収集することはありません。",
      },
      {
        heading: "7. 変更",
        content: "内容が変わる場合は、このページに新しい内容と日付を掲載します。",
      },
    ],
  },
  checkme: {
    ko: [
      {
        heading: '1. 처리하는 정보',
        content: 'CheckMe는 카메라 기반 AI 바이브 체크 앱입니다. 앱은 사용자가 촬영하거나 선택한 사진, 분석 요청을 위해 최적화·압축된 이미지 데이터, 체크 타입, 생성된 점수·바이브 라벨·근거·추천 팁·공유 문구, 로컬 히스토리, 공유 카드 이미지, 앱 설정, 알림 및 광고 설정을 처리할 수 있습니다.',
      },
      {
        heading: '2. 이용 목적',
        content: '처리되는 정보는 사진 기반 컨디션·스타일·무드 피드백 제공, 촬영 가이드와 결과 화면 표시, 공유 카드 생성, 히스토리와 리포트 제공, 알림 및 앱 설정 유지, 광고 표시와 서비스 안정성 개선, 사용자 문의 대응을 위해 사용됩니다.',
      },
      {
        heading: '3. 사진 분석과 원격 AI 처리',
        content: '1.3.0 버전부터 점수는 기기에서 계산되며, 사진은 사용자가 앱에서 AI 코멘트를 허용한 경우에만 전송됩니다. 이 기능은 기본으로 꺼져 있고 메뉴에서 언제든지 끌 수 있습니다. 허용한 경우 앱은 네트워크와 AI 처리 비용을 줄이기 위해 사진을 적절한 크기로 리사이즈·압축하고 가능한 경우 메타데이터를 제거한 뒤 Cloudflare Worker로 전송합니다. Worker는 OpenAI 또는 호환 가능한 멀티모달 모델 제공자에게 분석 요청을 전달할 수 있습니다. API 키는 앱에 포함되지 않고 서버 측 Secret으로 관리됩니다. Cloudflare와 AI 제공자는 요청을 제한된 기간 동안 보관할 수 있습니다.',
      },
      {
        heading: '4. 로컬 저장과 삭제',
        content: '체크 히스토리, 리포트, 설정, 공유용 미리보기 이미지는 사용자의 기기에 저장될 수 있습니다. 사용자는 앱 내 삭제 기능으로 기록을 삭제할 수 있으며, Android 설정에서 앱 데이터를 삭제하거나 앱을 제거하면 로컬 데이터가 삭제됩니다. CheckMe는 원본 고해상도 사진을 서버에 보관하기 위한 서비스가 아닙니다.',
      },
      {
        heading: '5. 광고, 분석 및 제3자 서비스',
        content: 'CheckMe는 원격 분석을 위해 Cloudflare Worker와 외부 멀티모달 모델 제공자를 사용할 수 있습니다. 앱 안정성, 원격 설정, 사용 통계 분석을 위해 Firebase 서비스가 사용될 수 있으며, 광고 표시를 위해 Google Mobile Ads SDK, AdMob, Google UMP 동의 관리 기능이 광고 식별자, 기기 정보, 광고 노출 및 상호작용 정보를 처리할 수 있습니다.',
      },
      {
        heading: '6. 얼굴, 생체정보 및 민감 속성',
        content: 'CheckMe는 사용자를 식별하거나 생체 식별자를 생성·저장하기 위한 서비스가 아닙니다. 결과는 사진에서 보이는 조명, 프레이밍, 표정 신호, 스타일 인상에 기반한 참고용 피드백이며, 인종, 민족, 건강 상태, 정확한 나이, 매력도 또는 의학적 상태를 단정하도록 설계되지 않았습니다.',
      },
      {
        heading: '7. 보안, 아동 및 변경',
        content: '원격 분석이 사용되는 경우 네트워크 전송은 HTTPS를 사용합니다. CheckMe는 아동을 대상으로 하지 않으며, 미성년자의 사진 사용은 보호자의 동의와 지도가 필요합니다. 앱 기능, 데이터 처리 방식, 외부 서비스 사용이 변경되면 본 방침을 업데이트합니다.',
      },
      {
        heading: '8. CheckMe Plus 구매와 이전 버전',
        content: 'CheckMe Plus는 Google Play를 통해 판매됩니다. 결제는 Google이 처리하며, 앱은 구매가 유효한지만 확인하고 카드 정보를 받지 않습니다. 1.3.0 이전 버전은 익명 Firebase 사용자 ID를 만들고 랭킹을 위해 점수 전송을 시도했으나, 1.3.0부터는 둘 다 하지 않습니다. 이전 데이터의 삭제를 원하면 kokomasoft@gmail.com으로 요청할 수 있습니다.',
      },
    ],
    en: [
      {
        heading: '1. Information Processed',
        content: 'CheckMe is a camera-based AI vibe check app. The app may process photos you take or select, optimized and compressed image data needed for analysis, check type, generated scores, vibe labels, evidence, tips, share captions, local history, share card images, app preferences, notification settings, and ad preferences.',
      },
      {
        heading: '2. How Information Is Used',
        content: 'Information is used to provide photo-based condition, style, and mood feedback, show capture guidance and result screens, generate share cards, provide history and reports, maintain notifications and app settings, display ads, improve service stability, and respond to user inquiries.',
      },
      {
        heading: '3. Photo Analysis and Remote AI Processing',
        content: 'Since version 1.3.0, scores are calculated on your device, and a photo is sent only if you allow the AI comment in the app. This feature is off by default, and you can turn it off at any time in the menu. When it is allowed, the app resizes and compresses the photo to an appropriate size and, where possible, removes metadata to reduce network and AI processing cost before sending it to a Cloudflare Worker. The Worker may forward the analysis request to OpenAI or a compatible multimodal model provider. API keys are not included in the app and are managed as server-side secrets. Cloudflare and the AI provider may keep the request for a limited time.',
      },
      {
        heading: '4. Local Storage and Deletion',
        content: 'Check history, reports, preferences, and share preview images may be stored on your device. You can delete records in the app. Local data is deleted when you clear app data in Android settings or uninstall the app. CheckMe is not designed to store original full-resolution photos on its servers.',
      },
      {
        heading: '5. Ads, Analytics, and Third-Party Services',
        content: 'CheckMe may use Cloudflare Worker and an external multimodal model provider for remote analysis. Firebase services may be used for stability, remote configuration, and usage analytics. Google Mobile Ads SDK, AdMob, and Google UMP consent management may process advertising identifiers, device information, ad impressions, and ad interaction information to display ads.',
      },
      {
        heading: '6. Face, Biometric Data, and Sensitive Attributes',
        content: 'CheckMe is not a service for identifying users or creating or storing biometric identifiers. Results are reference feedback based on visible lighting, framing, expression signals, and style impression in the photo, and are not designed to determine race, ethnicity, health condition, exact age, attractiveness, or medical status.',
      },
      {
        heading: '7. Security, Children, and Changes',
        content: 'When remote analysis is used, network transmission uses HTTPS. CheckMe is not directed to children, and photos of minors should be used only with guardian consent and guidance. This policy will be updated if app features, data handling, or external service usage changes.',
      },
      {
        heading: '8. CheckMe Plus Purchases and Earlier Versions',
        content: 'CheckMe Plus is sold through Google Play. Google handles the payment, and the app only checks whether the purchase is active and does not receive card details. Versions before 1.3.0 created an anonymous Firebase user ID and tried to send scores for a ranking. Version 1.3.0 and later do neither. To ask for deletion of earlier data, write to kokomasoft@gmail.com.',
      },
    ],
    zh: [
      {
        heading: '1. 处理的信息',
        content: 'CheckMe 是一款基于相机的 AI vibe check 应用。应用可能会处理你拍摄或选择的照片、分析所需的优化和压缩图片数据、检查类型、生成的分数、vibe 标签、依据、建议、分享文案、本地历史记录、分享卡片图片、应用偏好设置、通知设置和广告偏好。',
      },
      {
        heading: '2. 使用目的',
        content: '这些信息用于提供基于照片的状态、风格和情绪反馈，显示拍摄指引和结果页面，生成分享卡片，提供历史记录和报告，维护通知和应用设置，展示广告，提升服务稳定性，并回应用户咨询。',
      },
      {
        heading: '3. 照片分析与远程 AI 处理',
        content: '自 1.3.0 版本起，分数在设备上计算，只有当你在应用内允许 AI 评论时才会发送照片。该功能默认关闭，你可以随时在菜单中关闭。允许后，应用会将照片调整到合适大小并压缩，并在可能的情况下移除元数据，以降低网络和 AI 处理成本，然后发送到 Cloudflare Worker。Worker 可能会将分析请求转发给 OpenAI 或兼容的多模态模型提供方。API 密钥不会包含在应用内，而是作为服务器端 Secret 管理。Cloudflare 和 AI 提供方可能会在有限时间内保留请求。',
      },
      {
        heading: '4. 本地保存与删除',
        content: '检查历史、报告、偏好设置和分享预览图片可能会保存在你的设备上。你可以在应用内删除记录。通过 Android 设置清除应用数据或卸载应用时，本地数据会被删除。CheckMe 并不是用于在服务器上保存原始完整分辨率照片的服务。',
      },
      {
        heading: '5. 广告、分析与第三方服务',
        content: 'CheckMe 可能会使用 Cloudflare Worker 和外部多模态模型提供方进行远程分析。Firebase 服务可能用于稳定性、远程配置和使用情况分析。Google Mobile Ads SDK、AdMob 和 Google UMP 同意管理功能可能会处理广告标识符、设备信息、广告展示和广告互动信息以展示广告。',
      },
      {
        heading: '6. 面部、生物识别信息和敏感属性',
        content: 'CheckMe 不是用于识别用户或创建、保存生物识别标识的服务。结果是基于照片中可见的光线、构图、表情信号和风格印象提供的参考反馈，并非用于判断种族、民族、健康状况、准确年龄、吸引力或医疗状态。',
      },
      {
        heading: '7. 安全、儿童与变更',
        content: '使用远程分析时，网络传输会使用 HTTPS。CheckMe 并非面向儿童；未成年人照片应仅在监护人同意和指导下使用。如应用功能、数据处理方式或外部服务使用发生变化，本政策将更新。',
      },
      {
        heading: '8. CheckMe Plus 购买与早期版本',
        content: 'CheckMe Plus 通过 Google Play 销售。付款由 Google 处理，应用仅检查购买是否有效，不会接收银行卡信息。1.3.0 之前的版本会创建匿名 Firebase 用户 ID，并尝试为排行榜发送分数；1.3.0 及之后的版本不再进行这两项操作。如需删除早期数据，请联系 kokomasoft@gmail.com。',
      },
    ],
    ja: [
      {
        heading: '1. 処理する情報',
        content: 'CheckMe は、カメラベースの AI vibe check アプリです。アプリは、ユーザーが撮影または選択した写真、分析に必要な最適化・圧縮済み画像データ、チェックタイプ、生成されたスコア、vibe ラベル、根拠、ヒント、共有用キャプション、ローカル履歴、共有カード画像、アプリ設定、通知設定、広告設定を処理する場合があります。',
      },
      {
        heading: '2. 利用目的',
        content: 'これらの情報は、写真にもとづくコンディション・スタイル・ムードのフィードバック提供、撮影ガイドと結果画面の表示、共有カード生成、履歴とレポート提供、通知とアプリ設定の維持、広告表示、サービス安定性の改善、ユーザーからのお問い合わせ対応に使用されます。',
      },
      {
        heading: '3. 写真分析とリモート AI 処理',
        content: 'バージョン 1.3.0 以降、スコアは端末上で計算され、写真はユーザーがアプリ内で AI コメントを許可した場合にのみ送信されます。この機能は初期状態でオフになっており、メニューからいつでもオフにできます。許可した場合、アプリはネットワークと AI 処理コストを抑えるため写真を適切なサイズにリサイズ・圧縮し、可能な場合はメタデータを削除してから Cloudflare Worker に送信します。Worker は OpenAI または互換性のあるマルチモーダルモデル提供者へ分析リクエストを転送する場合があります。API キーはアプリに含まれず、サーバー側 Secret として管理されます。Cloudflare と AI 提供者は、リクエストを限られた期間保持する場合があります。',
      },
      {
        heading: '4. ローカル保存と削除',
        content: 'チェック履歴、レポート、設定、共有プレビュー画像はユーザーの端末に保存される場合があります。ユーザーはアプリ内で記録を削除できます。Android 設定でアプリデータを削除する、またはアプリをアンインストールすると、ローカルデータは削除されます。CheckMe は元のフル解像度写真をサーバーに保存するためのサービスではありません。',
      },
      {
        heading: '5. 広告、分析、第三者サービス',
        content: 'CheckMe はリモート分析のため Cloudflare Worker と外部マルチモーダルモデル提供者を使用する場合があります。安定性、リモート設定、利用状況分析のため Firebase サービスを使用する場合があります。広告表示のため、Google Mobile Ads SDK、AdMob、Google UMP 同意管理機能が広告識別子、端末情報、広告表示および広告操作情報を処理する場合があります。',
      },
      {
        heading: '6. 顔、生体情報、センシティブ属性',
        content: 'CheckMe はユーザーを識別したり生体識別子を作成・保存したりするためのサービスではありません。結果は、写真で見える照明、フレーミング、表情のシグナル、スタイル印象にもとづく参考フィードバックであり、人種、民族、健康状態、正確な年齢、魅力度、医療状態を判断するようには設計されていません。',
      },
      {
        heading: '7. セキュリティ、子ども、変更',
        content: 'リモート分析が使用される場合、ネットワーク通信には HTTPS を使用します。CheckMe は子どもを対象としておらず、未成年者の写真は保護者の同意と指導のもとで使用してください。アプリ機能、データ処理方法、外部サービスの利用状況に変更がある場合、本ポリシーを更新します。',
      },
      {
        heading: '8. CheckMe Plus の購入と以前のバージョン',
        content: 'CheckMe Plus は Google Play を通じて販売されます。支払いは Google が処理し、アプリは購入が有効かどうかのみを確認し、カード情報は受け取りません。1.3.0 より前のバージョンは匿名の Firebase ユーザー ID を作成し、ランキングのためにスコアの送信を試みていましたが、1.3.0 以降はどちらも行いません。以前のデータの削除を希望する場合は、kokomasoft@gmail.com までご連絡ください。',
      },
    ],
  },
  glowup: {
    ko: [
      {
        heading: '1. 처리하는 정보',
        content: 'StyleCue은 계정 생성 없이 사용할 수 있는 사진 기반 스타일 리포트 앱입니다. 앱은 사용자가 촬영하거나 선택한 사진, 리포트 생성에 필요한 압축 이미지 데이터, 국가/언어 설정, 스타일 목표, 생성된 StyleCue 리포트 결과, 로컬 미리보기 이미지, 히스토리와 앱 설정을 처리할 수 있습니다. 광고 제공과 동의 관리를 위해 Google AdMob과 Google User Messaging Platform이 기기 식별자, 광고 상호작용, 진단 정보, 동의 선택 정보를 처리할 수 있습니다.',
      },
      {
        heading: '2. 이용 목적',
        content: '처리되는 정보는 사진 기반 스타일 리포트 생성, 사진 분위기·스타일 조화·그루밍·옷차림·촬영 팁 제공, 결과 화면 표시, 공유 이미지 생성, 로컬 히스토리 저장, 광고 표시와 측정, 광고 개인정보 선택 관리, 사용자 문의 대응을 위해 사용됩니다.',
      },
      {
        heading: '3. 사진 분석과 원격 AI 처리',
        content: '사용자가 리포트 생성을 요청하면 앱은 네트워크 비용과 처리 비용을 줄이기 위해 선택한 사진을 적절한 크기로 압축한 뒤 HTTPS를 통해 KokomaSoft StyleCue analysis server(Cloudflare Worker 기반 보안 스타일 리포트 프록시)로 전송합니다. 이 서버는 요청된 리포트를 생성하기 위해 현재 OpenAI의 AI 서비스를 사용할 수 있습니다. 앱에는 OpenAI API 키가 포함되지 않으며 서버 측 Secret으로 관리됩니다. StyleCue은 본인 사진 또는 사진에 보이는 모든 사람이 업로드와 리포트 생성에 명시적으로 동의한 사진만 분석하도록 설계되었습니다. 사용자는 매 분석 전 전송 데이터와 수신자를 확인하고 동의해야 하며, 확인하지 않으면 사진은 업로드되지 않습니다. 친구, 연락처 또는 다른 사람의 사진을 당사자 인지와 동의 없이 업로드해서는 안 됩니다.',
      },
      {
        heading: '4. 원본 사진과 로컬 저장',
        content: 'StyleCue은 리포트용으로 원본 고해상도 사진을 그대로 보관하지 않습니다. 생성된 리포트와 더 작은 로컬 미리보기 이미지는 사용자의 기기에 히스토리로 저장될 수 있습니다. 히스토리에서 리포트를 삭제하면 해당 로컬 미리보기 이미지도 함께 삭제됩니다. 앱을 삭제하거나 기기 설정에서 앱 데이터를 삭제하면 로컬 데이터가 삭제됩니다.',
      },
      {
        heading: '5. 제3자 서비스, 광고 및 동의',
        content: '원격 분석 기능 제공을 위해 KokomaSoft StyleCue analysis server와 외부 AI 모델 제공자인 OpenAI가 분석용 이미지 데이터와 요청 컨텍스트를 처리할 수 있습니다. KokomaSoft는 이 제공자가 요청된 리포트 생성 목적에 한해 데이터를 처리하고 동등하거나 적절한 수준의 개인정보 보호 및 보안 조치를 제공하도록 서비스 설정과 운영 절차를 관리합니다. 광고 표시, 측정, 보안, 동의 관리를 위해 Google AdMob과 Google User Messaging Platform이 광고 식별자, 기기 정보, 광고 표시와 상호작용 정보, 진단 정보, 동의 선택 정보를 처리할 수 있습니다. iOS에서는 사용자의 지역 및 동의 선택이 추적 권한 요청을 허용하는 경우에만 App Tracking Transparency 권한을 요청합니다. 추적 권한이 부여되지 않으면 광고 요청은 비개인화 처리로 설정됩니다.',
      },
      {
        heading: '6. 얼굴 데이터',
        content: 'StyleCue은 사용자가 선택하거나 촬영한 사진에서 동의한 대상이 선명하게 보이는지 여부, 얼굴 프레이밍, 조명, 그루밍, 헤어, 포즈 등 스타일 리포트 생성에 필요한 눈에 보이는 얼굴 관련 정보를 처리할 수 있습니다. StyleCue은 얼굴 템플릿, 얼굴 기하 정보, 얼굴인식 정보, 생체 식별자, 신원 확인 데이터를 생성, 수집 또는 저장하지 않습니다. 얼굴 관련 정보는 요청된 사진 기반 스타일 리포트와 해당 리포트의 안전성 확인을 위해서만 사용됩니다. 선택한 이미지는 이 목적을 위해 KokomaSoft StyleCue analysis server를 거쳐 OpenAI에 전송될 수 있습니다. 얼굴 관련 정보는 개인 식별, 인증, 사람 간 비교, 민감한 속성 추론, 자격 결정, 광고 타겟팅 또는 개인적 가치 평가에 사용되지 않습니다. iOS 앱은 리포트 생성 후 원본 고해상도 사진을 보관하지 않습니다. 생성된 리포트와 더 작은 로컬 미리보기 이미지는 사용자가 해당 리포트를 삭제하거나 앱을 삭제할 때까지 기기의 히스토리에 남을 수 있습니다. 운영 백엔드는 업로드된 이미지와 base64 이미지 페이로드가 애플리케이션 로그에 기록되지 않고 리포트를 생성하고 서비스를 보호하는 데 필요한 일시적인 시간 동안만 보관되도록 구성됩니다.',
      },
      {
        heading: '7. 보안, 아동 및 변경',
        content: '원격 분석이 사용되는 경우 네트워크 전송은 HTTPS를 사용합니다. StyleCue은 아동을 대상으로 하지 않으며, 미성년자의 사진 사용은 보호자의 동의와 지도가 필요합니다. 앱 기능, 데이터 처리 방식, 외부 서비스 사용이 변경되면 본 방침을 업데이트합니다.',
      },
    ],
    en: [
      {
        heading: '1. Information Processed',
        content: 'StyleCue is a photo-based style report app that can be used without creating an account. The app may process photos you take or select, compressed image data needed to create a report, country and language settings, style goals, generated style report results, local preview images, history, and app preferences. For ads and consent management, Google AdMob and Google User Messaging Platform may process device identifiers, ad interactions, diagnostic information, and consent choices.',
      },
      {
        heading: '2. How Information Is Used',
        content: 'Information is used to create photo-based style reports, provide photo mood, styling harmony, grooming, outfit, and photo tips, display results, generate share images, save local history, show and measure ads, manage ad privacy choices, and respond to user inquiries.',
      },
      {
        heading: '3. Photo Analysis and Remote AI Processing',
        content: 'When you request a report, the app compresses the selected photo to an appropriate size to reduce network and processing cost, then sends it over HTTPS to the KokomaSoft StyleCue analysis server, a secure Cloudflare Worker style-report proxy. That server may use OpenAI\'s AI service only to generate the requested report. OpenAI API keys are not included in the app and are managed as server-side secrets. StyleCue is designed to analyze only your own photo or a photo where every visible person has explicitly agreed to the upload and style report. Before each analysis, you must review the data sent and the recipients and then confirm; if you do not confirm, the photo is not uploaded. Do not upload photos of friends, contacts, or other people without their knowledge and consent.',
      },
      {
        heading: '4. Original Photos and Local Storage',
        content: 'StyleCue does not keep original full-resolution photos as report copies. Generated reports and smaller local preview images may be stored on your device in History. Deleting a report from History also removes its local preview image. Local data is deleted when you delete the app or clear the app data in device settings.',
      },
      {
        heading: '5. Third-Party Services, Ads, and Consent',
        content: 'The KokomaSoft StyleCue analysis server and the external AI model provider OpenAI may process analysis image data and request context to provide remote analysis. KokomaSoft manages service settings and operating procedures so these providers process data only for the requested report and provide the same or equivalent privacy and security protections. Google AdMob and Google User Messaging Platform may process advertising identifiers, device information, ad impressions and interactions, diagnostics, and consent choices to show, measure, secure, and manage ads. On iOS, StyleCue requests App Tracking Transparency permission only when the user\'s region and consent choices support a tracking permission request. If tracking permission is not granted, ad requests are configured for non-personalized publisher privacy treatment.',
      },
      {
        heading: '6. Face Data',
        content: 'Collection: StyleCue may process visible face-related information contained in a photo you choose or take, such as whether the consenting subject is clearly visible, face framing, lighting, grooming, hair, pose, and other visible styling signals needed to create the style report. StyleCue does not use Face ID, ARKit face tracking, face recognition, or identity verification, and does not create, collect, or store face templates, face geometry, faceprints, biometric identifiers, or persistent face identifiers. Use: Face-related information is used only to create the requested photo-based style report, provide styling, grooming, hair, lighting, framing, and photo-quality suggestions, and perform safety and consenting-subject photo checks for that report. StyleCue does not use face data to identify a person, authenticate a person, compare people, infer sensitive traits, make eligibility decisions, rank personal worth, or target advertising. Disclosure and sharing: The selected image is sent through the KokomaSoft StyleCue analysis server to OpenAI only to generate the requested report. It is not sold, shared with data brokers, or used for advertising targeting. Storage and retention: The iOS app does not keep the original full-resolution photo after creating the report. The generated report and a smaller local preview image may remain on the device in History until the user deletes that report or deletes the app. The production backend is configured so uploaded images and base64 image payloads are not written to application logs and are retained only for the transient time needed to generate and secure the report.',
      },
      {
        heading: '7. Security, Children, and Changes',
        content: 'When remote analysis is used, network transmission uses HTTPS. StyleCue is not directed to children, and photos of minors should be used only with guardian consent and guidance. This policy will be updated if app features, data handling, or external service usage changes.',
      },
    ],
    zh: [
      {
        heading: '1. 处理的信息',
        content: 'StyleCue 是一款无需创建账号即可使用的照片风格报告应用。应用可能会处理你拍摄或选择的照片、生成报告所需的压缩图片数据、国家和语言设置、风格目标、生成的 StyleCue 报告结果、本地预览图片、历史记录和应用偏好设置。为提供广告和同意管理，Google AdMob 和 Google User Messaging Platform 可能会处理设备标识符、广告互动、诊断信息和同意选择。',
      },
      {
        heading: '2. 使用目的',
        content: '这些信息用于生成基于照片的风格报告，提供照片氛围、风格协调、整理、穿搭和拍摄建议，显示结果，生成分享图片，保存本地历史记录，展示和衡量广告，管理广告隐私选择，并回应用户咨询。',
      },
      {
        heading: '3. 照片分析与远程 AI 处理',
        content: '当你请求生成报告时，应用会将所选照片压缩到合适大小以降低网络和处理成本，然后通过 HTTPS 发送到 KokomaSoft StyleCue analysis server（基于 Cloudflare Worker 的安全风格报告代理）。该服务器可能仅为生成你请求的报告而使用 OpenAI 的 AI 服务。OpenAI API 密钥不会包含在应用内，而是作为服务器端 Secret 管理。StyleCue 仅设计用于分析你自己的照片，或照片中所有可见人员已明确同意上传和生成风格报告的照片。每次分析前你都必须查看将发送的数据和接收方并确认；如果不确认，照片不会上传。请勿在朋友、联系人或其他人不知情且未同意的情况下上传他们的照片。',
      },
      {
        heading: '4. 原始照片与本地保存',
        content: 'StyleCue 不会为报告保留原始完整分辨率照片副本。生成的报告和较小的本地预览图片可能会保存在你设备的历史记录中。从历史记录中删除报告也会删除其本地预览图片。删除应用或通过设备设置清除应用数据时，本地数据会被删除。',
      },
      {
        heading: '5. 第三方服务、广告与同意',
        content: '为提供远程分析功能，KokomaSoft StyleCue analysis server 和外部 AI 模型提供方 OpenAI 可能会处理分析图片数据和请求上下文。KokomaSoft 会管理服务设置和运营流程，使这些提供方仅为请求的报告处理数据，并提供相同或等同的隐私与安全保护。为展示、衡量、保护和管理广告，Google AdMob 和 Google User Messaging Platform 可能会处理广告标识符、设备信息、广告展示和互动、诊断信息以及同意选择。在 iOS 上，仅当用户所在地区和同意选择支持追踪权限请求时，StyleCue 才会请求 App Tracking Transparency 权限。如果未授予追踪权限，广告请求会配置为非个性化发布商隐私处理。',
      },
      {
        heading: '6. 面部数据',
        content: 'StyleCue 可能会处理你选择或拍摄的照片中可见的面部相关信息，例如已同意的主体是否清晰可见、面部取景、光线、整理、发型、姿势以及生成风格报告所需的其他可见造型信号。StyleCue 不会创建、收集或存储面部模板、面部几何信息、面纹、生物识别标识符或身份验证数据。StyleCue 不会使用面部数据来识别个人、认证个人、比较人员、推断敏感特征、作出资格决定或评价个人价值。面部相关信息仅用于创建用户请求的照片风格报告以及该报告的安全检查。所选图片会通过 KokomaSoft StyleCue analysis server 发送给 OpenAI，仅用于此目的。该信息不会出售，不会与数据经纪商共享，也不会用于广告定向。iOS 应用在创建报告后不会保留原始完整分辨率照片。生成的报告和较小的本地预览图片可能会保留在设备历史记录中，直到用户删除该报告或删除应用。生产后端配置为不将上传图片和 base64 图片载荷写入应用日志，并且仅在生成和保护报告所需的临时时间内保留。',
      },
      {
        heading: '7. 安全、儿童与变更',
        content: '使用远程分析时，网络传输会使用 HTTPS。StyleCue 并非面向儿童；未成年人照片应仅在监护人同意和指导下使用。如应用功能、数据处理方式或外部服务使用发生变化，本政策将更新。',
      },
    ],
    ja: [
      {
        heading: '1. 処理する情報',
        content: 'StyleCue は、アカウント作成なしで利用できる写真ベースのスタイルレポートアプリです。アプリは、ユーザーが撮影または選択した写真、レポート作成に必要な圧縮画像データ、国と言語設定、スタイル目標、生成された StyleCueレポート結果、ローカルプレビュー画像、履歴、アプリ設定を処理する場合があります。広告と同意管理のため、Google AdMob と Google User Messaging Platform が端末識別子、広告インタラクション、診断情報、同意選択を処理する場合があります。',
      },
      {
        heading: '2. 利用目的',
        content: 'これらの情報は、写真ベースのスタイルレポート作成、写真の雰囲気・スタイルの調和・グルーミング・服装・撮影ヒントの提供、結果表示、共有画像生成、ローカル履歴保存、広告の表示と測定、広告プライバシー選択の管理、ユーザーからのお問い合わせ対応に使用されます。',
      },
      {
        heading: '3. 写真分析とリモート AI 処理',
        content: 'ユーザーがレポート作成を依頼すると、アプリはネットワークと処理コストを抑えるため選択された写真を適切なサイズに圧縮し、HTTPS で KokomaSoft StyleCue analysis server（Cloudflare Worker ベースの安全なスタイルレポートプロキシ）へ送信します。このサーバーは、リクエストされたレポートを生成する目的に限り、OpenAI の AI サービスを使用する場合があります。OpenAI API キーはアプリに含まれず、サーバー側 Secret として管理されます。StyleCueは、ご自身の写真、または写っている全員がアップロードとスタイルレポート作成に明確に同意した写真だけを分析するよう設計されています。分析のたびに送信データと受信者を確認して同意する必要があり、確認しない場合、写真はアップロードされません。友人、連絡先、その他の人物の写真を、本人の認知と同意なくアップロードしないでください。',
      },
      {
        heading: '4. 元写真とローカル保存',
        content: 'StyleCue はレポート用に元の高解像度写真をそのまま保持しません。生成されたレポートと小さなローカルプレビュー画像は、ユーザーの端末の履歴に保存される場合があります。履歴からレポートを削除すると、そのローカルプレビュー画像も削除されます。アプリを削除する、または端末設定でアプリデータを削除すると、ローカルデータは削除されます。',
      },
      {
        heading: '5. 第三者サービス、広告、同意',
        content: 'リモート分析機能を提供するため、KokomaSoft StyleCue analysis server と外部 AI モデル提供者である OpenAI が、分析用画像データとリクエストコンテキストを処理する場合があります。KokomaSoft は、これらの提供者がリクエストされたレポートのためだけにデータを処理し、同等または適切なプライバシーとセキュリティ保護を提供するよう、サービス設定と運用手順を管理します。広告の表示、測定、保護、管理のため、Google AdMob と Google User Messaging Platform が広告識別子、端末情報、広告表示と操作、診断情報、同意選択を処理する場合があります。iOS では、ユーザーの地域と同意選択がトラッキング許可リクエストをサポートする場合に限り、StyleCue は App Tracking Transparency の許可をリクエストします。トラッキング許可が付与されない場合、広告リクエストは非パーソナライズされたパブリッシャープライバシー処理として設定されます。',
      },
      {
        heading: '6. 顔データ',
        content: 'StyleCue は、ユーザーが選択または撮影した写真に含まれる、同意した対象が明瞭に写っているか、顔のフレーミング、照明、グルーミング、ヘア、ポーズ、スタイルレポート作成に必要なその他の可視的なスタイリングシグナルなど、顔に関連する可視情報を処理する場合があります。StyleCue は、顔テンプレート、顔の幾何情報、顔紋、生体識別子、本人確認データを作成、収集、保存しません。StyleCue は、顔データを個人の識別、認証、人物比較、センシティブ属性の推測、資格判断、個人的価値の評価に使用しません。顔関連情報は、リクエストされた写真ベースのスタイルレポートとその安全確認の作成にのみ使用されます。選択された画像は、この目的のために KokomaSoft StyleCue analysis server を通じて OpenAI に送信されます。販売されず、データブローカーと共有されず、広告ターゲティングにも使用されません。iOS アプリは、レポート作成後に元の高解像度写真を保持しません。生成されたレポートと小さなローカルプレビュー画像は、ユーザーがそのレポートを削除するかアプリを削除するまで端末の履歴に残る場合があります。本番バックエンドは、アップロード画像と base64 画像ペイロードをアプリケーションログに書き込まず、レポートの生成と保護に必要な一時的な時間のみ保持するよう構成されています。',
      },
      {
        heading: '7. セキュリティ、子ども、変更',
        content: 'リモート分析が使用される場合、ネットワーク通信には HTTPS を使用します。StyleCue は子どもを対象としておらず、未成年者の写真は保護者の同意と指導のもとで使用してください。アプリ機能、データ処理方法、外部サービスの利用状況に変更がある場合、本ポリシーを更新します。',
      },
    ],
  },
  smartbap: {
    ko: [
      {
        heading: '1. 처리하는 정보',
        content: '스마트밥은 계정 생성 없이 사용할 수 있는 식단 기록 앱입니다. 앱은 사용자가 입력하거나 선택한 식단 기록(날짜, 끼니, 음식명, 섭취량, 칼로리, 영양 성분, 메모), 음식 사진, 개인화 설정(태어난 해, 성별, 키, 몸무게, 활동량, 목표, 하루 목표 칼로리), 생활 기록(날짜별 물 섭취량과 체중, 끼니 알림 시간), 앱 설정(테마, 화면 모드, 사진 저장 설정)을 기기 내부에 저장할 수 있습니다. 광고 표시와 관련해 Google Mobile Ads SDK가 광고 식별자, 기기 정보, 광고 노출 및 상호작용 정보를 처리할 수 있습니다.',
      },
      {
        heading: '2. 이용 목적',
        content: '처리되는 정보는 음식, 물, 체중 기록 저장 및 표시, 사용자가 켠 끼니 알림 제공, 칼로리와 영양 성분 계산, 일/주/월 단위 통계 제공, 최근 식단 기록 기반 브리핑 제공, 개인 신체 정보 기반 하루 목표 칼로리 추정, 광고 표시 및 운영, 사용자 문의 대응을 위해 사용됩니다.',
      },
      {
        heading: '3. 원격 AI 분석',
        content: '스마트밥 2.0부터는 AI 분석을 처음 사용할 때 보내는 정보, 받는 곳, 목적을 앱 화면에서 알리고 동의를 받습니다. 동의하기 전에는 아래 정보를 전송하지 않습니다. 동의하지 않아도 직접 입력, 통계, 기기에서 계산하는 브리핑을 사용할 수 있으며, 설정의 "AI 분석"에서 언제든 동의를 철회할 수 있습니다. 철회하면 그 이후의 전송이 중단됩니다. 동의한 경우 사용자가 음식 사진 분석 또는 식단 브리핑 기능을 사용할 때 분석할 음식 사진, 최근 7일의 식사 기록(음식명, 섭취량, 칼로리, 영양 성분)과 메모 및 이를 요약한 값, 개인화 브리핑에 필요한 신체 프로필 일부(성별, 나이, 활동량, 체중 목표, 목표 칼로리)가 개발자의 Cloudflare Worker 서버를 거쳐 AI 제공자인 OpenAI에 전송됩니다. 키와 몸무게 수치, 물 섭취량, 날짜별 체중 기록, 끼니 알림 시간은 전송하지 않습니다. 다만 체중 기록으로 개인화 설정의 몸무게가 갱신되면 추정 목표 칼로리에 반영될 수 있습니다. OpenAI API Key는 앱에 포함하지 않으며, 서버 측 Secret으로 관리합니다. AI 분석과 별개로, Android 앱에서 음식을 검색했는데 기기 안의 음식 데이터베이스에 결과가 없으면 입력한 검색어가 개발자의 Cloudflare 서버로 전송됩니다. AI 사진 분석에 동의한 경우에는 사진에서 찾은 음식 이름도 같은 서버로 전송될 수 있습니다. 이 정보는 음식 데이터베이스 검색에만 사용하며 OpenAI로는 보내지 않습니다.',
      },
      {
        heading: '4. 제3자 서비스',
        content: '사용자가 AI 분석에 동의한 경우, 분석 처리를 위해 Cloudflare(서버)와 OpenAI(AI 분석)가 데이터를 처리합니다. 광고 표시를 위해 Google Mobile Ads SDK와 Google LLC가 광고 관련 데이터를 처리할 수 있습니다. 스마트밥은 현재 앱 코드에 외부 Analytics SDK나 계정 인증 서비스를 포함하지 않습니다.',
      },
      {
        heading: '5. 보관 및 삭제',
        content: '식단 기록, 사진, 물과 체중 기록, 설정은 기본적으로 사용자의 기기 안에 저장됩니다. 사용자는 앱 내 삭제 기능으로 식단 기록을 삭제하고 물과 체중 기록을 수정할 수 있으며, Android 설정에서 앱 데이터를 삭제하거나 앱을 제거하면 로컬에 저장된 데이터가 삭제됩니다. 사용자가 Google 또는 iCloud 백업을 켠 경우 앱 데이터가 사용자 본인의 백업에 포함될 수 있습니다. 개발자는 이 백업에 접근할 수 없습니다. 원격 AI 처리 데이터와 광고 관련 데이터 처리에 관한 문의는 kokomasoft@gmail.com으로 접수할 수 있습니다.',
      },
      {
        heading: '6. 보안',
        content: '원격 AI 분석이 사용되는 경우 네트워크 전송은 HTTPS를 사용합니다. 다만 인터넷 전송과 전자 저장 방식은 완전한 보안을 보장할 수 없으므로, 개발자는 합리적인 수준의 보호 조치를 유지합니다.',
      },
      {
        heading: '7. 건강 관련 안내',
        content: '스마트밥의 통계, 브리핑, 권장 목표 칼로리는 기록된 식단과 입력한 프로필을 바탕으로 한 생활 참고용 정보입니다. 의료적 진단, 치료, 처방 또는 전문 영양 상담을 대체하지 않습니다. 건강 상태나 질환에 따른 식단 관리는 전문가와 상담해 주세요.',
      },
      {
        heading: '8. 아동, 문의 및 변경',
        content: '스마트밥은 아동을 대상으로 하지 않습니다. 보호자가 아동의 개인정보가 앱을 통해 처리되었다고 판단하는 경우 kokomasoft@gmail.com으로 문의해 주세요. 앱 기능, 데이터 처리 방식, 외부 서비스 사용이 변경되면 본 방침을 업데이트합니다.',
      },
    ],
    en: [
      {
        heading: '1. Information Processed',
        content: 'SmartBap is a meal logging app that can be used without creating an account. The app may store meal records you enter or select (date, meal type, food name, serving amount, calories, nutrition values, and notes), food photos, personalization settings (birth year, sex, height, weight, activity level, goal, and daily calorie target), wellness records (daily water intake, body weight by date, and meal reminder times), and app preferences (theme, display mode, and photo saving settings) on your device. For ad display, the Google Mobile Ads SDK may process advertising identifiers, device information, ad impressions, and ad interaction information.',
      },
      {
        heading: '2. How Information Is Used',
        content: 'Information is used to save and display meal, water, and weight records, deliver meal reminders you turn on, calculate calories and nutrients, provide daily/weekly/monthly statistics, generate briefings based on recent meal records, estimate daily calorie targets from body profile settings, display and operate ads, and respond to user inquiries.',
      },
      {
        heading: '3. Remote AI Analysis',
        content: 'Starting with SmartBap 2.0, before AI analysis is used for the first time, the app shows what is sent, who receives it, and why, and asks for your permission. The information below is not sent before you agree. If you decline, you can still log meals by hand and use statistics and the briefing calculated on your device. You can withdraw permission at any time under "AI analysis" in Settings, which stops any further sending. If you agree, when you use food photo analysis or diet briefing features, the food photos you choose to analyze, the last 7 days of meal records (food names, amounts, calories, and nutrients) and notes with a summary of them, and the part of your body profile needed for personalized briefings (sex, age, activity level, weight goal, and calorie goal) are sent through the developer\'s Cloudflare Worker server to OpenAI, the AI provider. Height and weight values, water intake, weight records by date, and meal reminder times are not sent. However, if a weight record updates the weight in your personalization settings, it may be reflected in your estimated calorie goal. The OpenAI API key is not included in the app and is managed as a server-side secret. Separately from AI analysis, when a food search in the Android app finds no result in the food database on the device, the search text is sent to the developer\'s Cloudflare server. If the user has agreed to AI photo analysis, food names found in a photo may also be sent to the same server. This information is used only to search the food database and is not sent to OpenAI.',
      },
      {
        heading: '4. Third-Party Services',
        content: 'If you have agreed to AI analysis, Cloudflare (server) and OpenAI (AI analysis) process data to provide it. Google Mobile Ads SDK and Google LLC may process ad-related data to display ads. SmartBap currently does not include external analytics SDKs or account authentication services in the app code.',
      },
      {
        heading: '5. Retention and Deletion',
        content: 'Meal records, photos, water and weight records, and settings are stored locally on your device by default. You can delete meal records and edit water and weight records in the app. Local data is deleted when you clear the app data in Android settings or uninstall the app. If you have turned on Google or iCloud backup, app data may be included in your own backup. The developer cannot access this backup. For questions about remote AI processing data or ad-related data processing, contact kokomasoft@gmail.com.',
      },
      {
        heading: '6. Security',
        content: 'When remote AI analysis is used, network transmission uses HTTPS. No internet transmission or electronic storage method can be guaranteed completely secure, but the developer maintains reasonable protective measures.',
      },
      {
        heading: '7. Health Information Notice',
        content: 'SmartBap statistics, briefings, and estimated calorie targets are informational lifestyle references based on recorded meals and user-provided profile data. They are not medical diagnosis, treatment, prescription, or professional nutrition advice. Please consult a qualified professional for diet management related to medical conditions.',
      },
      {
        heading: '8. Children, Contact, and Changes',
        content: 'SmartBap is not directed to children. If a guardian believes a child\'s personal information has been processed through the app, please contact kokomasoft@gmail.com. This policy will be updated if app features, data handling, or external service usage changes.',
      },
    ],
    zh: [
      {
        heading: '1. 處理的資訊',
        content: '智慧餐盤是一款不需要建立帳號即可使用的飲食紀錄 App。App 可能會在你的裝置內儲存你輸入或選取的飲食紀錄（日期、餐別、食物名稱、攝取量、熱量、營養成分與備註）、食物照片、個人化設定（出生年份、性別、身高、體重、活動量、目標與每日目標熱量）、生活紀錄（每日飲水量、各日期的體重與用餐提醒時間）以及 App 設定（主題、顯示模式與照片保存設定）。為了顯示廣告，Google Mobile Ads SDK 可能會處理廣告識別碼、裝置資訊、廣告曝光與互動資訊。',
      },
      {
        heading: '2. 使用目的',
        content: '這些資訊會用於保存與顯示飲食、飲水與體重紀錄、提供你開啟的用餐提醒、計算熱量與營養成分、提供日/週/月統計、根據近期飲食紀錄提供簡報、依身體資料推估每日目標熱量、顯示與營運廣告，以及回覆使用者諮詢。',
      },
      {
        heading: '3. 遠端 AI 分析',
        content: '自智慧餐盤 2.0 起，首次使用 AI 分析前，App 會在畫面上說明傳送的資訊、接收方與目的，並徵求你的同意。在你同意之前，不會傳送下列資訊。即使不同意，你仍可使用手動輸入、統計以及在裝置上計算的簡報，並可隨時在設定的「AI 分析」中撤回同意。撤回後，將停止後續傳送。若你同意，當你使用食物照片分析或飲食簡報功能時，要分析的食物照片、最近 7 天的飲食紀錄（食物名稱、攝取量、熱量、營養成分）與備註及其摘要，以及個人化簡報所需的部分身體資料（性別、年齡、活動量、體重目標、目標熱量），會經由開發者的 Cloudflare Worker 伺服器傳送至 AI 提供者 OpenAI。身高與體重數值、飲水量、各日期的體重紀錄與用餐提醒時間不會傳送。但若體重紀錄更新了個人化設定中的體重，可能會反映在推估目標熱量中。OpenAI API Key 不會包含在 App 內，而是作為伺服器端 Secret 管理。與 AI 分析無關，在 Android 應用程式中搜尋食物時，若裝置內的食物資料庫沒有結果，輸入的搜尋詞會傳送至開發者的 Cloudflare 伺服器。若已同意 AI 照片分析，從照片中辨識出的食物名稱也可能傳送至同一伺服器。這些資訊僅用於搜尋食物資料庫，不會傳送給 OpenAI。',
      },
      {
        heading: '4. 第三方服務',
        content: '若你已同意 AI 分析，Cloudflare（伺服器）與 OpenAI（AI 分析）會為提供分析功能而處理資料。為了顯示廣告，Google Mobile Ads SDK 與 Google LLC 可能會處理廣告相關資料。智慧餐盤目前的 App 程式碼不包含外部 Analytics SDK 或帳號驗證服務。',
      },
      {
        heading: '5. 保存與刪除',
        content: '飲食紀錄、照片、飲水與體重紀錄以及設定預設會儲存在你的裝置內。你可以在 App 內刪除飲食紀錄，並修改飲水與體重紀錄。透過 Android 設定清除 App 資料或解除安裝 App 時，本機資料會被刪除。若你已開啟 Google 或 iCloud 備份，App 資料可能會包含在你自己的備份中。開發者無法存取此備份。關於遠端 AI 處理資料或廣告相關資料處理的問題，請聯絡 kokomasoft@gmail.com。',
      },
      {
        heading: '6. 安全性',
        content: '使用遠端 AI 分析時，網路傳輸會使用 HTTPS。不過，網際網路傳輸與電子儲存方式無法保證絕對安全，開發者會維持合理程度的保護措施。',
      },
      {
        heading: '7. 健康資訊提醒',
        content: '智慧餐盤的統計、簡報與推估目標熱量，是根據已記錄飲食與使用者提供的個人資料產生的生活參考資訊，並非醫療診斷、治療、處方或專業營養建議。如需依健康狀態或疾病管理飲食，請諮詢合格專業人員。',
      },
      {
        heading: '8. 兒童、聯絡與變更',
        content: '智慧餐盤並非以兒童為對象。如果監護人認為兒童的個人資訊透過 App 被處理，請聯絡 kokomasoft@gmail.com。若 App 功能、資料處理方式或外部服務使用情形變更，本政策將會更新。',
      },
    ],
    ja: [
      {
        heading: '1. 処理する情報',
        content: 'スマートごはんは、アカウント作成なしで利用できる食事記録アプリです。アプリは、ユーザーが入力または選択した食事記録（日付、食事区分、食品名、摂取量、カロリー、栄養成分、メモ）、食事写真、パーソナライズ設定（生年、性別、身長、体重、活動量、目標、1日の目標カロリー）、生活記録（日ごとの水分摂取量と体重、食事リマインダーの時刻）、アプリ設定（テーマ、表示モード、写真保存設定）を端末内に保存する場合があります。広告表示に関連して、Google Mobile Ads SDK が広告識別子、端末情報、広告表示および広告操作情報を処理する場合があります。',
      },
      {
        heading: '2. 利用目的',
        content: 'これらの情報は、食事、水分、体重の記録の保存と表示、ユーザーが有効にした食事リマインダーの提供、カロリーと栄養成分の計算、日/週/月単位の統計提供、最近の食事記録にもとづくブリーフィング、身体プロフィールにもとづく1日の目標カロリー推定、広告の表示と運用、ユーザーからのお問い合わせ対応に使用されます。',
      },
      {
        heading: '3. リモートAI分析',
        content: 'スマートごはん 2.0 以降では、AI分析を初めて使用する前に、送信する情報、送信先、目的をアプリの画面で説明し、同意を求めます。同意する前に、以下の情報が送信されることはありません。同意しない場合も、手動入力、統計、端末内で計算するブリーフィングを利用できます。同意は設定の「AI分析」からいつでも撤回でき、撤回すると以後の送信は停止されます。同意した場合、食事写真分析または食事ブリーフィング機能の利用時に、分析する食事写真、直近7日間の食事記録（食品名、摂取量、カロリー、栄養成分）とメモおよびその要約、パーソナライズされたブリーフィングに必要な身体プロフィールの一部（性別、年齢、活動量、体重の目標、目標カロリー）が、開発者の Cloudflare Worker サーバーを経由して AI 提供者である OpenAI へ送信されます。身長と体重の数値、水分摂取量、日付ごとの体重記録、食事リマインダーの時刻は送信されません。ただし、体重記録によってパーソナライズ設定の体重が更新された場合、推定目標カロリーに反映されることがあります。OpenAI API Key はアプリに含まれず、サーバー側 Secret として管理されます。AI分析とは別に、Androidアプリで食品を検索し、端末内の食品データベースに結果がない場合、入力した検索語は開発者のCloudflareサーバーに送信されます。AI写真分析に同意した場合は、写真から見つかった食品名も同じサーバーに送信されることがあります。この情報は食品データベースの検索にのみ使用し、OpenAIには送信しません。',
      },
      {
        heading: '4. 第三者サービス',
        content: 'ユーザーがAI分析に同意した場合、分析機能を提供するために Cloudflare（サーバー）と OpenAI（AI分析）がデータを処理します。広告表示のため、Google Mobile Ads SDK と Google LLC が広告関連データを処理する場合があります。スマートごはんの現在のアプリコードには、外部 Analytics SDK やアカウント認証サービスは含まれていません。',
      },
      {
        heading: '5. 保持と削除',
        content: '食事記録、写真、水分と体重の記録、設定は原則としてユーザーの端末内に保存されます。ユーザーはアプリ内の削除機能で食事記録を削除し、水分と体重の記録を修正できます。Android 設定でアプリデータを削除する、またはアプリをアンインストールすると、ローカルに保存されたデータは削除されます。ユーザーが Google または iCloud のバックアップを有効にしている場合、アプリのデータがユーザー自身のバックアップに含まれることがあります。開発者がこのバックアップにアクセスすることはできません。リモートAI処理データまたは広告関連データの処理に関するお問い合わせは kokomasoft@gmail.com までご連絡ください。',
      },
      {
        heading: '6. セキュリティ',
        content: 'リモートAI分析が使用される場合、ネットワーク通信には HTTPS を使用します。ただし、インターネット通信および電子的な保存方法について完全な安全性を保証することはできないため、開発者は合理的な保護措置を維持します。',
      },
      {
        heading: '7. 健康情報に関する注意',
        content: 'スマートごはんの統計、ブリーフィング、推定目標カロリーは、記録された食事とユーザーが提供したプロフィールにもとづく生活参考情報です。医療上の診断、治療、処方、専門的な栄養相談に代わるものではありません。健康状態や疾患に応じた食事管理については、資格を持つ専門家にご相談ください。',
      },
      {
        heading: '8. 子ども、連絡先、変更',
        content: 'スマートごはんは子どもを対象としていません。保護者が、子どもの個人情報がアプリを通じて処理されたと考える場合は kokomasoft@gmail.com までご連絡ください。アプリ機能、データ処理方法、外部サービスの利用状況に変更がある場合、本ポリシーを更新します。',
      },
    ],
  },
  marknote: {
    ko: [
      {
        heading: '1. 앱이 접근하거나 처리하는 데이터',
        content: 'MarkNote는 사용자가 Android 파일 선택기로 선택한 폴더와 파일, 앱 내부 작업 폴더에 생성한 Markdown 문서, 최근 파일, 현재 작업 폴더, 표시 및 편집 설정, 자동 저장 설정, 임시 초안에 접근하거나 이를 기기 내부에 저장할 수 있습니다. Google Drive 작업 폴더를 연결한 경우 사용자가 선택한 Drive 폴더와 파일의 메타데이터, Markdown 파일 본문, Google 계정 이메일 및 승인 세션 정보가 기능 제공을 위해 처리될 수 있습니다.',
      },
      {
        heading: '2. 이용 목적',
        content: '수집 또는 처리되는 데이터는 Markdown 파일 열기, 편집, 자동 저장, 이름 변경, 이동, 복사, 삭제, 미리보기, 검색, HTML/PDF 내보내기, 최근 파일과 작업 폴더 복원, Google Drive 작업 폴더 연결, 임시 초안 복구, 저장 충돌 대응을 위해 사용됩니다.',
      },
      {
        heading: '3. 로컬 처리와 앱 운영자 서버',
        content: '로컬 폴더의 파일 내용은 기기 안에서 처리됩니다. MarkNote 운영자 서버로 문서 본문, 파일명, 폴더 경로를 전송하지 않습니다. MarkNote는 자체 회원가입, 자체 클라우드 동기화, 광고, 외부 analytics SDK, 외부 crash reporting SDK를 제공하지 않습니다.',
      },
      {
        heading: '4. Google Drive 기능',
        content: 'Google Drive 작업 폴더 기능은 선택 사항이며, 로컬 폴더 편집은 Google 계정 없이 사용할 수 있습니다. 사용자가 Google Drive 작업 폴더를 연결하면 MarkNote는 Google 계정 승인과 Google Drive API를 사용하여 사용자가 선택한 Drive 파일을 읽고 저장합니다. MarkNote의 Google 사용자 데이터 사용 및 다른 앱으로의 전송은 Google API Services User Data Policy와 Limited Use 요구사항을 준수합니다.',
      },
      {
        heading: '5. Mermaid 미리보기',
        content: '문서에 Mermaid 코드 블록이 있을 때 MarkNote는 Mermaid 차트를 렌더링하기 위해 jsDelivr의 Mermaid 스크립트를 로드할 수 있습니다. 일반 Markdown 미리보기에서는 JavaScript와 네트워크 로딩을 사용하지 않습니다.',
      },
      {
        heading: '6. 보관 및 삭제',
        content: '로컬 설정과 임시 초안은 사용자가 Android 앱 데이터를 삭제하면 제거됩니다. 앱 내부 작업 폴더 파일은 앱의 파일 삭제 기능 또는 Android 앱 데이터 삭제로 제거할 수 있습니다. SAF 로컬 폴더와 Google Drive 원본 파일은 사용자가 선택한 외부 저장소에 남으며, 앱의 파일 삭제 기능 또는 해당 저장소 앱에서 직접 삭제할 수 있습니다. Google Drive 작업 폴더 연결은 앱에서 연결 해제할 수 있으며 원본 Drive 파일은 삭제되지 않습니다.',
      },
      {
        heading: '7. 아동, 보안 및 변경',
        content: 'MarkNote는 일반 생산성 도구이며 아동을 대상으로 하지 않습니다. Android의 저장소 권한 모델과 Google OAuth/Drive API의 HTTPS 통신을 사용하며, 중요한 문서는 별도로 백업하는 것을 권장합니다. 앱 기능, 데이터 처리 방식, 외부 SDK 사용이 변경되면 본 방침을 업데이트합니다.',
      },
    ],
    en: [
      {
        heading: '1. Data the App Accesses or Processes',
        content: 'MarkNote may access or store on device the folders and files you choose through the Android file picker, Markdown documents created in app work folders, recent files, the current work folder, display and editing settings, auto-save settings, and temporary drafts. If you connect a Google Drive work folder, metadata for the Drive folders and files you choose, Markdown file contents, Google account email, and authorization session information may be processed to provide the feature.',
      },
      {
        heading: '2. How Data Is Used',
        content: 'Data is used to open, edit, auto-save, rename, move, copy, delete, preview, search, and export Markdown files as HTML/PDF, restore recent files and work folders, connect Google Drive work folders, recover temporary drafts, and handle save conflicts.',
      },
      {
        heading: '3. Local Processing and Operator Servers',
        content: 'Local file contents are processed on device. MarkNote does not send document bodies, file names, or folder paths to MarkNote operator servers. MarkNote does not provide its own account system, app cloud sync, ads, external analytics SDK, or external crash reporting SDK.',
      },
      {
        heading: '4. Google Drive Feature',
        content: 'The Google Drive work folder feature is optional, and local folder editing works without a Google account. If you connect a Google Drive work folder, MarkNote uses Google authorization and the Google Drive API to read and save the Drive files you choose. MarkNote use and transfer of information received from Google APIs adheres to the Google API Services User Data Policy, including Limited Use requirements.',
      },
      {
        heading: '5. Mermaid Preview',
        content: 'When a document contains Mermaid code blocks, MarkNote may load the Mermaid script from jsDelivr to render charts. Regular Markdown preview does not use JavaScript or network loading.',
      },
      {
        heading: '6. Retention and Deletion',
        content: 'Local settings and temporary drafts are removed when you delete the app data in Android settings. Files in app work folders can be removed through the app file deletion flow or Android app data deletion. SAF local folders and original Google Drive files remain in the external storage you chose and can be deleted through the app file deletion flow or the relevant storage app. Google Drive work folder connections can be disconnected in the app; original Drive files are not deleted by disconnecting.',
      },
      {
        heading: '7. Children, Security, and Changes',
        content: 'MarkNote is a general productivity tool and is not directed to children. It uses the Android storage permission model and HTTPS communication through Google OAuth and Drive APIs; you should separately back up important documents. This policy will be updated if app features, data handling, or external SDK usage changes.',
      },
    ],
    zh: [
      {
        heading: '1. 应用访问或处理的数据',
        content: 'MarkNote 可能会访问或在设备内保存你通过 Android 文件选择器选择的文件夹和文件、在应用工作文件夹中创建的 Markdown 文档、最近文件、当前工作文件夹、显示和编辑设置、自动保存设置以及临时草稿。连接 Google Drive 工作文件夹时，你选择的 Drive 文件夹和文件元数据、Markdown 文件正文、Google 账号邮箱和授权会话信息可能会为提供功能而被处理。',
      },
      {
        heading: '2. 数据使用目的',
        content: '这些数据用于打开、编辑、自动保存、重命名、移动、复制、删除、预览、搜索 Markdown 文件，将文件导出为 HTML/PDF，恢复最近文件和工作文件夹，连接 Google Drive 工作文件夹，恢复临时草稿，以及处理保存冲突。',
      },
      {
        heading: '3. 本地处理和运营者服务器',
        content: '本地文件内容在设备内处理。MarkNote 不会将文档正文、文件名或文件夹路径发送到 MarkNote 运营者服务器。MarkNote 不提供自有账号系统、自有云同步、广告、外部 analytics SDK 或外部 crash reporting SDK。',
      },
      {
        heading: '4. Google Drive 功能',
        content: 'Google Drive 工作文件夹功能为可选功能；本地文件夹编辑无需 Google 账号即可使用。连接 Google Drive 工作文件夹时，MarkNote 会使用 Google 授权和 Google Drive API 读取并保存你选择的 Drive 文件。MarkNote 对从 Google API 获取的信息的使用和传输遵守 Google API Services User Data Policy，包括 Limited Use 要求。',
      },
      {
        heading: '5. Mermaid 预览',
        content: '当文档包含 Mermaid 代码块时，MarkNote 可能会从 jsDelivr 加载 Mermaid 脚本来渲染图表。普通 Markdown 预览不会使用 JavaScript 或网络加载。',
      },
      {
        heading: '6. 保存与删除',
        content: '本地设置和临时草稿会在你通过 Android 设置删除应用数据时移除。应用工作文件夹中的文件可通过应用内文件删除功能或 Android 应用数据删除来移除。SAF 本地文件夹和 Google Drive 原始文件会保留在你选择的外部存储中，可通过应用内文件删除功能或相应存储应用直接删除。Google Drive 工作文件夹连接可在应用中断开，断开连接不会删除原始 Drive 文件。',
      },
      {
        heading: '7. 儿童、安全与变更',
        content: 'MarkNote 是通用生产力工具，并非面向儿童。应用使用 Android 存储权限模型以及 Google OAuth/Drive API 的 HTTPS 通信；建议你另行备份重要文档。如应用功能、数据处理方式或外部 SDK 使用发生变化，本政策将更新。',
      },
    ],
    ja: [
      {
        heading: '1. アプリがアクセスまたは処理するデータ',
        content: 'MarkNote は、Android ファイル選択画面でユーザーが選択したフォルダとファイル、アプリ作業フォルダに作成した Markdown 文書、最近のファイル、現在の作業フォルダ、表示・編集設定、自動保存設定、一時下書きにアクセスし、端末内に保存する場合があります。Google Drive 作業フォルダを接続した場合、選択した Drive フォルダとファイルのメタデータ、Markdown ファイル本文、Google アカウントのメールアドレス、認証セッション情報が機能提供のために処理される場合があります。',
      },
      {
        heading: '2. データの利用目的',
        content: 'これらのデータは、Markdown ファイルのオープン、編集、自動保存、名前変更、移動、コピー、削除、プレビュー、検索、HTML/PDF エクスポート、最近のファイルと作業フォルダの復元、Google Drive 作業フォルダの接続、一時下書きの復元、保存競合への対応に使用されます。',
      },
      {
        heading: '3. ローカル処理と運営者サーバー',
        content: 'ローカルファイルの内容は端末内で処理されます。MarkNote は文書本文、ファイル名、フォルダパスを MarkNote 運営者サーバーへ送信しません。MarkNote は独自アカウント、独自クラウド同期、広告、外部 analytics SDK、外部 crash reporting SDK を提供しません。',
      },
      {
        heading: '4. Google Drive 機能',
        content: 'Google Drive 作業フォルダ機能は任意であり、ローカルフォルダ編集は Google アカウントなしで利用できます。Google Drive 作業フォルダを接続すると、MarkNote は Google 認証と Google Drive API を使用して、選択された Drive ファイルを読み書きします。MarkNote による Google API から取得した情報の使用および他アプリへの転送は、Limited Use 要件を含む Google API Services User Data Policy に従います。',
      },
      {
        heading: '5. Mermaid プレビュー',
        content: '文書に Mermaid コードブロックが含まれる場合、MarkNote は図をレンダリングするために jsDelivr から Mermaid スクリプトを読み込むことがあります。通常の Markdown プレビューでは JavaScript やネットワーク読み込みを使用しません。',
      },
      {
        heading: '6. 保持と削除',
        content: 'ローカル設定と一時下書きは、Android 設定でアプリデータを削除すると削除されます。アプリ作業フォルダ内のファイルは、アプリのファイル削除機能または Android アプリデータ削除で削除できます。SAF ローカルフォルダと Google Drive の元ファイルは、ユーザーが選択した外部ストレージに残り、アプリのファイル削除機能または該当するストレージアプリから直接削除できます。Google Drive 作業フォルダ接続はアプリ内で解除でき、解除しても元の Drive ファイルは削除されません。',
      },
      {
        heading: '7. 子ども、セキュリティ、変更',
        content: 'MarkNote は一般的な仕事効率化ツールであり、子どもを対象としていません。Android のストレージ権限モデルと Google OAuth/Drive API の HTTPS 通信を使用します。重要な文書は別途バックアップすることを推奨します。アプリ機能、データ処理方法、外部 SDK の使用に変更がある場合、本ポリシーを更新します。',
      },
    ],
  },
  pleat: {
    ko: [
      {
        heading: '1. 수집하지 않는 정보',
        content: '하루접기에는 회원가입이 없고, KokomaSoft가 운영하는 서버로 보내는 정보도 없습니다. KokomaSoft는 이용자의 이름, 이메일, 연락처, 놀이 기록을 수집하거나 보관하지 않습니다. 광고와 결제는 아래의 회사가 처리합니다.',
      },
      {
        heading: '2. 휴대폰에 저장되는 정보',
        content: '완성한 종이, 걸린 시간, 힌트 개수, 설정, 구매 여부는 휴대폰에 저장됩니다. 휴대폰의 백업 기능을 켜 두었다면 이용자의 Google 또는 Apple 계정 백업에 포함될 수 있습니다. 앱을 지우면 휴대폰에 저장된 정보도 삭제됩니다.',
      },
      {
        heading: '3. 광고 (Google AdMob)',
        content: '광고는 힌트나 연습 도안을 받으려고 이용자가 직접 고를 때만 나옵니다. 다만 광고를 미리 준비하기 위해, 광고 제거나 Plus를 구매하지 않은 이용자의 앱은 실행할 때 Google에 광고를 요청합니다. iPhone과 iPad에서는 추적 허용 여부에 답하기 전까지 광고를 요청하지 않습니다. 이때 Google은 광고 ID 등 기기 식별자, IP 주소와 이를 바탕으로 추정한 대략적인 위치, 광고를 보거나 누른 기록, 기기 종류와 운영체제, 앱 성능과 오류 정보를 수집할 수 있습니다. 이 정보는 광고 제공, 효과 측정과 분석, 부정 이용 방지에 쓰이며 한국 밖에 있는 Google 서버에서 처리될 수 있습니다. 보관 기간과 처리 방식은 Google 개인정보처리방침(https://policies.google.com/privacy)을 따릅니다.',
      },
      {
        heading: '4. 결제 (Google Play, App Store)',
        content: '결제는 Google 또는 Apple이 처리합니다. 앱은 어떤 상품을 가지고 있는지만 확인하며, 카드 번호 같은 결제 정보는 받지 않습니다.',
      },
      {
        heading: '5. 이용자의 선택',
        content: 'Android에서는 기기 설정에서 광고 ID를 재설정하거나 삭제할 수 있습니다. iPhone과 iPad에서는 광고를 처음 보려고 할 때 추적 허용 여부를 묻습니다. 허용하지 않아도 광고 보상은 똑같이 받을 수 있고, 기기의 설정 > 개인정보 보호 및 보안 > 추적에서 언제든 바꿀 수 있습니다. 유럽경제지역, 영국, 스위스에서는 앱 설정의 광고 개인정보 설정에서 동의를 바꿀 수 있습니다. 광고 제거나 Plus를 구매하면 앱은 광고를 요청하지 않습니다.',
      },
      {
        heading: '6. 어린이',
        content: '하루접기는 만 14세 미만 어린이를 대상으로 만든 앱이 아니며, 어린이의 개인정보를 알면서 수집하지 않습니다.',
      },
      {
        heading: '7. 변경',
        content: '앱의 기능이나 정보 처리 방식이 바뀌면 이 페이지의 내용과 최종 수정일을 고칩니다.',
      },
    ],
    en: [
      {
        heading: '1. What we do not collect',
        content: 'Pleat has no accounts and sends nothing to servers run by KokomaSoft. We do not collect or keep your name, email, contact details or game records. Ads and payments are handled by the companies below.',
      },
      {
        heading: '2. What is stored on your phone',
        content: 'Finished sheets, times, hints, settings and what you have bought are stored on your phone. If your phone’s backup is turned on, they may be part of your own Google or Apple backup. Deleting the app deletes what is stored on the phone.',
      },
      {
        heading: '3. Ads (Google AdMob)',
        content: 'An ad plays only when you choose to watch one for hints or practice sheets. So that one is ready, the app asks Google for an ad when it starts, unless you have bought Remove ads or Plus. On iPhone and iPad it does not do so until you have answered the tracking question. Google may then collect device identifiers such as the advertising ID, your IP address and an approximate location estimated from it, which ads you saw or tapped, your device type and operating system, and app performance and crash information. It is used to provide ads, to measure and analyze them, and to prevent fraud, and may be processed outside your country. How long it is kept and how it is handled is set out in the Google Privacy Policy (https://policies.google.com/privacy).',
      },
      {
        heading: '4. Payments (Google Play, App Store)',
        content: 'Google or Apple handles payment. The app only checks which products you own and never receives payment details such as your card number.',
      },
      {
        heading: '5. Your choices',
        content: 'On Android you can reset or delete the advertising ID in your device settings. On iPhone and iPad, Pleat asks whether you allow tracking the first time you choose to watch an ad. You get the same rewards either way, and you can change your answer at any time in Settings > Privacy & Security > Tracking. In the EEA, the UK and Switzerland you can change your consent under Ad privacy choices in the app’s settings. Once you have bought Remove ads or Plus, the app no longer requests ads.',
      },
      {
        heading: '6. Children',
        content: 'Pleat is not directed to children under 13 (under 14 in Korea), and we do not knowingly collect their personal information.',
      },
      {
        heading: '7. Changes',
        content: 'If the app’s features or the way information is handled change, we will update this page and the date above.',
      },
    ],
    zh: [
      {
        heading: '1. 我们不收集的信息',
        content: 'Pleat 没有账号，也不会向 KokomaSoft 运营的服务器发送任何信息。我们不收集或保存您的姓名、电子邮箱、联系方式或游戏记录。广告和付款由下述公司处理。',
      },
      {
        heading: '2. 保存在手机上的信息',
        content: '已完成的折纸、用时、提示数量、设置和购买状态保存在您的手机上。如果您开启了手机备份，这些信息可能包含在您自己的 Google 或 Apple 备份中。删除应用后，手机上保存的信息也会被删除。',
      },
      {
        heading: '3. 广告（Google AdMob）',
        content: '只有当您为了获得提示或练习图样而主动选择时，才会播放广告。为了提前准备广告，如果您没有购买“移除广告”或 Plus，应用会在启动时向 Google 请求广告。在 iPhone 和 iPad 上，在您回答是否允许跟踪之前不会请求广告。此时 Google 可能会收集广告 ID 等设备标识符、IP 地址及据此推测的大致位置、您观看或点击广告的记录、设备类型与操作系统，以及应用性能和崩溃信息。这些信息用于提供广告、衡量与分析效果以及防止欺诈，并可能在您所在国家或地区以外处理。保存期限和处理方式以 Google 隐私政策（https://policies.google.com/privacy）为准。',
      },
      {
        heading: '4. 付款（Google Play、App Store）',
        content: '付款由 Google 或 Apple 处理。应用只会确认您拥有哪些商品，不会接收银行卡号等付款信息。',
      },
      {
        heading: '5. 您的选择',
        content: '在 Android 上，您可以在设备设置中重置或删除广告 ID。在 iPhone 和 iPad 上，当您第一次选择观看广告时，Pleat 会询问是否允许跟踪。无论是否允许，您都能获得相同的奖励，并可随时在“设置 > 隐私与安全性 > 跟踪”中更改。在欧洲经济区、英国和瑞士，您可以在应用设置的广告隐私选项中更改同意。购买“移除广告”或 Plus 后，应用不再请求广告。',
      },
      {
        heading: '6. 儿童',
        content: 'Pleat 并非面向 13 岁以下（韩国为 14 岁以下）儿童的应用，我们不会在知情的情况下收集儿童的个人信息。',
      },
      {
        heading: '7. 变更',
        content: '如果应用功能或信息处理方式发生变化，我们会更新本页面内容和最后更新日期。',
      },
    ],
    ja: [
      {
        heading: '1. 収集しない情報',
        content: 'Pleatにはアカウントがなく、KokomaSoftが運営するサーバーに情報を送信することもありません。氏名、メールアドレス、連絡先、プレイ記録を収集・保管しません。広告と決済は以下の会社が処理します。',
      },
      {
        heading: '2. 端末に保存される情報',
        content: '完成した折り紙、かかった時間、ヒントの数、設定、購入状況は端末に保存されます。端末のバックアップを有効にしている場合、ご自身のGoogleまたはAppleアカウントのバックアップに含まれることがあります。アプリを削除すると、端末に保存された情報も削除されます。',
      },
      {
        heading: '3. 広告（Google AdMob）',
        content: '広告は、ヒントや練習用の図案を受け取るためにご自身で選んだときだけ再生されます。広告を事前に準備するため、広告の削除またはPlusを購入していない場合、アプリは起動時にGoogleへ広告をリクエストします。iPhoneとiPadでは、トラッキングの許可について回答するまで広告をリクエストしません。その際Googleは、広告IDなどの端末識別子、IPアドレスとそこから推定されるおおよその位置、広告の視聴やタップの記録、端末の種類とOS、アプリのパフォーマンスとクラッシュ情報を収集することがあります。これらは広告の提供、効果の測定と分析、不正利用の防止に使われ、お住まいの国の外で処理されることがあります。保管期間と取り扱いはGoogleのプライバシーポリシー（https://policies.google.com/privacy）に従います。',
      },
      {
        heading: '4. 決済（Google Play、App Store）',
        content: '決済はGoogleまたはAppleが処理します。アプリは購入済みの商品を確認するだけで、カード番号などの決済情報は受け取りません。',
      },
      {
        heading: '5. ご自身でできること',
        content: 'Androidでは端末の設定で広告IDをリセットまたは削除できます。iPhoneとiPadでは、初めて広告を見ることを選んだときに、トラッキングを許可するかどうかをお尋ねします。許可しなくても同じ報酬を受け取れ、「設定 > プライバシーとセキュリティ > トラッキング」でいつでも変更できます。欧州経済領域、英国、スイスでは、アプリの設定にある広告のプライバシー設定で同意を変更できます。広告の削除またはPlusを購入すると、アプリは広告をリクエストしません。',
      },
      {
        heading: '6. お子様',
        content: 'Pleatは13歳未満（韓国では14歳未満）のお子様を対象としたアプリではなく、お子様の個人情報を故意に収集することはありません。',
      },
      {
        heading: '7. 変更',
        content: 'アプリの機能や情報の取り扱いが変わる場合は、このページの内容と最終更新日を更新します。',
      },
    ],
  },
};

export const appPrivacyLastUpdated: Partial<Record<string, Record<Lang, string>>> = {
  harugarden: {
    ko: '최종 수정일: 2027년 1월 2일',
    en: 'Last updated: January 2, 2027',
    zh: '最后更新：2027年1月2日',
    ja: '最終更新日：2027年1月2日',
  },
  checkme: {
    ko: '최종 수정일: 2027년 1월 2일',
    en: 'Last updated: January 2, 2027',
    zh: '最后更新：2027年1月2日',
    ja: '最終更新日：2027年1月2日',
  },
  glowup: {
    ko: '최종 수정일: 2026년 6월 22일',
    en: 'Last updated: June 22, 2026',
    zh: '最后更新：2026年6月22日',
    ja: '最終更新日：2026年6月22日',
  },
  smartbap: {
    ko: '최종 수정일: 2027년 1월 2일',
    en: 'Last updated: January 2, 2027',
    zh: '最後更新：2027年1月2日',
    ja: '最終更新日：2027年1月2日',
  },
  marknote: {
    ko: '최종 수정일: 2026년 5월 11일',
    en: 'Last updated: May 11, 2026',
    zh: '最后更新：2026年5月11日',
    ja: '最終更新日：2026年5月11日',
  },
  lifepension: {
    ko: '최종 수정일: 2026년 5월 23일',
    en: 'Last updated: May 23, 2026',
    zh: '最后更新：2026年5月23日',
    ja: '最終更新日：2026年5月23日',
  },
  pleat: {
    ko: '최종 수정일: 2027년 1월 2일',
    en: 'Last updated: January 2, 2027',
    zh: '最后更新：2027年1月2日',
    ja: '最終更新日：2027年1月2日',
  },
};

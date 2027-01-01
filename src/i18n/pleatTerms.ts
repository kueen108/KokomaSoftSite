import type { Lang } from './translations';

export const pleatTerms: Record<Lang, {
  appName: string;
  title: string;
  lastUpdated: string;
  intro: string;
  sections: { heading: string; content: string }[];
  contact: string;
  privacy: string;
}> = {
  ko: {
    appName: '하루접기',
    title: '이용약관',
    lastUpdated: '최종 수정일: 2027년 1월 1일',
    intro: '이 약관은 KokomaSoft가 제공하는 종이접기 퍼즐 앱 하루접기(영문 이름 Pleat)의 이용 조건입니다.',
    sections: [
      {
        heading: '1. 앱',
        content: '하루접기는 매일 한 장의 종이접기 퍼즐을 제공합니다. 매일 퍼즐과 기본 연습 100장은 무료입니다. 앱은 개인적인 용도로 이용할 수 있습니다.',
      },
      {
        heading: '2. 광고 보상',
        content: '광고를 끝까지 보면 안내된 힌트나 도안을 받습니다. 보여 줄 광고가 없을 때는 보상을 받을 수 없습니다.',
      },
      {
        heading: '3. 광고 제거 (1회 구매)',
        content: '한 번 구매하면 광고 없이 힌트를 제한 없이 쓰고 추가 연습 60장을 이용할 수 있습니다. 같은 스토어 계정에서는 구매 복원으로 다시 받을 수 있습니다.',
      },
      {
        heading: '4. Plus (자동 갱신 구독)',
        content: 'Plus는 1개월 또는 1년 구독이며 종이 테마, Plus 도안, 상세 기록과 광고 제거의 혜택을 제공합니다. 가격은 구매 전에 표시됩니다. 요금은 구매를 확인할 때 Google Play 또는 Apple 계정으로 청구됩니다. 구독 기간이 끝나기 24시간 전까지 해지하지 않으면 같은 기간으로 자동 갱신됩니다. 해지는 Google Play 또는 App Store의 구독 설정에서 할 수 있고, 남은 기간은 끝까지 이용할 수 있습니다. 앱을 지우는 것만으로는 해지되지 않습니다.',
      },
      {
        heading: '5. 환불',
        content: '환불은 구매한 스토어의 정책과 관계 법령을 따릅니다. 이 약관은 청약철회 등 법이 보장하는 소비자의 권리를 제한하지 않습니다.',
      },
      {
        heading: '6. 기록의 보관',
        content: '기록은 휴대폰에 저장됩니다. 앱을 지우거나 휴대폰을 잃어버리면 KokomaSoft가 기록을 되살릴 수 없습니다.',
      },
      {
        heading: '7. 책임',
        content: 'KokomaSoft는 앱이 늘 오류 없이 동작한다고 보장하지 않습니다. 다만 KokomaSoft의 고의나 과실로 생긴 손해에 대한 법적 책임은 제한하지 않습니다.',
      },
      {
        heading: '8. 변경과 준거법',
        content: '약관이 바뀌면 시행 전에 이 페이지에 알립니다. 이 약관에는 대한민국 법률을 적용하며, 이용자가 사는 나라의 강행 소비자 보호 규정은 그대로 적용됩니다.',
      },
    ],
    contact: '문의',
    privacy: '개인정보처리방침',
  },
  en: {
    appName: 'Pleat',
    title: 'Terms of Use',
    lastUpdated: 'Last updated: January 1, 2027',
    intro: 'These are the terms for Pleat (하루접기 in Korean), a paper-folding puzzle app from KokomaSoft.',
    sections: [
      {
        heading: '1. The app',
        content: 'Pleat gives you one paper-folding puzzle a day. The daily puzzle and 100 practice sheets are free. The app is for your personal use.',
      },
      {
        heading: '2. Rewards for ads',
        content: 'When you watch an ad to the end, you receive the hints or sheets that were offered. When there is no ad to show, there is no reward.',
      },
      {
        heading: '3. Remove ads (one-time purchase)',
        content: 'One payment gives you unlimited hints without ads and the 60 extra practice sheets. You can get it back with Restore purchases on the same store account.',
      },
      {
        heading: '4. Plus (auto-renewing subscription)',
        content: 'Plus lasts one month or one year and includes the paper themes, the Plus sheets, detailed records and everything in Remove ads. The price is shown before you buy. Payment is charged to your Google Play or Apple account when you confirm the purchase. The subscription renews for the same period unless you cancel at least 24 hours before the period ends. You can cancel in the subscription settings of Google Play or the App Store and keep Plus until the period ends. Deleting the app does not cancel it.',
      },
      {
        heading: '5. Refunds',
        content: 'Refunds follow the policy of the store you bought from and applicable law. Nothing here limits your legal rights as a consumer.',
      },
      {
        heading: '6. Your records',
        content: 'Records are stored on your phone. If you delete the app or lose the phone, KokomaSoft cannot bring them back.',
      },
      {
        heading: '7. Liability',
        content: 'KokomaSoft does not promise that the app will always work without faults. This does not limit liability that the law places on us for harm caused intentionally or by negligence.',
      },
      {
        heading: '8. Changes and governing law',
        content: 'We will post changes on this page before they take effect. The law of the Republic of Korea applies, together with the mandatory consumer protection rules of the country you live in.',
      },
    ],
    contact: 'Contact',
    privacy: 'Privacy Policy',
  },
  zh: {
    appName: 'Pleat',
    title: '使用条款',
    lastUpdated: '最后更新：2027年1月1日',
    intro: '本条款适用于 KokomaSoft 提供的折纸益智应用 Pleat（韩文名：하루접기）。',
    sections: [
      {
        heading: '1. 应用',
        content: 'Pleat 每天提供一道折纸谜题。每日谜题和 100 张基础练习免费。应用供个人使用。',
      },
      {
        heading: '2. 广告奖励',
        content: '完整观看广告后，您会获得所示的提示或图样。没有可播放的广告时，无法获得奖励。',
      },
      {
        heading: '3. 移除广告（一次性购买）',
        content: '购买一次即可在没有广告的情况下无限使用提示，并使用 60 张额外练习。使用同一商店账号时，可以通过恢复购买重新获得。',
      },
      {
        heading: '4. Plus（自动续订订阅）',
        content: 'Plus 为期 1 个月或 1 年，包含纸张主题、Plus 图样、详细记录以及移除广告的全部权益。购买前会显示价格。确认购买时，费用将从您的 Google Play 或 Apple 账号扣除。除非您在当前订阅期结束前至少 24 小时取消，否则订阅会以相同期限自动续订。您可以在 Google Play 或 App Store 的订阅设置中取消，并可使用至当前订阅期结束。仅删除应用不会取消订阅。',
      },
      {
        heading: '5. 退款',
        content: '退款遵循您购买时所用商店的政策和适用法律。本条款不限制法律赋予消费者的权利。',
      },
      {
        heading: '6. 记录的保存',
        content: '记录保存在您的手机上。如果您删除应用或丢失手机，KokomaSoft 无法恢复这些记录。',
      },
      {
        heading: '7. 责任',
        content: 'KokomaSoft 不保证应用始终无故障运行。但这并不限制因故意或过失造成损害时依法应承担的责任。',
      },
      {
        heading: '8. 变更与适用法律',
        content: '条款变更会在生效前于本页面公布。本条款适用大韩民国法律，同时适用您居住国家或地区的强制性消费者保护规定。',
      },
    ],
    contact: '联系方式',
    privacy: '隐私政策',
  },
  ja: {
    appName: 'Pleat',
    title: '利用規約',
    lastUpdated: '最終更新日：2027年1月1日',
    intro: '本規約は、KokomaSoftが提供する折り紙パズルアプリPleat（韓国語名：하루접기）の利用条件です。',
    sections: [
      {
        heading: '1. アプリ',
        content: 'Pleatは毎日1枚の折り紙パズルを提供します。毎日のパズルと基本の練習100枚は無料です。アプリは個人的な用途でご利用いただけます。',
      },
      {
        heading: '2. 広告の報酬',
        content: '広告を最後まで見ると、案内されたヒントや図案を受け取れます。表示できる広告がないときは、報酬を受け取れません。',
      },
      {
        heading: '3. 広告の削除（1回限りの購入）',
        content: '一度購入すると、広告なしでヒントを無制限に使え、追加の練習60枚を利用できます。同じストアアカウントでは、購入の復元で再び受け取れます。',
      },
      {
        heading: '4. Plus（自動更新サブスクリプション）',
        content: 'Plusは1か月または1年のサブスクリプションで、紙のテーマ、Plusの図案、詳しい記録、広告の削除の特典を含みます。価格は購入前に表示されます。料金は購入の確認時にGoogle PlayまたはAppleのアカウントに請求されます。期間終了の24時間前までに解約しない限り、同じ期間で自動更新されます。解約はGoogle PlayまたはApp Storeのサブスクリプション設定ででき、残りの期間は最後まで利用できます。アプリを削除しただけでは解約されません。',
      },
      {
        heading: '5. 返金',
        content: '返金は、購入したストアのポリシーと関連法令に従います。本規約は、法律が保障する消費者の権利を制限しません。',
      },
      {
        heading: '6. 記録の保管',
        content: '記録は端末に保存されます。アプリを削除したり端末を紛失したりした場合、KokomaSoftは記録を復元できません。',
      },
      {
        heading: '7. 責任',
        content: 'KokomaSoftは、アプリが常に不具合なく動作することを保証しません。ただし、当方の故意または過失による損害についての法的責任を制限するものではありません。',
      },
      {
        heading: '8. 変更と準拠法',
        content: '規約を変更する場合は、施行前にこのページでお知らせします。本規約には大韓民国の法律が適用され、お住まいの国の強行的な消費者保護規定もそのまま適用されます。',
      },
    ],
    contact: 'お問い合わせ',
    privacy: 'プライバシーポリシー',
  },
};

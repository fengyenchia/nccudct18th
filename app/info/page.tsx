import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import ExhibitionMap from './_components/ExhibitionMap';

export const metadata: Metadata = {
  title: '展覽資訊｜NCCU DCT 18th',
  description: '政大數位內容學程第十八屆畢業製作：展期、地點、開放時間與交通資訊。',
};

/*
 * 展覽資訊頁（/info）
 * 依 Figma「展覽資訊」桌機 1440 與手機 402 兩張設計圖。
 *
 * 字級（global.css 的字級變數；響應式字級用變數組合，因為 text-page-title 等 class 不能加 lg:）
 * - 區塊標題：手機 Title 2（28px）→ 桌機 Title 1（36px），粗體
 * - 展期、地點：手機 Title 4（20px）→ 桌機 Title 1（36px），粗體
 * - 副標、開放時間：Text 1（text-body，手機 20px／桌機 24px）
 * - 交通方式標題：Title 3（text-subheading，24px）；說明：Text 1（text-body）
 *
 * 間距
 * - 區塊之間 layout/section-gap；標題與內容 spacing/xl
 * - 展覽資訊各行：手機 spacing/m、桌機 spacing/xl
 * - 地圖與交通方式：手機 spacing/xl、桌機 spacing/4xl（48px）
 * - 交通方式三欄欄距 spacing/3xl（36px）；手機直排間距 spacing/xl
 * - 交通方式標題與說明 spacing/m
 */

const TITLE =
  'font-bold leading-(--line-height-title) text-(length:--font-size-section-title) lg:text-(length:--font-size-page-title)';
const HEADLINE =
  'font-bold leading-(--line-height-title) text-(length:--font-size-supporting) lg:text-(length:--font-size-page-title)';

const TRANSIT: { title: string; body: ReactNode }[] = [
  {
    title: '捷運',
    body: (
      <>
        搭乘<strong>板南線</strong>或<strong>文湖線</strong>至<strong>「南港展覽館站」</strong>，往
        <strong> 1 號出口</strong>方向，沿右側地下連通道即可抵達南港展覽館 2 館。
      </>
    ),
  },
  {
    title: '公車',
    body: (
      <>
        搭乘 <strong>205、212、276、306、605、645、951、藍 15、藍 22</strong>{' '}
        等路線，可於南港路西向的<strong>「南港展覽館」站</strong>下車，再步行至南港展覽館 2 館。
      </>
    ),
  },
  {
    title: '自行開車',
    body: (
      <>
        導航至<strong>「台北南港展覽館 2 館」</strong>，抵達後依指標駛入
        <strong> 2 館地下停車場（B1–B3）</strong>。展期間停車費率以現場為準。
      </>
    ),
  },
];

export default function InfoPage() {
  return (
    <div className="relative isolate">
      {/*
        頁面上方的點陣背景，往上延伸到 Header 後面，底部漸層淡出成 color/background。
        背景圖路徑：public/images/landing-background.png（交付檔 assets/landing-background.png）。
        若專案放在其他位置，改下方背景圖 class 裡的圖片路徑。
      */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-40 z-0 aspect-[402/760] bg-[url('/images/landing-background.png')] bg-cover bg-top [mask-image:linear-gradient(to_bottom,black_55%,transparent)] lg:aspect-[1440/1180]"
      />

      <div className="page-container relative z-10 flex flex-col gap-(--layout-section-gap) pt-xl pb-(--layout-section-gap) lg:pt-[calc(var(--layout-section-gap)*2)]">
        {/* 展覽資訊 */}
        <section id="info" aria-labelledby="info-title" className="flex flex-col gap-xl">
          <h1 id="info-title" className={TITLE}>
            展覽資訊
          </h1>

          {/* 桌機：左右兩欄、兩列對齊；手機：置中直排（不顯示副標） */}
          <div className="grid grid-cols-1 gap-y-m text-center lg:grid-cols-2 lg:gap-x-xl lg:gap-y-xl lg:text-left">
            <p className={HEADLINE}>2027/5/21 – 2027/5/24</p>
            <p className={`${HEADLINE} lg:text-right`}>@新一代設計展　南港展覽館 2 館</p>
            <p className="text-body hidden lg:block">國立政治大學數位內容與科技學程第十八屆畢業製作</p>
            <p className="text-body lg:text-right">
              <span className="hidden lg:inline">每日 </span>10:00 – 17:00，假日至 18:00
            </p>
          </div>
        </section>

        {/* 交通資訊 */}
        <section id="transport" aria-labelledby="transport-title" className="flex flex-col gap-xl">
          <h2 id="transport-title" className={TITLE}>
            交通資訊
          </h2>

          <div className="flex flex-col gap-xl lg:gap-4xl">
            {/* 地圖：沿用 ExhibitionMap 元件，外框比例依設計圖（手機 346:223、桌機 1344:519） */}
            <div className="aspect-[346/223] w-full overflow-hidden lg:aspect-[1344/519]">
              <ExhibitionMap />
            </div>

            <div className="grid grid-cols-1 gap-xl lg:grid-cols-3 lg:gap-3xl">
              {TRANSIT.map(({ title, body }) => (
                <section key={title} className="flex flex-col gap-m">
                  <h3 className="text-subheading">{title}</h3>
                  <p className="text-body [&_strong]:font-bold">{body}</p>
                </section>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
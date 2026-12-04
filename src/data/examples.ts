// Three examples on the Consulting page (3 Dec 2026). Samuel: "I advised as well during interview the head of digital
// of ile de france mobilite, in terms of vision, i say tokyo as example for them where train station are like activity
// social ecosystem ... I also work with non profit where I operationally organised art event, for fontenay aux roses".
// The Île-de-France Mobilités line says "shared with", not "advised", because it happened in an interview, not under
// a contract. The non-profit is not named. 4 Dec, Samuel: "the event them was rurality and ecology": the picture is
// Antoine Vollon's 1874 painting of a meadow near Fontenay-aux-Roses (public domain), art and rurality in the same place. The Japanese is AI-written and is in the review workbook.

import { JA_MONOGRAPHS } from "./ja";
import { MONOGRAPHS } from "./site";

const m01 = MONOGRAPHS[0];

export const EXAMPLES = {
  en: {
    title: "Examples.",
    label: "Research, vision, operations",
    read: "Read",
    items: [
      {
        number: "01",
        field: "Ecology",
        title: m01.title,
        body: m01.subtitle,
        href: `/monographs/${m01.slug}`,
        picture: { src: "/images/consulting/biochar-hands.jpg", credit: "Photo: Tim Brunauer for GIZ, CC BY-SA 4.0, via Wikimedia Commons (cropped)", alt: "Hands holding biochar made from encroacher bush in Namibia." },
      },
      {
        number: "02",
        field: "Mobility",
        title: "Stations as social ecosystems",
        body: "A vision shared with the head of digital at Île-de-France Mobilités: Tokyo, where train stations are places of activity and social life.",
        picture: { src: "/images/consulting/tokyo-station-night.jpg", credit: "Photo: Dick Thomas Johnson, CC BY 2.0, via Wikimedia Commons (cropped)", alt: "Two people under one umbrella in front of Tokyo Station at night." },
      },
      {
        number: "03",
        field: "Culture",
        title: "Art event operations",
        body: "Operations for a non-profit art event on rurality and ecology in Fontenay-aux-Roses, Greater Paris.",
        picture: { src: "/images/consulting/fontenay-vollon.jpg", credit: "Painting: Antoine Vollon, The road from Bourg-la-Reine near Fontenay-aux-Roses (1874), Museum Gouda, public domain, via Wikimedia Commons (cropped)", alt: "Antoine Vollon's 1874 painting of cows in a meadow near Fontenay-aux-Roses, under a tall tree." },
      },
    ],
  },
  ja: {
    title: "事例",
    label: "調査・ビジョン・運営",
    read: JA_MONOGRAPHS.read,
    items: [
      {
        number: "01",
        field: JA_MONOGRAPHS.m01.field,
        title: JA_MONOGRAPHS.m01.titleJa,
        en: m01.title,
        body: JA_MONOGRAPHS.m01.subtitle,
        href: `/ja/monographs/${m01.slug}`,
        picture: { src: "/images/consulting/biochar-hands.jpg", credit: "Photo: Tim Brunauer for GIZ, CC BY-SA 4.0, via Wikimedia Commons (cropped)", alt: "ナミビアの侵入性低木からつくられたバイオ炭を手に持つ様子。" },
      },
      {
        number: "02",
        field: "モビリティ",
        title: "活動と交流の場としての駅",
        body: "イル・ド・フランス・モビリテのデジタル部門責任者に共有したビジョン。駅が活動と人の交流の場になっている東京を例にしました。",
        picture: { src: "/images/consulting/tokyo-station-night.jpg", credit: "Photo: Dick Thomas Johnson, CC BY 2.0, via Wikimedia Commons (cropped)", alt: "夜の東京駅の前で、ひとつの傘の下にいる二人。" },
      },
      {
        number: "03",
        field: "文化",
        title: "アートイベントの運営",
        body: "非営利団体による、田園とエコロジーをテーマにしたアートイベントの運営（フォントネー＝オー＝ローズ、グラン・パリ）。",
        picture: { src: "/images/consulting/fontenay-vollon.jpg", credit: "Painting: Antoine Vollon, The road from Bourg-la-Reine near Fontenay-aux-Roses (1874), Museum Gouda, public domain, via Wikimedia Commons (cropped)", alt: "フォントネー＝オー＝ローズ近郊の牧草地と牛、大きな木を描いたアントワーヌ・ヴォロンの1874年の絵画。" },
      },
    ],
  },
} as const;

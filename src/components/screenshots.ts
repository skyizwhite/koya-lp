import type { StaticImageData } from "next/image";
import type { Locale } from "@/content";
import enEditor from "@/assets/en/editor.png";
import enForm from "@/assets/en/form.png";
import enHistory from "@/assets/en/history.png";
import enInquiry from "@/assets/en/inquiry.png";
import enList from "@/assets/en/list.png";
import enMedia from "@/assets/en/media.png";
import enMobile from "@/assets/en/mobile.png";
import enSpaces from "@/assets/en/spaces.png";
import jaEditor from "@/assets/ja/editor.png";
import jaForm from "@/assets/ja/form.png";
import jaHistory from "@/assets/ja/history.png";
import jaInquiry from "@/assets/ja/inquiry.png";
import jaList from "@/assets/ja/list.png";
import jaMedia from "@/assets/ja/media.png";
import jaMobile from "@/assets/ja/mobile.png";
import jaSpaces from "@/assets/ja/spaces.png";

type Shots = Record<"editor" | "form" | "history" | "inquiry" | "list" | "media" | "mobile" | "spaces", StaticImageData>;

export const screenshots: Record<Locale, Shots> = {
  en: {
    editor: enEditor,
    form: enForm,
    history: enHistory,
    inquiry: enInquiry,
    list: enList,
    media: enMedia,
    mobile: enMobile,
    spaces: enSpaces,
  },
  ja: {
    editor: jaEditor,
    form: jaForm,
    history: jaHistory,
    inquiry: jaInquiry,
    list: jaList,
    media: jaMedia,
    mobile: jaMobile,
    spaces: jaSpaces,
  },
};

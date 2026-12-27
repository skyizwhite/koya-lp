import type { StaticImageData } from "next/image";
import type { Locale } from "@/content";
import enEditor from "@/assets/en/editor.png";
import enForm from "@/assets/en/form.png";
import enHistory from "@/assets/en/history.png";
import enInquiry from "@/assets/en/inquiry.png";
import enList from "@/assets/en/list.png";
import enMedia from "@/assets/en/media.png";
import enSpaces from "@/assets/en/spaces.png";
import enMobile from "@/assets/en/mobile.png";
import enEditorPhone from "@/assets/en/phone/editor.png";
import enFormPhone from "@/assets/en/phone/form.png";
import enHistoryPhone from "@/assets/en/phone/history.png";
import enInquiryPhone from "@/assets/en/phone/inquiry.png";
import enListPhone from "@/assets/en/phone/list.png";
import enMediaPhone from "@/assets/en/phone/media.png";
import enSpacesPhone from "@/assets/en/phone/spaces.png";
import jaEditor from "@/assets/ja/editor.png";
import jaForm from "@/assets/ja/form.png";
import jaHistory from "@/assets/ja/history.png";
import jaInquiry from "@/assets/ja/inquiry.png";
import jaList from "@/assets/ja/list.png";
import jaMedia from "@/assets/ja/media.png";
import jaSpaces from "@/assets/ja/spaces.png";
import jaMobile from "@/assets/ja/mobile.png";
import jaEditorPhone from "@/assets/ja/phone/editor.png";
import jaFormPhone from "@/assets/ja/phone/form.png";
import jaHistoryPhone from "@/assets/ja/phone/history.png";
import jaInquiryPhone from "@/assets/ja/phone/inquiry.png";
import jaListPhone from "@/assets/ja/phone/list.png";
import jaMediaPhone from "@/assets/ja/phone/media.png";
import jaSpacesPhone from "@/assets/ja/phone/spaces.png";

/** The same screen of the admin UI, as a wide window and as a phone shows it. */
export type Screen = { wide: StaticImageData; phone?: StaticImageData };

type Screens = Record<"editor" | "form" | "history" | "inquiry" | "list" | "media" | "spaces" | "mobile", Screen>;

export const screenshots: Record<Locale, Screens> = {
  en: {
    editor: { wide: enEditor, phone: enEditorPhone },
    form: { wide: enForm, phone: enFormPhone },
    history: { wide: enHistory, phone: enHistoryPhone },
    inquiry: { wide: enInquiry, phone: enInquiryPhone },
    list: { wide: enList, phone: enListPhone },
    media: { wide: enMedia, phone: enMediaPhone },
    spaces: { wide: enSpaces, phone: enSpacesPhone },
    mobile: { wide: enMobile },
  },
  ja: {
    editor: { wide: jaEditor, phone: jaEditorPhone },
    form: { wide: jaForm, phone: jaFormPhone },
    history: { wide: jaHistory, phone: jaHistoryPhone },
    inquiry: { wide: jaInquiry, phone: jaInquiryPhone },
    list: { wide: jaList, phone: jaListPhone },
    media: { wide: jaMedia, phone: jaMediaPhone },
    spaces: { wide: jaSpaces, phone: jaSpacesPhone },
    mobile: { wide: jaMobile },
  },
};

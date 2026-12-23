export interface WaiverForm {
  id: string;
  title: string;
  href: string;
}

export const WAIVER_FORMS: WaiverForm[] = [
  {
    id: "qqjwuvczszqltachbpia2",
    title: "Consent for Minor Athlete Participation",
    href: "https://waiver.smartwaiver.com/w/qqjwuvczszqltachbpia2/web/",
  },
  {
    id: "ctpkadpmynwsfthiyjtgii",
    title: "Minor Athlete Media, Likeness & Content Release",
    href: "https://waiver.smartwaiver.com/w/ctpkadpmynwsfthiyjtgii/web/",
  },
  {
    id: "pugqfgnkbrfaruzzzugtas",
    title: "Adult Athlete Participation Waiver",
    href: "https://waiver.smartwaiver.com/w/pugqfgnkbrfaruzzzugtas/web/",
  },
  {
    id: "9hs8uv1fbvsptqu9fzhw5x",
    title: "Adult Athlete Media, Likeness & Content Release",
    href: "https://waiver.smartwaiver.com/w/9hs8uv1fbvsptqu9fzhw5x/web/",
  },
  {
    id: "tgthxmmfknnqqbshaqgkfz",
    title: "Participating Coach / Parent Liability Waiver",
    href: "https://waiver.smartwaiver.com/w/tgthxmmfknnqqbshaqgkfz/web/",
  },
  {
    id: "kov9as4lcraiizdh6yyvkw",
    title: "Coach / Independent Contractor / Vendor Media Release",
    href: "https://waiver.smartwaiver.com/w/kov9as4lcraiizdh6yyvkw/web/",
  },
];

export const SMARTWAIVER_WIDGET_SRC =
  "https://app.smartwaiver.com/webpl/f.js?webpl_waiver=splashpage-195553&webpl_title=Sign%20waivers%20for%20student%20athletes&webpl_align=Right&webpl_fontsize=20&webpl_background=%23f21d2f&webpl_fontcolor=%23FFFFFF&webpl_font=Verdana";

/** SmartWaiver IDs used for the AZ Exclusive Hoops open-run landing page. */
export const AZ_EXCLUSIVE_HOOPS_WAIVER_IDS = {
  liability: "pugqfgnkbrfaruzzzugtas",
  media: "9hs8uv1fbvsptqu9fzhw5x",
} as const;

export function getWaiverFormById(id: string): WaiverForm | undefined {
  return WAIVER_FORMS.find((form) => form.id === id);
}

/** SmartWaiver IDs a parent signs for a child in Youth Training Sessions. */
export const MINOR_WAIVER_IDS = {
  liability: "qqjwuvczszqltachbpia2",
  media: "ctpkadpmynwsfthiyjtgii",
} as const;

export function getMinorWaivers(): { liability: WaiverForm; media: WaiverForm } {
  const liability = getWaiverFormById(MINOR_WAIVER_IDS.liability);
  const media = getWaiverFormById(MINOR_WAIVER_IDS.media);
  if (!liability || !media) {
    throw new Error("Minor athlete waiver forms are not configured.");
  }
  return { liability, media };
}

export function getAzExclusiveHoopsWaivers(): {
  liability: WaiverForm;
  media: WaiverForm;
} {
  const liability = getWaiverFormById(AZ_EXCLUSIVE_HOOPS_WAIVER_IDS.liability);
  const media = getWaiverFormById(AZ_EXCLUSIVE_HOOPS_WAIVER_IDS.media);
  if (!liability || !media) {
    throw new Error("AZ Exclusive Hoops waiver forms are not configured.");
  }
  return { liability, media };
}

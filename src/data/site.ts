export const site = {
  name: "Further South",
  eyebrow: "Further South", // shown above the title; change or set to '' to hide
  location: "Holiday Inn, Portsmouth",
  date: "March 5th-8th",
  description: "UK furry convention",
  logo: "/favicon.svg",
  hotel_code_url:
    "https://www.ihg.com/redirect?path=rates&brandCode=HI&localeCode=en&regionCode=925&hotelCode=PMEHP&checkInDate=05&checkInMonthYear=022027&checkOutDate=08&checkOutMonthYear=022027&_PMID=99801505&GPC=FS1&cn=no&adjustMonth=false&showApp=true&monthIndex=00",
  nav: [
    { label: "Registration", folder: "registration" },
    { label: "Activities", folder: "activities" },
    { label: "About Us", folder: "about-us" },
    { label: "Wyvern Events", folder: "wyvern-events" },
  ],
};

export type Site = typeof site;

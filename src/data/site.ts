const discountCode = "FS1";

export const site = {
  name: "Further South",
  eyebrow: "Further South", // shown above the title; change or set to '' to hide
  date: "March 5th-8th",
  description: "UK furry convention",
  logo: "/favicon.svg",
  hotel: {
    name: "Holiday Inn Portsmouth",
    address: "Pembroke Road, Portsmouth, PO1 2TA",
    latitude: 50.7891185,
    longitude: -1.098468,
    discountCode,
    discountExpiry: "22nd January 2027",
    bookingUrl: `https://www.ihg.com/redirect?path=rates&brandCode=HI&localeCode=en&regionCode=925&hotelCode=PMEHP&checkInDate=05&checkInMonthYear=022027&checkOutDate=08&checkOutMonthYear=022027&_PMID=99801505&GPC=${encodeURIComponent(discountCode)}&cn=no&adjustMonth=false&showApp=true&monthIndex=00`,
  },
  nav: [
    { label: "Registration", folder: "registration" },
    { label: "Activities", folder: "activities" },
    { label: "About Us", folder: "about-us" },
    { label: "Wyvern Events", folder: "wyvern-events" },
  ],
};

export type Site = typeof site;

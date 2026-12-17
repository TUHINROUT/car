// EDIT THIS FILE to change business details shown across the whole website.
export const site = {
  name: "Eumundi Noosa Auto Wreckers",
  shortName: "Eumundi Noosa",
  tagline: "Quality used car parts, wrecking vehicles & Ford F-Series specialists",
  phoneMobile: "0418 723 080",
  phoneLandline: "07 5442 8866",
  email: "info@example.com.au", // TODO: replace with real email
  address: "Eumundi, Sunshine Coast, QLD", // TODO: replace with full street address
  hours: [
    ["Monday - Friday", "8:00am - 5:00pm"],
    ["Saturday", "8:00am - 12:00pm"],
    ["Sunday", "Closed"],
  ],
  social: {
    facebook: "https://www.facebook.com/",
    gumtree: "https://www.gumtree.com.au/",
    tradingPost: "https://www.tradingpost.com.au/",
  },
  whatsapp: "61418723080", // international format, no + or spaces (0418 723 080 -> 61418723080)
  url: "https://www.example.com.au", // TODO: replace with live domain
};

export const tel = (n) => "tel:" + n.replace(/\s+/g, "");

export const waLink = (msg = "Hi, I'd like to enquire about a car or part.") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`;

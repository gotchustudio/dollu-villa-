/* SITE SETTINGS — the one file to edit when confirmed details change. */
window.SITE = {
  name: "Dollu Villa",
  businessType: "Holiday Home",
  schemaType: "VacationRental",
  whatsapp: "9779857070491",
  phone: "+977 985-7070491",
  email: "",
  address: {
    en: "Monastery Road, Dakshinkali, Bagmati Province 44600, Nepal",
    ne: "मोनास्ट्री रोड, दक्षिणकाली, बागमती प्रदेश ४४६००, नेपाल"
  },
  rating: { value: 4.7, count: 145 },
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Dollu+Villa%2C+Monastery+Road%2C+Dakshinkali%2C+Bagmati+Province+44600%2C+Nepal",
  mapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3534.758592053814!2d85.25723477546462!3d27.631992376226147!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb3d0078f3bd29%3A0xaffc54f5652423cc!2sDollu%20Villa!5e0!3m2!1sen!2snp!4v1797499360436!5m2!1sen!2snp",
  social: { facebook: "", instagram: "", youtube: "", tiktok: "" },

  // NPR per night. null = hidden. Example: deluxe: 12000
  prices: { suite: null, mountain: null, cottage: null },

  // Hero video. Set to "" to show the still image only.
  video: { desktop: "", mobile: "" },

  // Set to true only after the production domain is configured.
  verified: false,
  url: "https://YOUR-DOMAIN.example"
};

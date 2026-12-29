export const site = {
  name: "Englehart Laundry Boutique",
  url: "https://www.englehartlaundry.ca/",
  title: "Englehart Laundry Boutique | Self-Service Laundromat in Englehart, ON",
  description: "Self-service coin laundry at 41 Third St. in Englehart, Ontario. Commercial washing machines for everyday laundry and bulky items. Open daily, 7am–10pm.",
  phone: "+1 (705) 492-8910",
  telephone: "+17054928910",
  image: "https://www.englehartlaundry.ca/hero-image-container@3x.png",
  directions: "https://www.google.com/maps/search/?api=1&query=41+Third+St%2C+Englehart%2C+ON+P0J+1H0",
};

export const businessSchema = {
  "@context": "https://schema.org",
  "@type": "DryCleaningOrLaundry",
  "@id": `${site.url}#business`,
  name: site.name,
  url: site.url,
  description: site.description,
  telephone: site.telephone,
  image: site.image,
  logo: `${site.url}logo-1@2x.png`,
  address: {
    "@type": "PostalAddress",
    streetAddress: "41 Third St.",
    addressLocality: "Englehart",
    addressRegion: "ON",
    postalCode: "P0J 1H0",
    addressCountry: "CA",
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "07:00",
    closes: "22:00",
  },
};

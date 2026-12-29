export const site = {
  name: "Englehart Laundry Boutique",
  url: "https://www.englehartlaundry.ca/",
  title: "Englehart Laundry Boutique | Self-Service Laundromat in Englehart, ON",
  description: "Self-service coin laundry at 41 Third St. in Englehart, Ontario. Commercial washing machines for everyday laundry and bulky items. Open daily, 7am–10pm.",
  phone: "+1 (705) 492-8910",
  telephone: "+17054928910",
  image: "https://www.englehartlaundry.ca/hero-image-container@3x.png",
  directions: "https://www.google.com/maps/search/?api=1&query=Englehart%20Laundry%20Boutique%2C%2041%20Third%20St%2C%20Englehart%2C%20Ontario",
  facebook: "https://www.facebook.com/profile.php?id=61571775994455",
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
  sameAs: [site.facebook],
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

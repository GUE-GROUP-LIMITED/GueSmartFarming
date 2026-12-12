export const websiteSections = [
  {
    id: "feed",
    title: "Feed Mill Production",
    image: "/bags.png",
    imageAlt: "Gue Smart Farming feed and fertilizer bag lineup",
    cards: [
      {
        title: "Poultry Feed",
        description: "Starter, grower, finisher, and layer feeds made from carefully selected local ingredients."
      },
      {
        title: "Fish Feed",
        description: "Floating and sinking feeds for catfish and tilapia farming."
      },
      {
        title: "Pig Feed",
        description: "High-protein feed designed to support healthy growth in pigs."
      }
    ]
  },
  {
    id: "farm",
    title: "Integrated Farm System",
    cards: [
      {
        title: "Poultry Units",
        description: "Broilers and layers raised for dependable farm supply and local market demand."
      },
      {
        title: "Fish Ponds",
        description: "Catfish ponds managed with careful feeding and clean water practices."
      },
      {
        title: "Piggery",
        description: "Well-managed pig housing for healthy livestock and steady supply."
      }
    ]
  },
  {
    id: "fertilizer",
    title: "Organic Fertilizer Production",
    cards: [
      {
        title: "Manure Recycling",
        description: "We turn animal waste into high-quality organic fertilizer."
      },
      {
        title: "Compost Products",
        description: "Eco-friendly soil products that help crops grow stronger."
      },
      {
        title: "Bio Fertilizer",
        description: "Nutrient-rich fertilizer for healthier crops and better harvests."
      }
    ]
  }
];

export const shopProducts = [
  {
    id: "starter",
    name: "Broiler Starter (50kg)",
    price: 42000,
    previewClass: "label-starter",
    description: "High-protein starter feed for strong, healthy chick growth."
  },
  {
    id: "grower",
    name: "Broiler Grower (50kg)",
    price: 38000,
    previewClass: "label-grower",
    description: "Balanced nutrition for steady weight gain and flock health."
  },
  {
    id: "fish",
    name: "Fish Feed Floating (50kg)",
    price: 50000,
    previewClass: "label-fish",
    description: "Floating feed formulated for catfish and tilapia farming."
  },
  {
    id: "pig",
    name: "Pig Feed (50kg)",
    price: 36000,
    previewClass: "label-pig",
    description: "High-protein feed supporting healthy pig growth."
  },
  {
    id: "fertilizer",
    name: "Organic Manure (50kg)",
    price: 8000,
    previewClass: "label-fertilizer",
    description: "Organic manure that nourishes soil and strengthens crops."
  }
];

const contactEmail = "farms@guegroup.com";
const headOfficeStreet = "Suite 19, Paper House & Office Suites, No. 14 Balewa Crescent, High Level";
const headOfficeAddress = `${headOfficeStreet}, Makurdi, Benue State, Nigeria`;
const farmFacilityAddress = "Plot 00004, Ugondo Phase V/MK05/Ugondo District, Makurdi, Benue State, Nigeria";

export const contactDetails = {
  headOfficeAddress,
  headOfficeStreet,
  farmFacilityAddress,
  phoneLabel: "0904 115 7068",
  phoneHref: "tel:+2349041157068",
  email: contactEmail,
  whatsappHref: "https://wa.me/2349041157068?text=Hello%20Gue%20Smart%20Farming%20Limited%2C%20I%20want%20to%20make%20an%20order.",
  emailHref: `mailto:${contactEmail}?subject=Product%20Inquiry%20-%20Gue%20Smart%20Farming`,
  headOfficeMapHref: `https://maps.google.com/?q=${encodeURIComponent(headOfficeAddress)}`,
  farmFacilityMapHref: `https://maps.google.com/?q=${encodeURIComponent(farmFacilityAddress)}`
};

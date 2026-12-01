export const FACEBOOK_REVIEWS_URL =
  "https://www.facebook.com/chorus.vivace/reviews/?id=100090051948024&sk=reviews";

export type Testimonial = {
  name: string;
  quote: string;
  occasion?: string;
  dateLabel?: string;
};

/** Public Facebook recommendations for Vivàce Chorus (source: FACEBOOK_REVIEWS_URL). */
export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Joel Peries",
    occasion: "Wedding · St. Mary's Church, Dehiwala",
    dateLabel: "June 2026",
    quote:
      "The choir was absolutely beautiful and added a truly special touch to our wedding ceremony. Every hymn was performed with grace, harmony, and sincerity, creating a deeply moving and heartfelt atmosphere throughout the service.",
  },
  {
    name: "Manoj Bogahawatta",
    occasion: "Wedding Holy Mass",
    dateLabel: "May 2026",
    quote:
      "The choir’s voices were absolutely stunning — powerful, soothing, and deeply moving. The hymns were beautifully sung with such grace, harmony, and emotion that they created a truly peaceful and divine atmosphere throughout the Mass. Truly the most beautiful choir performances I’ve experienced.",
  },
  {
    name: "Dewinda Fernando",
    occasion: "Wedding liturgy",
    dateLabel: "May 2026",
    quote:
      "A truly beautiful and well-organized choir for Holy Mass celebrations. The vocals were harmonious, elegant, and created a peaceful spiritual atmosphere throughout the ceremony. Professional, talented, and highly recommended for any wedding liturgy.",
  },
  {
    name: "Ashini de Silva",
    occasion: "Wedding Mass",
    dateLabel: "January 2026",
    quote:
      "I would like to express my heartfelt gratitude to Lakmith and the entire choir for making our wedding Mass truly unforgettable. Choosing your choir was one of the best decisions we made for our wedding. The support, kindness, and guidance you gave us throughout the entire process went far beyond what was expected.",
  },
  {
    name: "Krishan Walpalage",
    occasion: "Wedding ceremony",
    dateLabel: "January 2026",
    quote:
      "Our heartfelt thanks to the church choir for their beautiful performance during our wedding ceremony. I am truly grateful for the rehearsal provided beforehand, which was really helpful in preparing me for the service, coming from a Buddhist background.",
  },
];

export const TESTIMONIALS_SUMMARY = {
  recommendRate: "100%",
  reviewCount: 6,
} as const;

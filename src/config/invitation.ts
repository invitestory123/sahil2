/**
 * SINGLE SOURCE OF TRUTH FOR THIS INVITATION.
 */

import galleryFour from "@/assets/gallery-4.jpg";
import galleryPhere from "@/assets/gallery-phere.jpg";
import galleryDinner from "@/assets/gallery-dinner.jpg";

export type InviteEvent = {
  key: string;
  name: string;
  /** ISO 8601 with timezone offset */
  startsAt: string;
  /** duration in minutes, used for calendar entries */
  durationMinutes: number;
  venue: string;
  address: string;
  dressCode: string;
  /** any CSS colour token or hex used only as a small dress-code dot */
  dressCodeColor: string;
  note?: string;
};

export const invitation = {
  couple: {
    groom: "Sahil Bhatia",
    bride: "Linh Kieu",
    monogram: "S & L",
    hashtag: "#SahilWedsLinh",
  },

  /** The main muhurat — powers the countdown and the primary calendar button */
  mainEvent: {
    title: "Sahil & Linh — Wedding Ceremony (Baraat & Phere)",
    startsAt: "2027-01-16T15:00:00+05:30",
    durationMinutes: 240,
    dateLabel: "Saturday, 16 January 2027",
    timeLabel: "3:00 PM onwards",
  },

  families: {
    groomSide: {
      parents: "Mr Anil and Poonam Bhatia",
      line: "request the pleasure of your company to celebrate the wedding of their beloved son",
    },
    brideSide: {
      parents: "Mrs. Ngoc Tran",
      line: "together with the family of their beloved daughter",
    },
  },

  invitationNote:
    "Two days of laughter, love, and celebration await. Come ready to dance, feast, and make memories with us! Your presence and warm blessings would mean the world to us as we begin this beautiful new journey together.",

  events: [
    {
      key: "baraat",
      name: "Baraat",
      startsAt: "2027-01-16T15:00:00+05:30",
      durationMinutes: 60,
      venue: "Club Florence",
      address: "BLOCK-E, Sushant Lok 2, Sector 56, Gurugram",
      dressCode: "Traditional Royal Formals",
      dressCodeColor: "#C9A84C",
      note: "3:00 PM onwards · The grand Baraat procession with dhol, music, and joyous dancing.",
    },
    {
      key: "phere",
      name: "Phere",
      startsAt: "2027-01-16T16:00:00+05:30",
      durationMinutes: 150,
      venue: "Club Florence",
      address: "BLOCK-E, Sushant Lok 2, Sector 56, Gurugram",
      dressCode: "Traditional Royal Formals",
      dressCodeColor: "#991B1B",
      note: "4:00 PM onwards · Sacred wedding pheras around the holy fire under the mandap.",
    },
    {
      key: "dinner",
      name: "Dinner Celebration",
      startsAt: "2027-01-16T19:00:00+05:30",
      durationMinutes: 210,
      venue: "Club Florence",
      address: "BLOCK-E, Sushant Lok 2, Sector 56, Gurugram",
      dressCode: "Celebratory Elegant",
      dressCodeColor: "#7B1E2B",
      note: "7:00 PM onwards · A celebratory grand dinner to feast and rejoice with loved ones.",
    },
  ] satisfies InviteEvent[],

  venue: {
    name: "Club Florence",
    address: "BLOCK-E, Sushant Lok 2, Sector 56, Gurugram, Ghata, Haryana 122011, India",
    lat: 28.4272,
    lng: 77.0984,
    mapLink: "https://share.google/Euf1IeNZhsN3zTcJP",
    directionsNote: "Valet parking available at the venue. Located near Golf Course Extension Road in Sector 56.",
  },

  gallery: [
    {
      src: galleryFour,
      alt: "Baraat procession with dhol players",
      eventKey: "baraat",
      objectPosition: "50% 25%",
    },
    {
      src: galleryPhere,
      alt: "Sahil and Linh taking sacred Phere under the mandap",
      eventKey: "phere",
      objectPosition: "50% 28%",
    },
    {
      src: galleryDinner,
      alt: "Candlelit wedding dinner celebration",
      eventKey: "dinner",
      objectPosition: "50% 35%",
    },
  ],

  closing: {
    blessing: "Two souls, two cultures, and a lifetime of shared dreams beginning with your presence.",
    signOff: "With warm hearts and gratitude,",
  },

  contacts: [],
} as const;

export type Invitation = typeof invitation;

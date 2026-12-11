/**
 * schema.org structured data for a room page: the nightly Offer for the
 * room, with the HotelRoom itself as `itemOffered`.
 */

import { BRAND_NAME } from "@/app/lib/brand";
import { SITE_URL } from "@/app/lib/site";
import { absoluteUrl } from "@/app/lib/seo";
import { CURRENCY } from "@/app/components/Currency";
import { detailedRoomPageContent } from "@/app/data/roomDetailContentData";
import {
  calculateRating,
  getBuiltInReviews,
} from "@/app/data/roomReviewsData";
import {
  getRoomPath,
  getRoomPhotos,
  type Room,
} from "@/app/rooms/[id]/_lib/room";

const hotel = {
  "@type": "Hotel",
  name: BRAND_NAME,
  url: SITE_URL,
};

// "420 sq.ft." -> 420 square feet (UN/CEFACT code FTK)
const getFloorSize = (size: string) => {
  const value = Number.parseFloat(size.replace(/,/g, ""));

  return /sq\.?\s*ft/i.test(size) && value > 0
    ? { "@type": "QuantitativeValue", value, unitCode: "FTK" }
    : undefined;
};

export const roomOfferJsonLd = (room: Room, description: string) => {
  const url = absoluteUrl(getRoomPath(room));

  // Only the built-in reviews are public; visitor reviews stay in their browser
  const reviews = getBuiltInReviews(room.id);
  const floorSize = getFloorSize(room.size);

  return {
    "@context": "https://schema.org",
    "@type": "Offer",
    "@id": `${url}#offer`,
    url,
    name: room.name,
    description,
    price: room.price,
    priceCurrency: CURRENCY.code,
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      price: room.price,
      priceCurrency: CURRENCY.code,
      unitText: "night",
    },
    availability:
      room.totalRooms > 0
        ? "https://schema.org/InStock"
        : "https://schema.org/SoldOut",
    offeredBy: hotel,
    itemOffered: {
      "@type": "HotelRoom",
      "@id": `${url}#room`,
      name: room.name,
      description,
      url,
      image: getRoomPhotos(room).map(absoluteUrl),
      occupancy: {
        "@type": "QuantitativeValue",
        maxValue: room.guests,
      },
      bed: { "@type": "BedDetails", typeOfBed: room.beds },
      ...(floorSize && { floorSize }),
      amenityFeature: detailedRoomPageContent.roomAmenities.map(
        (amenity) => ({
          "@type": "LocationFeatureSpecification",
          name: amenity.label,
          value: true,
        }),
      ),
      containedInPlace: hotel,
      ...(reviews.length > 0 && {
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: calculateRating(reviews),
          reviewCount: reviews.length,
          bestRating: 5,
          worstRating: 1,
        },
      }),
    },
  };
};

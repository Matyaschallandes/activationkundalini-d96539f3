/** Shared therapeutic offer rules; shop products keep their own pricing. */
export const sessionOffer = {
  discovery: {
    priceChf: 0,
    durationMinutes: 30,
    includesSpinalReading: true,
    includesSoulRetrievalMeditation: true,
  },
  completeSession: {
    durationMinutes: 120,
    pricing: "prix-libre",
    fixedPriceChf: null,
  },
} as const;
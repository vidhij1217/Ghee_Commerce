'use server'

import { offers } from '@/lib/data/admin-data'
import type { Offer } from '@/types/offer'

export async function fetchOffers(): Promise<Offer[]> {
  return offers
}

export async function fetchOfferById(offerId: string): Promise<Offer | undefined> {
  return offers.find((offer) => offer.id === offerId)
}

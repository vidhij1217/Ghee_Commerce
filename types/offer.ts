export interface Offer {
  id: string
  title: string
  description: string
  discountType: 'percentage' | 'fixed' | 'bogo'
  discountValue: number
  code: string
  startDate: string
  endDate: string
  isActive: boolean
  usageCount: number
  maxUsage: number
}

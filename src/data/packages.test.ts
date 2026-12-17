import { describe, expect, it } from 'vitest'
import { describeAmenities, lodgePackages } from './packages'

describe('describeAmenities', () => {
  it('lists amenities in order with plural forms', () => {
    const entire = lodgePackages.find((p) => p.id === 'entire-lodge')!
    expect(describeAmenities(entire)).toBe(
      '10 beds, 6 full baths, 2 washers/dryers, 2 kitchens, 3 refrigerators',
    )
  })

  it('uses singular forms for a count of one', () => {
    expect(describeAmenities({ id: 'studio', name: 'Test', kitchens: 1, refrigerators: 1 })).toBe(
      '1 kitchen, 1 refrigerator',
    )
  })

  it('skips missing and zero counts', () => {
    expect(describeAmenities({ id: 'studio', name: 'Test', beds: 0, fullBaths: 2 })).toBe(
      '2 full baths',
    )
  })
})

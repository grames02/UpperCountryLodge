export interface LodgePackage {
  id: 'entire-lodge' | 'original-house' | 'new-part' | 'studio'
  name: string
  /** Amenity counts. Leave a field out when it does not apply. */
  beds?: number
  fullBaths?: number
  washerDryers?: number
  kitchens?: number
  kitchenettes?: number
  refrigerators?: number
  miniFridges?: number
}

// From docs/design/Lodge Packages Page.png. TODO: confirm Studio beds/baths.
export const lodgePackages: LodgePackage[] = [
  {
    id: 'entire-lodge',
    name: 'Entire Lodge',
    beds: 10,
    fullBaths: 6,
    washerDryers: 2,
    kitchens: 2,
    refrigerators: 3,
  },
  {
    id: 'original-house',
    name: 'Original House',
    beds: 5,
    fullBaths: 3,
    washerDryers: 1,
    kitchens: 1,
    refrigerators: 1,
  },
  {
    id: 'new-part',
    name: 'New Part',
    beds: 5,
    fullBaths: 2,
    kitchenettes: 1,
    miniFridges: 1,
  },
  {
    id: 'studio',
    name: 'The Studio',
    washerDryers: 1,
    kitchens: 1,
    refrigerators: 2,
  },
]

const labels: [keyof LodgePackage, string, string][] = [
  ['beds', 'bed', 'beds'],
  ['fullBaths', 'full bath', 'full baths'],
  ['washerDryers', 'washer/dryer', 'washers/dryers'],
  ['kitchens', 'kitchen', 'kitchens'],
  ['kitchenettes', 'kitchenette', 'kitchenettes'],
  ['refrigerators', 'refrigerator', 'refrigerators'],
  ['miniFridges', 'mini fridge', 'mini fridges'],
]

/** "10 beds, 6 full baths, ..." with correct singular/plural forms. */
export function describeAmenities(pkg: LodgePackage): string {
  return labels
    .flatMap(([key, one, many]) => {
      const count = pkg[key]
      if (typeof count !== 'number' || count <= 0) return []
      return `${count} ${count === 1 ? one : many}`
    })
    .join(', ')
}

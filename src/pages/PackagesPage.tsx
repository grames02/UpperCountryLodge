import { PageSection } from '../components/PageSection'
import { describeAmenities, lodgePackages } from '../data/packages'

export function PackagesPage() {
  return (
    <PageSection title="Available Packages">
      <p>
        Rent the whole lodge for a big gathering, or just the space you need. Reservations will open
        once construction is complete.
      </p>
      <ol className="space-y-5">
        {lodgePackages.map((pkg, i) => (
          <li key={pkg.id}>
            <h2 className="text-pine text-xl font-semibold">
              Package {i + 1}: {pkg.name}
            </h2>
            <p className="italic">{describeAmenities(pkg)}</p>
          </li>
        ))}
      </ol>
    </PageSection>
  )
}

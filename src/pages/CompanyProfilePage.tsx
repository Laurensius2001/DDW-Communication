import { ProfileHeroOverview } from '@/components/sections/profile/ProfileHeroOverview'
import { ProfileIntegratedValue } from '@/components/sections/profile/ProfileIntegratedValue'
import { ProfileCredentialsSummary } from '@/components/sections/profile/ProfileCredentialsSummary'
import { ProfileDownloadCard } from '@/components/sections/profile/ProfileDownloadCard'

export function CompanyProfilePage() {
  return (
    <>
      <ProfileHeroOverview />
      <ProfileIntegratedValue />
      <ProfileCredentialsSummary />
      <ProfileDownloadCard />
    </>
  )
}

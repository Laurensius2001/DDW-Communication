import { ProjectsHoverHero } from '@/components/sections/projects/ProjectsHoverHero'
import { ProjectsAllGrid } from '@/components/sections/projects/ProjectsAllGrid'

export function ProjectsPage() {
  const handleJumpToAll = () => {
    const el = document.getElementById('all-projects-grid')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <>
      <ProjectsHoverHero onJumpToAll={handleJumpToAll} />
      <ProjectsAllGrid />
    </>
  )
}

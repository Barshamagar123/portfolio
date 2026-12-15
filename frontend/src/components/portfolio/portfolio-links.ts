import type { PreviewData } from '../../api/userPreview'

type Project = PreviewData['projects'][number]

export function getProjectHref(data: PreviewData, project: Project): string {
  if (!data.isPreview && data.user.username && project.slug) {
    return `/${encodeURIComponent(data.user.username)}/projects/${encodeURIComponent(project.slug)}`
  }
  return project.link || '#work'
}

export function isExternalProjectLink(data: PreviewData, project: Project): boolean {
  return Boolean(project.link) && (data.isPreview || !data.user.username || !project.slug)
}

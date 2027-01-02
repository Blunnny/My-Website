import type { BlogType } from '@/lib/blogs'

export const COLLECT_TAG = '好文转载'
export const ALL = '全部'

export type PrimaryCategory = '我的博客' | '文章收藏' | '学习资料'
export const primaryCategories: PrimaryCategory[] = [
  '我的博客',
  '文章收藏',
  '学习资料',
]

export const myCategoryLabels: Record<string, string> = {
  accounting: '会计',
  essays: '随笔',
  readingnotes: '读书笔记',
}

export const studyCategoryLabels: Record<string, string> = {
  computer: '计算机',
  cpa: 'CPA',
  finance: '金融',
}

export const mySubCategoryLabels: Record<string, Record<string, string>> = {
  cpa: {
    Accounting: '会计',
    Audit: '审计',
    EconomicLaw: '经济法',
    FinancialManagement: '财务管理',
    Strategy: '战略',
    Tax: '税法',
  },
  computer: {
    MYSQL: 'MySQL',
    计算机网络: '计算机网络',
  },
  finance: {
    bonds: '债券',
    forecasting: '财务预测',
    'quantitative-investment': '量化投资',
    valuation: '估值',
  },
}

// 这些分类下的文章直接放在分类目录里，subCategory 实际是文件名
export const flatCategoryDirs = ['accounting', 'readingnotes', 'essays']

export const studyCategoryDirs = Object.keys(studyCategoryLabels)

export const collectionCategoryLabels: Record<string, string> = {
  education: '教育',
  finance: '金融',
  game: '游戏',
  growth: '成长',
  love: '爱情',
  meaning: '意义',
  nation: '家国',
  society: '社会',
  technology: '技术',
}

export function isCollected(blog: BlogType) {
  return blog.section === '文章收藏' || (blog.tags?.includes(COLLECT_TAG) ?? false)
}

export function isStudyMaterial(blog: BlogType) {
  return blog.section === '学习资料' || (
    !isCollected(blog) && studyCategoryDirs.includes(blog.category ?? '')
  )
}

export function blogPrimary(blog: BlogType): PrimaryCategory {
  if (blog.section) return blog.section
  if (isCollected(blog)) return '文章收藏'
  if (isStudyMaterial(blog)) return '学习资料'
  return '我的博客'
}

export function labelToDir(labels: Record<string, string>, label: string) {
  return Object.keys(labels).find((dir) => labels[dir] === label) ?? label
}

export function categoryPath(blog: BlogType) {
  if (isCollected(blog)) {
    const dir = blog.subCategory ?? ''
    return {
      primary: '文章收藏' as PrimaryCategory,
      category: collectionCategoryLabels[dir] ?? dir,
      sub: undefined as string | undefined,
    }
  }
  const dir = blog.category ?? ''
  const subDir =
    blog.subCategory && !flatCategoryDirs.includes(dir)
      ? blog.subCategory
      : undefined
  const labels = isStudyMaterial(blog) ? studyCategoryLabels : myCategoryLabels
  return {
    primary: blogPrimary(blog),
    category: labels[dir] ?? dir,
    sub: subDir ? (mySubCategoryLabels[dir]?.[subDir] ?? subDir) : undefined,
  }
}

export function categoryHref(blog: BlogType) {
  const { primary, category, sub } = categoryPath(blog)
  const params = new URLSearchParams({ primaryCategory: primary, category })
  if (sub) params.set('subCategory', sub)
  params.set('page', '1')
  return `/blogs?${params.toString()}`
}

export function displayTags(blog: BlogType) {
  return (blog.tags ?? []).filter((tag) => tag !== COLLECT_TAG)
}

export function formatDateDot(date: string) {
  return date ? date.slice(0, 10).replace(/-/g, '.') : ''
}

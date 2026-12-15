import { expect, it } from 'vitest'
import { renderToString } from 'react-dom/server'
import { App } from './App'
import { companies, profile, projects, webProjects, workProjects, projectFromHash, skills } from './profile'

it('renders all public resume essentials without client JavaScript', () => {
  const html = renderToString(<App />)
  for (const text of [
    '오성준',
    '모바일·웹 개발자',
    'FRONTEND DEVELOPER',
    'React Native로 앱을, React로 웹을 만듭니다.',
    '4년 2개월',
    '건국대학교',
    '컴퓨터공학부',
    'React Native',
    'TypeScript',
    '20ms',
    '8ms',
    '15개 언어',
    '8명',
    'github.com/sunujun',
    'mailto:tiger8708@gmail.com',
    '/seongjun-oh-resume.pdf',
  ])
    expect(html).toContain(text)
  expect(html).not.toMatch(
    /올리브영|define:OMNI|oliveyoung\.tech|010[ -]?\d{4}|생년월일|이력서 \(6\)|\/Users\//i,
  )
})
it('puts mobile experience before web in navigation, projects and skills', () => {
  const html = renderToString(<App />)
  const nav = html.split('<nav ')[1].split('</nav>')[0]
  expect(nav).toContain('앱 개발 실무')
  expect(nav).toContain('href="#projects"')
  expect(nav).toContain('href="#web"')
  expect(nav.indexOf('href="#projects"')).toBeLessThan(nav.indexOf('href="#web"'))
  expect(html.indexOf('id="experience"')).toBeLessThan(html.indexOf('id="projects"'))
  expect(html.indexOf('id="projects"')).toBeLessThan(html.indexOf('id="web"'))
  expect(workProjects.slice(0, 2).map((p) => p.id)).toEqual(['works', 'beacon'])
  expect(workProjects.at(-1)?.id).toBe('agents')
  expect(skills.slice(0, 2).map(([group]) => group)).toEqual(['모바일', '네이티브'])
  expect(skills.at(-1)?.[0]).toBe('웹')
  expect(html).toContain('download="오성준_모바일_웹_프론트엔드_이력서.pdf"')
})

it('links to GitHub and Velog in both the hero and contact section', () => {
  const html = renderToString(<App />)
  const hero = html.split('<section id="intro"')[1].split('</section>')[0]
  const contact = html.split('<footer id="contact"')[1].split('</footer>')[0]
  expect(hero).toContain('href="#project-works"')
  expect(hero).toContain('20ms')
  expect(hero).toContain('8ms')
  for (const section of [hero, contact]) {
    expect(section).toContain('href="https://github.com/sunujun"')
    expect(section).toContain('href="https://velog.io/@sunujun/posts"')
    expect(section).toContain('Velog')
  }
})
it('links every career entry to an existing project and covers every project', () => {
  expect(companies).toHaveLength(4)
  expect(workProjects).toHaveLength(7)
  expect(projects).toHaveLength(10)
  const ids = projects.map((p) => p.id)
  expect(new Set(ids).size).toBe(projects.length)
  expect(new Set(companies.flatMap((c) => c.projects))).toEqual(new Set(workProjects.map((p) => p.id)))
  for (const company of companies) expect(company.projects.length).toBeGreaterThan(0)
  expect(profile.total).toBe('4년 2개월')
})
it('resolves project deep links and ignores arbitrary fragments', () => {
  for (const item of projects) expect(projectFromHash('#project-' + item.id)).toBe(item)
  for (const hash of ['#experience', '#project-unknown', '#works', '#project-works-x', '#project-', '#%'])
    expect(projectFromHash(hash)).toBeUndefined()
})
it('exports unique anchors, every project title and a download link', () => {
  const html = renderToString(<App />)
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])
  expect(new Set(ids).size).toBe(ids.length)
  for (const id of ['intro', 'experience', 'projects', 'web', 'skills', 'contact']) expect(ids).toContain(id)
  for (const item of projects) {
    expect(ids).toContain('project-' + item.id)
    expect(html).toContain(item.title)
  }
  expect(html).toContain('download=')
  expect(html).toContain('https://github.com/sunujun')
})

it('shows Fold alongside the 3D portfolio and the interactive session planner', () => {
  const html = renderToString(<App />)
  expect(webProjects.map((p) => p.id)).toEqual(['fold', 'portfolio-3d', 'conference'])
  expect(html).toContain('href="#web"')
  expect(html).toContain('웹 프로젝트')
  expect(html).toContain('컨퍼런스 세션 플래너')
  expect(html).not.toMatch(/영화 검색|search-movie|교과 프로젝트/)
  expect(projectFromHash('#project-movie')).toBeUndefined()
  expect(html).toContain('캘린더 저장')
  expect(html).not.toMatch(/모바일 앱 개발자|MOBILE APP DEVELOPER|오성준_모바일_앱_개발자/)
})

function webEntry(id: string) {
  const html = renderToString(<App />)
  const web = html.split('<section id="web"')[1].split('</section>')[0]
  const anchor = '<details id="project-' + id + '">'
  expect(web).toContain(anchor)
  const [content, visible] = web.split(anchor)[1].split('<details ')[0].split('</details>')
  return { content, visible }
}

it('links the Fold report and source without implying a live demo, even before hydration', () => {
  const { content, visible } = webEntry('fold')
  expect(content).toContain('Fold')
  expect(content).toContain('Yjs')
  expect(content).toContain('1,000')
  expect(content).toContain('35개')
  expect(content).toContain('src="/fold-board.jpg"')
  expect(content).toContain('loading="lazy"')
  expect(visible).toContain('성능 개선 기록')
  expect(visible).toContain('href="https://github.com/sunujun/fold-workspace/blob/main/docs/debugging.md"')
  expect(visible).toContain('href="https://github.com/sunujun/fold-workspace"')
  expect(visible).not.toMatch(/데모|localhost|127\.0\.0\.1/)
  expect(visible.match(/target="_blank" rel="noopener noreferrer"/g)).toHaveLength(2)
})

it('links the 3D demo and source directly from the collapsed web project list', () => {
  const { content, visible } = webEntry('portfolio-3d')
  expect(content).toContain('3D 스크롤 포트폴리오')
  expect(content).toContain('Three.js')
  expect(visible).toContain('href="https://sunujun-portfolio-3d.vercel.app/"')
  expect(visible).toContain('href="https://github.com/sunujun/sunujun-portfolio-3d"')
  expect(visible).toContain('3D 데모 열기')
  expect(visible).toContain('GitHub 소스')
  expect(visible.match(/target="_blank" rel="noopener noreferrer"/g)).toHaveLength(2)
})

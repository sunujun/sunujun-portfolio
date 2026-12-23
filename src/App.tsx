import { Fragment, useCallback, useEffect, useRef, useState } from 'react'
import {
  ArrowDown,
  ArrowDownRight,
  ArrowUp,
  ArrowUpRight,
  Check,
  ChevronDown,
  Copy,
  Download,
  Github,
  Mail,
  Menu,
  RotateCcw,
  X,
} from 'lucide-react'
import { Opening } from './Opening'
import { Planner } from './PlannerDemo'
import {
  profile,
  projects,
  companies,
  skills,
  projectFromHash,
  chatRender,
  webProjects,
  appProjects,
  aiProject,
  type Project,
} from './profile'
import { FramepickDemo, FramepickHistory } from './FramepickDemo'
import { ProofrunComparison, ProofrunDemo } from './ProofrunDemo'
import { FoldResults } from './FoldResults'
import { ProjectIcon } from './ProjectIcon'

const navigation = [
  ['experience', '경력'],
  ['projects', '앱 개발 실무'],
  ['project-agents', 'AI 활용'],
  ['web', '웹 프로젝트'],
  ['skills', '기술과 학력'],
  ['contact', '연락하기'],
]

function Brand() {
  return (
    <a className="brand" href="#intro" aria-label="오성준 홈">
      <img src="/mark.svg" width="32" height="32" alt="" />
      Seongjun Oh
    </a>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  const [current, setCurrent] = useState('')
  const menuToggle = useRef<HTMLButtonElement>(null)
  const header = useRef<HTMLElement>(null)
  useEffect(() => {
    const sections = navigation.map(([id]) => document.getElementById(id)!)
    function update() {
      const nearEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 8
      const active = sections.findLast(
        (el) => el.getBoundingClientRect().top < Math.min(260, innerHeight * 0.35),
      )
      setCurrent(nearEnd ? 'contact' : (active?.id ?? ''))
    }
    function dismiss(event: PointerEvent) {
      if (!header.current?.contains(event.target as Node)) setOpen(false)
    }
    function resize() {
      if (window.innerWidth > 730) setOpen(false)
      update()
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', resize)
    document.addEventListener('pointerdown', dismiss)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', resize)
      document.removeEventListener('pointerdown', dismiss)
    }
  }, [])
  return (
    <header
      className="top"
      ref={header}
      onKeyDown={(event) => {
        if (open && event.key === 'Escape') {
          setOpen(false)
          menuToggle.current?.focus()
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
      }}
    >
      <div
        className="wrap bar"
        onClick={(event) => {
          if ((event.target as Element).closest('a')) setOpen(false)
        }}
      >
        <Brand />
        <button
          className="menu-button"
          aria-expanded={open}
          ref={menuToggle}
          aria-label={open ? '메뉴 닫기' : '메뉴 열기'}
          aria-controls="navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="navigation" aria-label="포트폴리오" data-open={open}>
          {navigation.map(([id, label]) => (
            <a key={id} href={'#' + id} aria-current={current === id ? 'location' : undefined}>
              {label}
              {id === 'contact' && <ArrowUpRight size={16} />}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}

function ResumeLink() {
  return (
    <a className="action download" href={profile.resume} download="오성준_모바일_웹_프론트엔드_이력서.pdf">
      이력서 다운로드 <Download size={18} strokeWidth={2.2} />
    </a>
  )
}
function ProfileLinks() {
  return (
    <>
      <a className="action profile-link" href={profile.github} target="_blank" rel="noopener noreferrer">
        <Github size={19} aria-hidden="true" />
        GitHub
        <ArrowUpRight size={16} aria-hidden="true" />
      </a>
      <a className="action profile-link" href={profile.velog} target="_blank" rel="noopener noreferrer">
        <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path
            fillRule="evenodd"
            d="M5 1h14a4 4 0 0 1 4 4v14a4 4 0 0 1-4 4H5a4 4 0 0 1-4-4V5a4 4 0 0 1 4-4Zm.8 6.8 3.7-1.1c.9-.2 1.5.1 1.7 1l1.1 8.1c1.7-2.4 3-4.8 3-6.4 0-.8-.4-1.2-1.2-1.3l.1-.8c.8-.5 1.6-.7 2.5-.7 1.2 0 1.8.7 1.8 1.8 0 2.4-3.3 7-6 10.1H9.9L8.5 9.7c-.1-.8-.4-1.1-1.1-1.1H5.8Z"
          />
        </svg>
        Velog
        <ArrowUpRight size={16} aria-hidden="true" />
      </a>
    </>
  )
}

function Hero({ replay }: { replay: () => void }) {
  return (
    <section id="intro" className="hero" aria-labelledby="title">
      <div className="hero-grid" aria-hidden="true"></div>
      <div className="wrap hero-inner">
        <div className="intro-copy">
          <p className="eyebrow">
            <span className="signal" />
            FRONTEND DEVELOPER
          </p>
          <h1 id="title">
            {profile.role}
            <br />
            <em>{profile.name}</em>입니다.
          </h1>
          <p className="intro-text">
            React Native로 앱을, React로 웹을 만듭니다.
            <br />
            <strong>{profile.total}</strong>간 앱 설계부터 운영까지 맡았습니다.
          </p>
          <div className="highlights" role="group" aria-label="대표 실무 성과">
            <a href="#project-haimdall">
              <strong>15개 언어</strong>
              <span>
                다국어 번역 <ArrowDownRight size={15} aria-hidden="true" />
              </span>
            </a>
            <a href="#project-works">
              <strong>약 {chatRender.reduction}% 단축</strong>
              <span>
                채팅 렌더링 <ArrowDownRight size={15} aria-hidden="true" />
              </span>
            </a>
            <a href="#project-agents">
              <strong>팀원 8명</strong>
              <span>
                AI 코드 검증 <ArrowDownRight size={15} aria-hidden="true" />
              </span>
            </a>
          </div>
          <div className="actions">
            <ResumeLink />
            <ProfileLinks />
          </div>
        </div>
        <div className="device" aria-hidden="true">
          <div className="glow"></div>
          <span className="plus tl" />
          <span className="plus tr" />
          <span className="plus bl" />
          <span className="plus br" />
          <img src="/web-mobile.webp" alt="" width={1312} height={1199} fetchPriority="high" />
        </div>
        <a className="scroll-link" href="#experience" aria-label="경력으로 이동">
          <ArrowDown size={16} /> SCROLL
        </a>
        <button type="button" className="opening-replay" onClick={replay}>
          <RotateCcw size={14} aria-hidden="true" /> 인트로 다시 보기
        </button>
      </div>
    </section>
  )
}

function SectionTitle({ korean, english }: { korean: string; english: string }) {
  return (
    <div className="section-title">
      <span className="overline" aria-hidden="true">
        {english}
      </span>
      <h2>{korean}</h2>
    </div>
  )
}

function Experience() {
  return (
    <section id="experience" className="band" aria-label="경력">
      <div className="wrap columns">
        <div className="section-side">
          <SectionTitle korean="경력" english="Experience" />
          <p className="duration">총 {profile.total}</p>
        </div>
        <ol className="career">
          {companies.map((company) => (
            <li key={company.name}>
              <div className="company-heading">
                <h3>{company.name}</h3>
                <span className="career-dates">
                  {company.dates} <span>{company.duration}</span>
                </span>
              </div>
              <p className="role">{company.position}</p>
              <p className="summary">{company.description}</p>
              <div className="related">
                {company.projects.map((id) => (
                  <a key={id} href={'#project-' + id}>
                    {projects.find((p) => p.id === id)!.title} <ArrowDownRight size={13} />
                  </a>
                ))}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function ProjectList() {
  useEffect(() => {
    function follow(event?: HashChangeEvent) {
      const item = projectFromHash(location.hash)
      if (!item) return
      const target = document.getElementById('project-' + item.id)
      if (!target) return
      if (target instanceof HTMLDetailsElement) {
        target.open = true
        if (event) target.querySelector('summary')?.focus({ preventScroll: true })
      }
      target.scrollIntoView({ block: 'start', behavior: 'instant' })
    }
    follow()
    window.addEventListener('hashchange', follow)
    return () => window.removeEventListener('hashchange', follow)
  }, [])
  return (
    <>
      <ProjectGroup id="projects" title="앱 개발 실무" subtitle="Mobile development" items={appProjects} />
      <AiWorkflow />
      <ProjectGroup id="web" title="웹 프로젝트" subtitle="Web projects" items={webProjects} />
    </>
  )
}

function AiWorkflow() {
  return (
    <section id="project-agents" className="band workflow" aria-label={aiProject.title}>
      <div className="wrap columns">
        <div className="section-side">
          <SectionTitle korean="AI 활용" english="AI workflow" />
        </div>
        <div>
          <p className="case-period">더블티 &nbsp; / &nbsp; {aiProject.period}</p>
          <h3>{aiProject.headline}</h3>
          <p className="summary">{aiProject.summary}</p>
          <ol className="workflow-steps">
            {aiProject.steps.map(({ title, text }, i) => (
              <li key={title}>
                <span aria-hidden="true">0{i + 1}</span>
                <div>
                  <h4>{title}</h4>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="workflow-result">
            <Check size={19} strokeWidth={2.5} aria-hidden="true" />
            {aiProject.result}
          </p>
          <a className="proofrun-jump" href="#project-framepick">
            <span>개인 프로젝트</span>
            <strong>
              Framepick에서 Qwen 모델 교체로 최대 메모리 39.6% 절감{' '}
              <ArrowDownRight aria-hidden="true" size={18} />
            </strong>
          </a>
          <a className="proofrun-jump" href="#project-proofrun">
            <span>개인 프로젝트</span>
            <strong>
              Proofrun에서 Fold 검사 결과와 Qwen3 추천 비교하기{' '}
              <ArrowDownRight aria-hidden="true" size={18} />
            </strong>
          </a>
          <a className="proofrun-jump" href="#project-fold">
            <span>개인 프로젝트</span>
            <strong>
              Fold에서 Orca로 두 Codex 에이전트에 작업을 나눈 과정{' '}
              <ArrowDownRight aria-hidden="true" size={18} />
            </strong>
          </a>
        </div>
      </div>
    </section>
  )
}

function ProjectGroup({
  id,
  title,
  subtitle,
  items,
}: {
  id: string
  title: string
  subtitle: string
  items: Project[]
}) {
  return (
    <section id={id} className="band" aria-label={title}>
      <div className="wrap columns">
        <div className="section-side">
          <SectionTitle korean={title} english={subtitle} />
        </div>
        <div className="cases">
          {items.map((item) => (
            <Fragment key={item.id}>
              <details id={'project-' + item.id}>
                <summary
                  onClick={(event) => {
                    // The native toggle event can arrive after navigation to a new fragment.
                    if (
                      event.currentTarget.closest('details')?.open &&
                      location.hash === '#project-' + item.id
                    )
                      history.replaceState(history.state, '', '#' + id)
                  }}
                >
                  <ProjectIcon id={item.id} />
                  <span className="case-body">
                    <span className="case-name">
                      {item.title} <span>{item.label}</span>
                    </span>
                    <span className="headline">{item.headline}</span>
                  </span>
                  <ChevronDown className="expander" aria-hidden size={21} />
                </summary>
                <div className="case-detail">
                  {item.id !== 'conference' && (
                    <p className="case-period">
                      {item.id === 'framepick'
                        ? '개인 프로젝트 · 로컬 실험'
                        : (item.period ?? '개인 프로젝트')}
                    </p>
                  )}
                  <p>{item.summary}</p>
                  {item.preview && (
                    <a
                      className="case-preview"
                      href={item.preview.src}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.title + ' 화면 크게 보기 (새 탭)'}
                    >
                      <img {...item.preview} loading="lazy" decoding="async" />
                      <ArrowUpRight size={18} aria-hidden="true" />
                    </a>
                  )}
                  {item.id === 'conference' && <Planner />}
                  <h3>{item.workLabel ?? '맡은 일'}</h3>
                  <p>{item.work}</p>
                  {item.id === 'framepick' && <FramepickDemo />}
                  {item.id === 'proofrun' && <ProofrunDemo />}
                  {item.readCounts && (
                    <div className="read-check">
                      <figure className="render-times">
                        <figcaption>
                          메시지 1건당 평균 렌더링 시간 <strong>약 {chatRender.reduction}% 단축</strong>
                        </figcaption>
                        <div>
                          <span>개선 전</span>
                          <i aria-hidden="true" />
                          <b>{chatRender.before}</b>
                        </div>
                        <div>
                          <span>개선 후</span>
                          <i aria-hidden="true" style={{ width: 100 - chatRender.reduction + '%' }} />
                          <b>{chatRender.after}</b>
                        </div>
                      </figure>
                      <p className="check-note">
                        Android 14 에뮬레이터에서 각 버전의 채팅 목록을 따로 실행했습니다. 가상 메시지 100개에
                        텍스트 1개를 추가하는 과정을 버전별로 60회씩 반복했습니다. 입력 한 건마다 React
                        Profiler의 actualDuration을 합산해 평균을 냈습니다. 통신과 네이티브 화면 표시 시간은
                        제외했습니다.
                      </p>
                      <h3>여러 메시지의 읽음 상태를 한 번에 갱신</h3>
                      <p>
                        읽음 정보가 한꺼번에 도착해도 메시지마다 상태를 갱신하고 있었습니다. 한 이벤트에 담긴
                        변경을 모아 Zustand 스토어에 한 번만 반영하도록 바꿨습니다.
                      </p>
                      <table>
                        <caption>읽음 이벤트 1건당 Zustand 구독 콜백 호출 횟수</caption>
                        <thead>
                          <tr>
                            <th scope="col">변경 메시지</th>
                            <th scope="col">개선 전</th>
                            <th scope="col">개선 후</th>
                          </tr>
                        </thead>
                        <tbody>
                          {item.readCounts.map(({ messages, before, after }) => (
                            <tr key={messages}>
                              <th scope="row">{messages}건</th>
                              <td>{before}회</td>
                              <td>{after}회</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                      <p className="check-note">
                        변경 전후 코드를 로컬에서 재검증했습니다. 대화방에 가상 메시지 100개를 넣고 각 조건을
                        전후 30회씩 반복했습니다. 매번 최종 읽음 값이 일치했고 다른 대화방의 값은
                        유지됐습니다. 측정 대상은 스토어 구독 콜백입니다.
                      </p>
                    </div>
                  )}
                  {item.operation && (
                    <>
                      <h3>{item.operation.title}</h3>
                      <p>{item.operation.text}</p>
                    </>
                  )}
                  {item.id === 'fold' && <FoldResults />}
                  <h3>{item.resultLabel ?? '결과'}</h3>
                  <p>{item.result}</p>
                  {item.id === 'framepick' && <FramepickHistory />}
                  {item.id === 'proofrun' && <ProofrunComparison />}
                  <ul className="tags">
                    {item.tags.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                  {item.service && (
                    <a className="service-link" href={item.service} target="_blank" rel="noopener noreferrer">
                      {item.title} 서비스 소개 <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </details>
              {item.links && (
                <div className="case-links">
                  <a href={item.links.primary.href} target="_blank" rel="noopener noreferrer">
                    {item.links.primary.label} <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                  <a
                    href={item.links.source}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={
                      item.title + (item.id === 'framepick' ? ' 공개 버전 GitHub 소스' : ' GitHub 소스')
                    }
                  >
                    <Github size={16} aria-hidden="true" />{' '}
                    {item.id === 'framepick' ? '공개 버전 GitHub 소스' : 'GitHub 소스'}
                  </a>
                </div>
              )}
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section className="band" id="skills" aria-label="기술과 학력">
      <div className="wrap columns">
        <div className="section-side">
          <SectionTitle korean="기술과 학력" english="Background" />
        </div>
        <div className="skills-info">
          <dl>
            {skills.map(([group, ...items]) => (
              <div key={group}>
                <dt>{group}</dt>
                <dd>
                  {items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
          <div className="school">
            <div>
              <h3>건국대학교</h3>
              <p>컴퓨터공학부 학사</p>
            </div>
            <span className="career-dates">2017.03 — 2024.08</span>
          </div>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  const [copied, change] = useState<'yes' | 'manual' | null>(null)
  useEffect(() => {
    if (copied !== 'yes') return
    const timeout = window.setTimeout(() => change(null), 2300)
    return () => window.clearTimeout(timeout)
  }, [copied])
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email)
      change('yes')
    } catch {
      change('manual')
    }
  }
  return (
    <footer id="contact">
      <div className="wrap">
        <div className="contact-head">
          <div>
            <h2 className="overline">Contact</h2>
            <div className="email-line">
              <a href={'mailto:' + profile.email}>
                {profile.email}
                <ArrowUpRight aria-hidden="true" />
              </a>
              <button className="copy" onClick={copy} aria-label="이메일 주소 복사" title="이메일 주소 복사">
                {copied === 'yes' ? <Check size={19} /> : <Copy size={19} />}
              </button>
            </div>
            <div className="copy-state" role="status">
              {copied === 'yes'
                ? '이메일 주소를 복사했습니다.'
                : copied === 'manual'
                  ? '위 주소를 선택해 복사해 주세요.'
                  : ''}
            </div>
          </div>
          <div className="actions">
            <a href={'mailto:' + profile.email} className="action download">
              <Mail size={18} />
              메일 보내기
            </a>
            <ProfileLinks />
          </div>
        </div>
        <div className="bottom">
          <span>© 2026 Seongjun Oh</span>
          <a href="#intro">
            맨 위로 <ArrowUp size={15} />
          </a>
        </div>
      </div>
    </footer>
  )
}
export function App() {
  const [opening, setOpening] = useState(true)
  const finish = useCallback(() => {
    delete document.documentElement.dataset.opening
    setOpening(false)
  }, [])
  function replay() {
    window.scrollTo({ top: 0, behavior: 'instant' })
    document.documentElement.dataset.opening = 'pending'
    setOpening(true)
  }
  return (
    <>
      <a href="#main" className="skip">
        본문으로 건너뛰기
      </a>
      <Header />
      {opening && <Opening finish={finish} />}
      <main id="main" tabIndex={-1}>
        <Hero replay={replay} />
        <Experience />
        <ProjectList />
        <Skills />
      </main>
      <Contact />
    </>
  )
}

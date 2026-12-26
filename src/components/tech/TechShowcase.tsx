import {
  Component,
  Suspense,
  lazy,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from 'react'
import type { TechScrollState } from '../../data/tech'
import type { TechId } from '../../types'
import { StaticTechGrid } from './StaticTechGrid'

const LazyTechScene = lazy(() => import('./TechScene'))

function supportsWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas')
    const context: WebGL2RenderingContext | WebGLRenderingContext | null =
      canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: true }) ??
      canvas.getContext('webgl', { failIfMajorPerformanceCaveat: true })
    if (!context) return false

    const debugInfo = context.getExtension('WEBGL_debug_renderer_info')
    const renderer = debugInfo
      ? String(context.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) ?? '')
      : ''
    context.getExtension('WEBGL_lose_context')?.loseContext()
    return !/swiftshader|llvmpipe|softpipe|software|basic render/i.test(renderer)
  } catch {
    return false
  }
}

function useSceneEligibility(): boolean {
  const [eligible, setEligible] = useState(false)

  useEffect(() => {
    const queries = [
      window.matchMedia('(min-width: 900px)'),
      window.matchMedia('(hover: hover) and (pointer: fine)'),
      window.matchMedia('(prefers-reduced-motion: no-preference)'),
    ]

    const evaluate = () => {
      setEligible(queries.every((query) => query.matches) && supportsWebGL())
    }

    evaluate()
    queries.forEach((query) => query.addEventListener('change', evaluate))
    return () => queries.forEach((query) => query.removeEventListener('change', evaluate))
  }, [])

  return eligible
}

interface BoundaryProps {
  children: ReactNode
  onError: () => void
}

class TechErrorBoundary extends Component<BoundaryProps, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch() {
    this.props.onError()
  }

  render() {
    return this.state.failed ? null : this.props.children
  }
}

interface TechShowcaseProps {
  scrollRef: RefObject<TechScrollState>
  onHoverChange?: (id: TechId | null) => void
}

function StaticStage() {
  return (
    <div className="tech-stage" data-tech-mode="static">
      <StaticTechGrid />
    </div>
  )
}

function LiveTechShowcase({ scrollRef, onHoverChange }: TechShowcaseProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const [near, setNear] = useState(false)
  const [inView, setInView] = useState(false)
  const [tabVisible, setTabVisible] = useState(!document.hidden)
  const [failed, setFailed] = useState(false)
  const [ready, setReady] = useState(false)

  const showScene = near && !failed
  const sceneActive = showScene && inView && tabVisible

  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    const nearObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) setNear(true)
      },
      { rootMargin: '500px 0px' },
    )

    const viewObserver = new IntersectionObserver(
      (entries) => {
        setInView(entries.some((entry) => entry.isIntersecting))
      },
      { threshold: 0.01 },
    )

    nearObserver.observe(root)
    viewObserver.observe(root)

    return () => {
      nearObserver.disconnect()
      viewObserver.disconnect()
    }
  }, [])

  useEffect(() => {
    const handleVisibility = () => setTabVisible(!document.hidden)
    document.addEventListener('visibilitychange', handleVisibility)
    return () => document.removeEventListener('visibilitychange', handleVisibility)
  }, [])

  useEffect(() => {
    if (!sceneActive) onHoverChange?.(null)
  }, [sceneActive, onHoverChange])

  const handleFail = useMemo(
    () => () => {
      setFailed(true)
      setReady(false)
      onHoverChange?.(null)
    },
    [onHoverChange],
  )

  return (
    <div ref={rootRef} className="tech-stage" data-tech-mode={ready ? 'webgl' : 'static'}>
      <StaticTechGrid hidden={ready} className={ready ? 'is-hidden' : undefined} />

      {showScene ? (
        <TechErrorBoundary onError={handleFail}>
          <Suspense fallback={null}>
            <div
              className="tech-canvas"
              data-ready={ready ? 'true' : 'false'}
              role="img"
              aria-label="3D showcase of technology logos"
            >
              <LazyTechScene
                active={sceneActive}
                scrollRef={scrollRef}
                onHoverChange={onHoverChange}
                onReady={() => setReady(true)}
                onFail={handleFail}
              />
            </div>
          </Suspense>
        </TechErrorBoundary>
      ) : null}
    </div>
  )
}

export function TechShowcase({ scrollRef, onHoverChange }: TechShowcaseProps) {
  const eligible = useSceneEligibility()
  if (!eligible) return <StaticStage />
  return <LiveTechShowcase scrollRef={scrollRef} onHoverChange={onHoverChange} />
}

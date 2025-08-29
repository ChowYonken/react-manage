import { useCallback, useEffect, useRef, useState } from 'react'

interface UseTableScrollOptions {
  minY?: number
  extraBottom?: number
}

export const useTableScroll = (options: UseTableScrollOptions = {}) => {
  const { minY = 120, extraBottom = 16 } = options
  const containerRef = useRef<HTMLDivElement | null>(null)
  const [scrollY, setScrollY] = useState<number>(minY)

  const calc = useCallback(() => {
    const el = containerRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const pagination = el.querySelector('.ant-table-pagination') as HTMLElement | null
    const paginationH = pagination ? pagination.offsetHeight + 16 : 0
    const available = window.innerHeight - rect.top - extraBottom - paginationH
    setScrollY(available > minY ? available : minY)
  }, [extraBottom, minY])

  useEffect(() => {
    calc()
    const onResize = () => calc()
    window.addEventListener('resize', onResize)
    window.addEventListener('orientationchange', onResize)

    let ro: ResizeObserver | null = null
    if ('ResizeObserver' in window) {
      ro = new ResizeObserver(() => calc())
      if (containerRef.current) ro.observe(containerRef.current)
    }

    return () => {
      window.removeEventListener('resize', onResize)
      window.removeEventListener('orientationchange', onResize)
      if (ro && containerRef.current) ro.unobserve(containerRef.current)
    }
  }, [calc])

  return { containerRef, scrollY, recalc: calc }
}

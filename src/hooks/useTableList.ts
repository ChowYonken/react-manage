import { useState, useCallback } from 'react'

export const useHandleSearch = <P extends Record<string, any>>(
  initQueryParams: P,
  run: (params: P) => void
) => {
  const [queryParams, setQueryParams] = useState<P>(initQueryParams)
  const handleSearch = useCallback(() => {
    const params = { ...queryParams, pageNum: 1, pageSize: 10 }
    run(params)
    setQueryParams(params)
  }, [run, queryParams])
  const handleReset = useCallback(() => {
    setQueryParams(initQueryParams)
    run(initQueryParams)
  }, [initQueryParams, run])
  const handlePageChange = useCallback(
    (pageNum: number, pageSize: number) => {
      const params = {
        ...queryParams,
        pageNum,
        pageSize,
      }
      run(params)
      setQueryParams(params)
    },
    [run, queryParams]
  )
  return { queryParams, setQueryParams, handleSearch, handleReset, handlePageChange }
}

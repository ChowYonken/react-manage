import request from '@/utils/request'
import { useRequest } from 'ahooks'
import type { ResponseType } from '@/interfaces/base'
import { TableResult, SearchParams } from './types'

export const useGetTableData = () => {
  const { data, error, loading, run } = useRequest(
    (params: SearchParams) =>
      request.post<ResponseType<TableResult>>('/adm-log/optLog/page', params),
    {
      manual: true,
      debounceWait: 300,
    }
  )
  return { data, error, loading, run }
}

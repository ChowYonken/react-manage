import { BaseParams } from '@/interfaces/base'

export interface TableResult {
  items: any[]
  total: number
}

export type SearchParams = {
  bizName: string
  orgFid: string
  userName: string
  reqTimeList: string
  apiName: string
  accessType: string
} & BaseParams

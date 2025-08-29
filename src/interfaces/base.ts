export interface ResponseType<T = any> {
  code: number
  data: T
  msg: string
}

export interface BaseParams {
  pageNum: number
  pageSize: number
}

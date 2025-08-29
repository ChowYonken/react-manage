// 主组件Props
interface TableContainerProps {
  // 搜索表单配置
  searchForm: ISearchFormItem[]
  // 搜索回调
  onSearch?: () => void
  // 重置回调
  onReset?: () => void
  // 是否展示筛选器
  showFilter?: boolean
  // 表格数据总数
  total: number
  operatorBtnItem?: OperatorBtnItem[]
  children: React.ReactNode
}

// 搜索表单配置
interface ISearchFormItem {
  label: string
  value: React.ReactNode
}

// 搜索表单Props
type SearchFormProps = Pick<
  TableContainerProps,
  'searchForm' | 'onSearch' | 'onReset' | 'showFilter'
>

// 操作栏按钮配置
interface OperatorBtnItem {
  value: React.ReactNode
}

// 操作栏Props
type OperatorProps = Pick<TableContainerProps, 'total' | 'operatorBtnItem'>

export type { TableContainerProps, ISearchFormItem, SearchFormProps, OperatorProps }

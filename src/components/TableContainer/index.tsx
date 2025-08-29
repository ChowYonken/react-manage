import SearchForm from '@/components/TableContainer/components/SearchForm'
import Operator from '@/components/TableContainer/components/Operator'
import { Card, Space } from 'antd'
import { TableContainerProps } from './type'
import { memo } from 'react'

const cardStyle = {
  height: '100%',
  overflow: 'auto',
}
/**
 * 待优化：
 * 1.搜索表单在屏幕缩小时，应该自适应
 * 2.表格的高度应该自适应
 */
const TableContainer = memo(
  ({
    searchForm,
    onSearch = () => {},
    onReset = () => {},
    showFilter = true,
    total,
    operatorBtnItem = [],
    children,
  }: TableContainerProps) => {
    return (
      <Card style={cardStyle}>
        {/* 搜索筛选 */}
        <SearchForm
          searchForm={searchForm}
          showFilter={showFilter}
          onSearch={onSearch}
          onReset={onReset}
        />
        <Space direction='vertical' size={16} style={{ width: '100%' }}>
          {/* 操作栏 */}
          <Operator total={total} operatorBtnItem={operatorBtnItem} />
          {/* 表格 */}
          {children}
        </Space>
      </Card>
    )
  }
)

export default TableContainer

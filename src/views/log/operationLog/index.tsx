import TableContainer from '@/components/TableContainer'
import { Button, Input, Table } from 'antd'
import type { TableProps } from 'antd'
import { PlusOutlined } from '@ant-design/icons'
import { ISearchFormItem } from '@/components/TableContainer/type'
import { useHandleSearch } from '@/hooks/useTableList'
import { useTableScroll } from '@/hooks/useTableScroll'
import { SearchParams } from '@/api/log/operation/types'
import { useGetTableData } from '@/api/log/operation'
import { useEffect } from 'react'

interface DataType {
  key: string
  name: string
  age: number
  address: string
  tags: string[]
}
const initQueryParams: SearchParams = {
  pageNum: 1,
  pageSize: 10,
  bizName: '',
  orgFid: '',
  userName: '',
  reqTimeList: '',
  apiName: '',
  accessType: '',
}
const OperationLog: React.FC = () => {
  const { data, loading, run } = useGetTableData()
  const { queryParams, setQueryParams, handleSearch, handleReset, handlePageChange } =
    useHandleSearch<SearchParams>(initQueryParams, run)
  // const { containerRef, scrollY } = useTableScroll()
  const handleAdd = () => {
    console.log('handleAdd')
  }
  const handleEdit = () => {
    console.log('handleEdit')
  }
  const searchForm: ISearchFormItem[] = [
    {
      label: '模块名称',
      value: (
        <Input
          value={queryParams.bizName}
          onChange={e => setQueryParams({ ...queryParams, bizName: e.target.value })}
          placeholder='请输入'
        />
      ),
    },
    {
      label: '所属组织',
      value: (
        <Input
          value={queryParams.orgFid}
          placeholder='请输入'
          onChange={e => setQueryParams({ ...queryParams, orgFid: e.target.value })}
        />
      ),
    },
    {
      label: '用户信息',
      value: (
        <Input
          value={queryParams.userName}
          placeholder='请输入'
          onChange={e => setQueryParams({ ...queryParams, userName: e.target.value })}
        />
      ),
    },
    {
      label: '操作时间',
      value: (
        <Input
          value={queryParams.reqTimeList}
          onChange={e => setQueryParams({ ...queryParams, reqTimeList: e.target.value })}
          placeholder='请输入'
        />
      ),
    },
    {
      label: '操作类型',
      value: (
        <Input
          value={queryParams.apiName}
          onChange={e => setQueryParams({ ...queryParams, apiName: e.target.value })}
          placeholder='请输入'
        />
      ),
    },
    {
      label: '终端类型',
      value: (
        <Input
          value={queryParams.accessType}
          onChange={e => setQueryParams({ ...queryParams, accessType: e.target.value })}
          placeholder='请输入'
        />
      ),
    },
  ]
  const operatorBtnItem = [
    {
      value: (
        <Button type='primary' icon={<PlusOutlined />} onClick={handleAdd}>
          新增
        </Button>
      ),
    },
    {
      value: (
        <Button type='primary' icon={<PlusOutlined />} onClick={handleEdit}>
          编辑
        </Button>
      ),
    },
  ]

  const columns: TableProps<DataType>['columns'] = [
    {
      title: '操作用户',
      dataIndex: 'realName',
    },
    {
      title: '登录账号',
      dataIndex: 'userName',
    },
    {
      title: '操作时间',
      dataIndex: 'reqTime',
      render: value => <span>{value}</span>,
    },
    {
      title: '模块名称',
      dataIndex: 'bizName',
    },
    {
      title: '操作类型',
      dataIndex: 'apiName',
    },
    {
      title: '终端类型',
      dataIndex: 'accessType',
    },
    {
      title: '来源IP',
      dataIndex: 'optIp',
    },
    {
      title: '操作',
    },
  ]

  const tableData = data?.data?.items?.map(item => {
    return {
      ...item,
    }
  })
  const total = data?.data?.total || 0
  useEffect(() => {
    run(initQueryParams)
  }, [run])
  return (
    <TableContainer
      searchForm={searchForm}
      onSearch={handleSearch}
      onReset={handleReset}
      total={total}
      operatorBtnItem={operatorBtnItem}
    >
      {/* <div ref={containerRef}> */}
      <Table<DataType>
        loading={loading}
        columns={columns}
        dataSource={tableData}
        pagination={{
          current: queryParams.pageNum,
          pageSize: queryParams.pageSize,
          total,
          showSizeChanger: true,
          showQuickJumper: true,
          showTotal: total => `共 ${total} 条`,
          onChange: handlePageChange,
        }}
      />
      {/* </div> */}
    </TableContainer>
  )
}

export default OperationLog

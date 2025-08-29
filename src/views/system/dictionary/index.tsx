import TableContainer from '@/components/TableContainer'
import { Input } from 'antd'
import { useState } from 'react'

const Dictionary: React.FC = () => {
  const [queryParams, setQeuryParams] = useState<any>({
    typeName: '',
    status: '',
    other1: '',
    other2: '',
  })
  const searchForm = [
    {
      label: '字典名称',
      value: (
        <Input
          value={queryParams.typeName}
          onChange={e => setQeuryParams({ ...queryParams, typeName: e.target.value })}
          placeholder='请输入字典名称'
        />
      ),
    },
    {
      label: '状态',
      value: <Input value={queryParams.status} placeholder='请输入状态' />,
    },
    {
      label: '字典名称',
      value: <Input value={queryParams.other1} placeholder='请输入字典名称' />,
    },
    {
      label: '状态',
      value: (
        <Input
          value={queryParams.other2}
          onChange={e => setQeuryParams({ ...queryParams, other2: e.target.value })}
          placeholder='请输入状态'
        />
      ),
    },
  ]
  return <TableContainer searchForm={searchForm}></TableContainer>
}

export default Dictionary

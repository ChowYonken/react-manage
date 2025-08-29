import { memo, Fragment } from 'react'
import { Flex, Space } from 'antd'
import { OperatorProps } from '@/components/TableContainer/type'

const Operator = memo(({ total, operatorBtnItem }: OperatorProps) => {
  return (
    <Flex align='center' justify='space-between'>
      <div className='text-base'>
        共 <span>{total}</span> 条
      </div>
      <Space size={16}>
        {operatorBtnItem?.map((item, index) => <Fragment key={index}>{item.value}</Fragment>)}
      </Space>
    </Flex>
  )
})

export default Operator

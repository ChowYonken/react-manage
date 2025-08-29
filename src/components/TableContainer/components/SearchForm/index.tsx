import { Button, Flex, Row, Col, Space, Divider } from 'antd'
import { SearchFormProps } from '../../type'
import Collapse from '@/assets/icon/svg/collapse.svg?react'
import { useState, memo } from 'react'

const SearchForm = memo(({ searchForm, onSearch, onReset, showFilter }: SearchFormProps) => {
  const [expanded, setExpanded] = useState(false)
  const visibleItems = expanded ? searchForm : searchForm.slice(0, 3)
  const btnText = expanded ? '收起' : '展开'
  return (
    <>
      {showFilter && (
        <>
          <Flex align='flex-start'>
            <Row gutter={[12, 16]} style={{ flex: searchForm.length > 2 ? 1 : '0 1 auto' }}>
              {visibleItems.map((item, index) => (
                <Col span={searchForm.length > 2 ? 8 : undefined} key={index}>
                  <Flex align='center' className='h-8 min-w-75' gap='8px'>
                    <div className='mb-4 whitespace-nowrap'>{item.label}</div>
                    {item.value}
                  </Flex>
                </Col>
              ))}
            </Row>
            <Space size={12} style={{ marginLeft: '12px' }}>
              {searchForm.length > 2 && (
                <Button
                  type='text'
                  icon={
                    <Collapse
                      className={`${expanded ? 'rotate-180' : 'rotate-0'} inline-block transition-transform duration-200`}
                    />
                  }
                  iconPosition='start'
                  onClick={() => setExpanded(!expanded)}
                >
                  {btnText}
                </Button>
              )}
              <Button type='primary' onClick={onSearch}>
                搜索
              </Button>
              <Button color='default' variant='filled' onClick={onReset}>
                重置
              </Button>
            </Space>
          </Flex>
          <Divider />
        </>
      )}
    </>
  )
})

export default SearchForm

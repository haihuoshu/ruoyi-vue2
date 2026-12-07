import request from '@/utils/request'

// 分页查询操作日志列表
export function pageOperlog(data) {
  return request({
    url: '/monitor/operlog/page',
    method: 'post',
    data,
  })
}

// 删除操作日志（operIds 支持数组或逗号分隔字符串）
export function deleteOperlog(operIds) {
  return request({
    url: '/monitor/operlog/delete/' + operIds,
    method: 'post'
  })
}

// 清空操作日志
export function cleanOperlog() {
  return request({
    url: '/monitor/operlog/clean',
    method: 'post'
  })
}

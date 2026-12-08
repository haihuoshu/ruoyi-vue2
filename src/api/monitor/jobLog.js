import request from '@/utils/request'

// 分页查询调度日志列表
export function pageJobLog(data) {
  return request({
    url: '/monitor/jobLog/page',
    method: 'post',
    data,
  })
}

// 查询调度日志详细
export function getJobLog(jobLogId) {
  return request({
    url: '/monitor/jobLog/get/' + jobLogId,
    method: 'post'
  })
}

// 删除调度日志（jobLogIds 支持数组或逗号分隔字符串）
export function deleteJobLog(jobLogIds) {
  return request({
    url: '/monitor/jobLog/delete/' + jobLogIds,
    method: 'post'
  })
}

// 清空调度日志
export function cleanJobLog() {
  return request({
    url: '/monitor/jobLog/clean',
    method: 'post'
  })
}

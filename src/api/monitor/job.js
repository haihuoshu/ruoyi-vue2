import request from '@/utils/request'

// 分页查询定时任务调度列表
export function pageJob(data) {
  return request({
    url: '/monitor/job/page',
    method: 'post',
    data,
  })
}

// 查询定时任务调度详细
export function getJob(jobId) {
  return request({
    url: '/monitor/job/get/' + jobId,
    method: 'post'
  })
}

// 新增定时任务调度
export function createJob(data) {
  return request({
    url: '/monitor/job/create',
    method: 'post',
    data,
  })
}

// 修改定时任务调度
export function updateJob(data) {
  return request({
    url: '/monitor/job/update',
    method: 'post',
    data,
  })
}

// 删除定时任务调度（jobIds 支持数组或逗号分隔字符串）
export function deleteJob(jobIds) {
  return request({
    url: '/monitor/job/delete/' + jobIds,
    method: 'post'
  })
}

// 任务状态修改
export function changeJobStatus(id, status) {
  const data = {
    id,
    status
  }
  return request({
    url: '/monitor/job/changeStatus',
    method: 'post',
    data
  })
}

// 定时任务立即执行一次
export function runJob(id, jobGroup) {
  const data = {
    id,
    jobGroup
  }
  return request({
    url: '/monitor/job/run',
    method: 'post',
    data
  })
}

import request from '@/utils/request'

// 分页查询登录日志列表
export function pageLogininfor(data) {
  return request({
    url: '/monitor/logininfor/page',
    method: 'post',
    data,
  })
}

// 删除登录日志（infoIds 支持数组或逗号分隔字符串）
export function deleteLogininfor(infoIds) {
  return request({
    url: '/monitor/logininfor/delete/' + infoIds,
    method: 'post'
  })
}

// 解锁用户登录状态
export function unlockLogininfor(userName) {
  return request({
    url: '/monitor/logininfor/unlock/' + userName,
    method: 'post'
  })
}

// 清空登录日志
export function cleanLogininfor() {
  return request({
    url: '/monitor/logininfor/clean',
    method: 'post'
  })
}

import request from '@/utils/request'

// 分页查询公告列表
export function pageNotice(data) {
  return request({
    url: '/system/notice/page',
    method: 'post',
    data,
  })
}

// 查询公告详细
export function getNotice(noticeId) {
  return request({
    url: '/system/notice/get/' + noticeId,
    method: 'post'
  })
}

// 新增公告
export function createNotice(data) {
  return request({
    url: '/system/notice/create',
    method: 'post',
    data,
  })
}

// 修改公告
export function updateNotice(data) {
  return request({
    url: '/system/notice/update',
    method: 'post',
    data,
  })
}

// 删除公告（noticeIds 支持数组或逗号分隔字符串）
export function deleteNotice(noticeIds) {
  return request({
    url: '/system/notice/delete/' + noticeIds,
    method: 'post'
  })
}

// 首页顶部公告列表（带已读状态），data = { list, unreadCount }
export function listNoticeTop() {
  return request({
    url: '/system/notice/listTop',
    method: 'post'
  })
}

// 标记公告已读
export function markNoticeRead(noticeId) {
  return request({
    url: '/system/notice/markRead',
    method: 'post',
    params: { noticeId }
  })
}

// 批量标记已读
export function markNoticeReadAll(ids) {
  return request({
    url: '/system/notice/markReadAll',
    method: 'post',
    params: { ids }
  })
}

// 分页查询公告已读用户列表
export function listNoticeReadUsers(data) {
  return request({
    url: '/system/notice/readUsers/list',
    method: 'post',
    data,
  })
}

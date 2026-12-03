import request from '@/utils/request'

// 分页查询岗位列表
export function pagePost(data) {
  return request({
    url: '/system/post/page',
    method: 'post',
    data,
  })
}

// 查询岗位详细
export function getPost(postId) {
  return request({
    url: '/system/post/get/' + postId,
    method: 'post'
  })
}

// 新增岗位
export function createPost(data) {
  return request({
    url: '/system/post/create',
    method: 'post',
    data,
  })
}

// 修改岗位
export function updatePost(data) {
  return request({
    url: '/system/post/update',
    method: 'post',
    data,
  })
}

// 删除岗位
export function deletePost(postIds) {
  return request({
    url: '/system/post/delete/' + postIds,
    method: 'post'
  })
}
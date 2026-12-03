import request from '@/utils/request'

// 分页查询角色列表
export function pageRole(data) {
  return request({
    url: '/system/role/page',
    method: 'post',
    data,
  })
}

// 查询角色详细
export function getRole(roleId) {
  return request({
    url: '/system/role/get/' + roleId,
    method: 'post'
  })
}

// 新增角色
export function createRole(data) {
  return request({
    url: '/system/role/create',
    method: 'post',
    data,
  })
}

// 修改角色
export function updateRole(data) {
  return request({
    url: '/system/role/update',
    method: 'post',
    data,
  })
}

// 角色数据权限
export function dataScope(data) {
  return request({
    url: '/system/role/dataScope',
    method: 'post',
    data,
  })
}

// 角色状态修改
export function changeRoleStatus(id, status) {
  const data = {
    id,
    status
  }
  return request({
    url: '/system/role/changeStatus',
    method: 'post',
    data,
  })
}

// 删除角色
export function deleteRole(roleIds) {
  return request({
    url: '/system/role/delete/' + roleIds,
    method: 'post'
  })
}

// 分页查询角色已授权用户列表
export function allocatedUserList(data) {
  return request({
    url: '/system/role/authUser/allocatedList',
    method: 'post',
    data,
  })
}

// 分页查询角色未授权用户列表
export function unallocatedUserList(data) {
  return request({
    url: '/system/role/authUser/unallocatedList',
    method: 'post',
    data,
  })
}

// 取消用户授权角色
export function authUserCancel(data) {
  return request({
    url: '/system/role/authUser/cancel',
    method: 'post',
    data,
  })
}

// 批量取消用户授权角色
export function authUserCancelAll(data) {
  return request({
    url: '/system/role/authUser/cancelAll',
    method: 'post',
    data,
  })
}

// 授权用户选择
export function authUserSelectAll(data) {
  return request({
    url: '/system/role/authUser/selectAll',
    method: 'post',
    data,
  })
}

// 根据角色ID查询部门树结构
export function deptTreeSelect(roleId) {
  return request({
    url: '/system/role/deptTree/' + roleId,
    method: 'post'
  })
}

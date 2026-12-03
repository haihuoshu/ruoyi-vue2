import request from '@/utils/request'

// 分页查询用户列表
export function pageUser(data) {
  return request({
    url: '/system/user/page',
    method: 'post',
    data,
  })
}

// 查询用户详细（含岗位/角色回显与选择框数据）
export function getUser(userId) {
  return request({
    url: '/system/user/get/' + userId,
    method: 'post'
  })
}

// 获取新增表单初始数据（岗位/角色选择框）
export function getUserInitData() {
  return request({
    url: '/system/user/get',
    method: 'post'
  })
}

// 新增用户
export function createUser(data) {
  return request({
    url: '/system/user/create',
    method: 'post',
    data,
  })
}

// 修改用户
export function updateUser(data) {
  return request({
    url: '/system/user/update',
    method: 'post',
    data,
  })
}

// 删除用户
export function deleteUser(userIds) {
  return request({
    url: '/system/user/delete/' + userIds,
    method: 'post'
  })
}

// 用户密码重置
export function resetUserPwd(userId, password) {
  const data = {
    id: userId,
    password
  }
  return request({
    url: '/system/user/resetPwd',
    method: 'post',
    data,
  })
}

// 用户状态修改
export function changeUserStatus(userId, status) {
  const data = {
    id: userId,
    status
  }
  return request({
    url: '/system/user/changeStatus',
    method: 'post',
    data,
  })
}

// 查询用户个人信息
export function getUserProfile() {
  return request({
    url: '/system/user/profile',
    method: 'get'
  })
}

// 修改用户个人信息
export function updateUserProfile(data) {
  return request({
    url: '/system/user/profile',
    method: 'put',
    data: data
  })
}

// 用户密码重置
export function updateUserPwd(oldPassword, newPassword) {
  const data = {
    oldPassword,
    newPassword
  }
  return request({
    url: '/system/user/profile/updatePwd',
    method: 'put',
    data: data
  })
}

// 用户头像上传
export function uploadAvatar(data) {
  return request({
    url: '/system/user/profile/avatar',
    method: 'post',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    data: data
  })
}

// 查询授权角色
export function getAuthRole(userId) {
  return request({
    url: '/system/user/authRole/' + userId,
    method: 'post'
  })
}

// 保存授权角色
export function updateAuthRole(data) {
  return request({
    url: '/system/user/authRole',
    method: 'post',
    data,
  })
}

// 查询部门下拉树结构
export function deptTreeSelect(data) {
  return request({
    url: '/system/user/deptTree',
    method: 'post',
    data: data || {}
  })
}
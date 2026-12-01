import request from '@/utils/request'

// 查询部门列表
export function listDept(data) {
  return request({
    url: '/system/dept/list',
    method: 'post',
    data,
  })
}

// 查询部门列表（排除节点）
export function listDeptExclude(deptId) {
  return request({
    url: '/system/dept/list/exclude/' + deptId,
    method: 'post',
  })
}

// 查询部门详细
export function getDept(deptId) {
  return request({
    url: '/system/dept/get/' + deptId,
    method: 'post',
  })
}

// 新增部门
export function createDept(data) {
  return request({
    url: '/system/dept/create',
    method: 'post',
    data,
  })
}

// 修改部门
export function updateDept(data) {
  return request({
    url: '/system/dept/update',
    method: 'post',
    data,
  })
}

// 保存部门排序
export function updateDeptSort(data) {
  return request({
    url: '/system/dept/updateSort',
    method: 'post',
    data,
  })
}

// 删除部门
export function deleteDept(deptId) {
  return request({
    url: '/system/dept/delete/' + deptId,
    method: 'post',
  })
}

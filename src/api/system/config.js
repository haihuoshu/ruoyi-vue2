import request from '@/utils/request'

// 分页查询配置列表
export function pageConfig(data) {
  return request({
    url: '/system/config/page',
    method: 'post',
    data,
  })
}

// 查询配置信息
export function getConfig(configId) {
  return request({
    url: '/system/config/get/' + configId,
    method: 'post'
  })
}

// 查询配置值
export function getConfigValue(configKey) {
  return request({
    url: '/system/config/getValue/' + configKey,
    method: 'post'
  })
}

// 新增配置
export function createConfig(data) {
  return request({
    url: '/system/config/create',
    method: 'post',
    data,
  })
}

// 修改配置
export function updateConfig(data) {
  return request({
    url: '/system/config/update',
    method: 'post',
    data,
  })
}

// 删除配置
export function deleteConfig(configId) {
  return request({
    url: '/system/config/delete/' + configId,
    method: 'post'
  })
}

// 刷新配置缓存
export function refreshConfigCache() {
  return request({
    url: '/system/config/refreshCache',
    method: 'post'
  })
}

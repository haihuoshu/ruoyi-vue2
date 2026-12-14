import request from '@/utils/request'

// 分页查询字典数据列表（GET，仅数据节点；支持 dictCategory 过滤，供 data.vue/detail.vue 使用）
export function pageDict(query) {
  return request({
    url: '/system/dict/page',
    method: 'get',
    params: query,
  })
}

// 分页查询字典类别列表（dict_category = 'dict_category' 的类别节点）
export function pageDictCategory(query) {
  return request({
    url: '/system/dict/category/page',
    method: 'get',
    params: query,
  })
}

// 分页查询字典数据列表（dict_category != 'dict_category' 的数据节点）
export function pageDictData(query) {
  return request({
    url: '/system/dict/page',
    method: 'get',
    params: query,
  })
}

// 查询字典详细
export function getDict(dictId) {
  return request({
    url: '/system/dict/get/' + dictId,
    method: 'post'
  })
}

// 根据字典类别查询字典数据信息
export function getDicts(dictCategory) {
  return request({
    url: '/system/dict/data/' + dictCategory,
    method: 'post'
  })
}

// 获取字典类别选择框列表
export function optionselect() {
  return request({
    url: '/system/dict/optionselect',
    method: 'post'
  })
}

// 新增字典
export function createDict(data) {
  return request({
    url: '/system/dict/create',
    method: 'post',
    data,
  })
}

// 修改字典
export function updateDict(data) {
  return request({
    url: '/system/dict/update',
    method: 'post',
    data,
  })
}

// 删除字典
export function deleteDict(dictIds) {
  return request({
    url: '/system/dict/delete/' + dictIds,
    method: 'post'
  })
}

// 刷新字典缓存
export function refreshCache() {
  return request({
    url: '/system/dict/refreshCache',
    method: 'post'
  })
}
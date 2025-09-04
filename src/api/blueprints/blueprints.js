import request from '@/utils/request'
import cache from '@/plugins/cache'

// 查询图纸类别树
export function categoryTree() {
  return request({
    url: '/mall/blueprints/categoryTree',
    method: 'get'
  })
}

// 查询图纸类别树
export async function getCategoryTree() {
  let categories = cache.session.getJSON("categories")
  if (categories === undefined || categories === null || categories === '') {
    try {
      let response = await categoryTree();
      categories = response.data
      cache.session.setJSON("categories", categories);
    } catch (error) {
      console.log(error)
    }
  }
  return categories;
}

// 查询图纸列表
export function listBlueprints(query) {
  return request({
    url: '/mall/blueprints/list',
    method: 'get',
    params: query
  })
}


/**
 * 查询我的收藏
 * @param query
 */
export function myCollect(query) {
  return request({
    url: '/mall/blueprints/myCollect',
    method: 'get',
    params: query
  })
}

// 查询图纸列表详细
export function getBlueprints(id) {
  return request({
    url: '/mall/blueprints/' + id,
    method: 'get'
  })
}

// 图纸购买前处理
export function buyPre(id) {
  return request({
    url: '/mall/blueprints/buyPre/' + id,
    method: 'get'
  })
}

// 图纸购买前处理
export function buy(id) {
  return request({
    url: '/mall/blueprints/buy/' + id,
    method: 'post'
  })
}

/**
 * 查询猜你喜欢的图纸
 * @param num 数量
 * @returns {Promise<*|*[]>}
 */
export async function queryLikeBlueprints(num) {
  let likeBlueprintsList = cache.session.getJSON("likeBlueprintsList")
  if (likeBlueprintsList === undefined || likeBlueprintsList === null || likeBlueprintsList === '') {
    try {
      // 这里目前是查的热销的前num条数据
      let query = {
        pageNum: 1,
        pageSize: num,
        // 上架状态：0-已下架 1-已上架
        listingStatus: 1,
        // 排序方式: 0-综合 1-价格升序 2-价格降序 3-销量升序 4-销量降序
        orderWay: 4
      };
      let response = await listBlueprints(query);
      cache.session.setJSON("likeBlueprintsList", response.rows);
      return response.rows
    } catch (error) {
      console.log(error)
      return [];
    }
  }
  return likeBlueprintsList;
}

/**
 * 收藏图纸
 * @param id 图纸id
 */
export function collectBlueprints(id) {
  return request({
    url: '/mall/blueprints/collect/'+ id,
    method: 'post'
  })
}

/**
 * 取消收藏图纸
 * @param id 图纸id
 */
export function uncollectBlueprints(id) {
  return request({
    url: '/mall/blueprints/uncollect/'+ id,
    method: 'post'
  })
}


import OSS from 'ali-oss';
import { v4 as uuidv4 } from 'uuid';
import request from '@/utils/request'
import cache from '@/plugins/cache'

const fileBizTypeMap = new Map();
fileBizTypeMap.set(0, { name: '默认', dir: 'default'});
fileBizTypeMap.set(1, { name: '图纸图片', dir: 'blueprintsPicture'});
fileBizTypeMap.set(2, { name: '图纸文件', dir: 'blueprintsFile'});
fileBizTypeMap.set(3, { name: '图纸概览图片', dir: 'blueprintsPreviewPicture'});
fileBizTypeMap.set(4, { name: '图纸说明图片', dir: 'blueprintsIntroductionPicture'});
fileBizTypeMap.set(5, { name: '反馈图片', dir: 'feedbackPicture'});
fileBizTypeMap.set(6, { name: 'vip图片', dir: 'vipPicture'});

// 获取sts临时凭证
function getStsToken() {
  return request({
    url: '/common/getStsToken',
    method: 'get'
  })
}

/**
 * oss上传文件
 *
 * @param ak 访问凭证id
 * @param sk 访问凭证密钥
 * @param securityToken sts临时访问令牌
 * @param bucketName 桶名
 * @param bizType 文件业务类型
 * @param file 文件对象
 * @returns {Promise<string>}
 */
async function uploadFile(ak, sk, securityToken, bucketName, bizType, file) {
  const client = new OSS({
    region: 'oss-cn-hangzhou',
    // region: '',
    authorizationV4: true,
    accessKeyId: ak,
    accessKeySecret: sk,
    stsToken: securityToken,
    bucket: bucketName
  });

  const options = {
    mime: "json",
    headers: { "Content-Type": "text/plain" },
  };
  let newFileName = fileBizTypeMap.get(bizType).dir + '/' + uuidv4() + '.' + file.name.split('.').pop();
  await client.put(newFileName, file, options);
  return `https://${bucketName}.oss-cn-hangzhou.aliyuncs.com/${newFileName}`;
}

/**
 * 判断临时凭证是否到期。
 **/
function isCredentialsExpired(expiration) {
  if (!expiration) {
    return true;
  }
  const expireDate = new Date(expiration);
  const now = new Date();
  console.log('失效日期' + expireDate);
  // 如果有效期不足一分钟，视为过期。
  return expireDate.getTime() - now.getTime() <= 60000;
}

/**
 * oss上传文件
 *
 * @param file 文件对象
 * @param 业务类型 文件上传目录
 * @returns {Promise<string>}
 */
export async function uploadOssFile(file, bizType) {

  let stsCredentials = cache.session.getJSON("stsCredentials");
  if (stsCredentials == null || isCredentialsExpired(stsCredentials.expiration)) {
    // 获取临时sts凭证
    let response = await getStsToken();
    stsCredentials = response.data;
    cache.session.setJSON("stsCredentials", stsCredentials)
  }

  return await uploadFile(stsCredentials.accessKeyId, stsCredentials.accessKeySecret, stsCredentials.securityToken,
      'house-design', bizType, file)
}




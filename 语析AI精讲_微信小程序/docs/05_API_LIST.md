# 接口清单

## 1. 统一返回结构
所有接口统一返回：
- `code`
- `message`
- `data`
- `request_id`

## 2. 学生端接口
| 方法 | 路径 | 说明 |
| --- | --- | --- |
| `POST` | `/auth/wechat-login` | 微信登录 |
| `GET` | `/client/config` | 获取客户端配置 |
| `POST` | `/tasks` | 创建解析任务 |
| `POST` | `/tasks/{id}/images` | 上传任务图片 |
| `POST` | `/tasks/{id}/ocr` | 触发 OCR |
| `PUT` | `/tasks/{id}/corrected-text` | 保存 OCR 校对文本 |
| `POST` | `/tasks/{id}/analyze` | 触发主解析 |
| `POST` | `/tasks/{id}/continue` | 手动继续解析 |
| `POST` | `/tasks/{id}/reparse` | 重新解析 |
| `GET` | `/tasks/{id}` | 获取任务详情 |
| `GET` | `/tasks` | 获取历史记录 |
| `DELETE` | `/tasks/{id}` | 删除历史任务 |
| `POST` | `/exports/word` | 导出 Word |
| `GET` | `/words/lookup` | 点击单词查词卡 |
| `POST` | `/words/favorites` | 收藏生词 |
| `GET` | `/words/favorites` | 获取生词本 |
| `DELETE` | `/words/favorites/{id}` | 取消收藏生词 |
| `GET` | `/member/plans` | 获取会员套餐 |
| `POST` | `/member/orders` | 创建会员订单 |
| `GET` | `/member/me` | 获取我的会员与次数状态 |

## 3. 后台端接口
| 方法 | 路径 | 说明 |
| --- | --- | --- |
| `POST` | `/admin/login` | 后台登录 |
| `GET` | `/admin/dashboard` | 数据看板 |
| `GET` | `/admin/users` | 用户列表 |
| `POST` | `/admin/users/{id}/grant-member` | 补会员 |
| `POST` | `/admin/users/{id}/grant-quota` | 送次数 |
| `POST` | `/admin/users/{id}/ban` | 封禁账号 |
| `GET` | `/admin/orders` | 订单列表 |
| `GET` | `/admin/tasks` | 任务列表 |
| `GET` | `/admin/tasks/{id}` | 任务详情链路 |
| `POST` | `/admin/tasks/{id}/retry` | 失败任务重试 |
| `GET` | `/admin/prompts` | Prompt 列表 |
| `POST` | `/admin/prompts/version` | 新建 Prompt 版本 |
| `POST` | `/admin/prompts/{id}/publish` | 发布 Prompt 版本 |
| `GET` | `/admin/vocab` | 词库列表 |
| `POST` | `/admin/vocab/import` | 导入词库 |
| `PUT` | `/admin/vocab/{id}` | 编辑词条 |
| `GET` | `/admin/plans` | 套餐列表 |
| `PUT` | `/admin/plans/{id}` | 编辑套餐 |
| `GET` | `/admin/announcements` | 公告列表 |
| `PUT` | `/admin/announcements/{id}` | 编辑公告 |
| `GET` | `/admin/config` | 获取系统配置 |
| `PUT` | `/admin/config` | 编辑系统配置 |
| `GET` | `/admin/roles` | 角色列表 |
| `PUT` | `/admin/roles/{id}` | 编辑角色权限 |
| `GET` | `/admin/op-logs` | 获取操作日志 |

## 4. 任务接口强制字段
所有任务相关接口必须体现以下字段：
- `status`
- `progress_text`
- `partial_result`
- `continue_count`
- `fail_reason`
- `retryable`

## 5. 规范说明
- 详细请求与响应示例见 [11_API_CONTRACT.md](./11_API_CONTRACT.md)
- 字段定义见 [07_FIELD_DICTIONARY.md](./07_FIELD_DICTIONARY.md)
- 任务状态见 [08_STATE_MACHINE.md](./08_STATE_MACHINE.md)

# 数据模型

## 1. 核心数据对象
| 对象 | 说明 |
| --- | --- |
| `app_user` | 学生用户 |
| `user_quota_account` | 用户试用与赠送次数 |
| `user_membership` | 用户会员状态快照 |
| `member_plan` | 会员套餐 |
| `member_order` | 会员订单 |
| `analysis_task` | 解析任务主对象 |
| `analysis_task_image` | 任务图片 |
| `analysis_task_log` | AI 链路日志 |
| `analysis_export_log` | 导出日志 |
| `vocab_master` | 大纲词库 |
| `word_favorite` | 生词收藏 |
| `dictionary_cache` | 词典缓存 |
| `prompt_template` | Prompt 模板 |
| `prompt_version` | Prompt 版本 |
| `sys_config` | 系统配置 |
| `announcement` | 公告 |
| `admin_user` | 后台管理员 |
| `admin_role` | 后台角色 |
| `admin_op_log` | 后台操作日志 |

## 2. 主要关系
| 主体 | 关系 | 客体 |
| --- | --- | --- |
| `app_user` | 1:1 | `user_quota_account` |
| `app_user` | 1:1 | `user_membership` |
| `app_user` | 1:N | `analysis_task` |
| `analysis_task` | 1:N | `analysis_task_image` |
| `analysis_task` | 1:N | `analysis_task_log` |
| `analysis_task` | 1:N | `analysis_export_log` |
| `app_user` | 1:N | `member_order` |
| `member_plan` | 1:N | `member_order` |
| `app_user` | 1:N | `word_favorite` |
| `vocab_master` | 1:N | `word_favorite` |
| `prompt_template` | 1:N | `prompt_version` |
| `admin_role` | 1:N | `admin_user` |
| `admin_user` | 1:N | `admin_op_log` |

## 3. 任务模型
`analysis_task` 是全系统的中心对象，承载：
- 题型
- OCR 原始文本
- 用户校对文本
- 最终长讲义
- 自动续写次数
- 导出状态
- 失败原因
- 生命周期状态

## 4. 词汇模型
词汇能力由三层组成：
1. `vocab_master`
   - 大纲词、词义、考频、搭配、派生词、例句
2. `word_favorite`
   - 用户收藏关系
3. `dictionary_cache`
   - 非大纲词的词典查询缓存

## 5. Prompt 模型
Prompt 使用双层模型：
- `prompt_template`
  - 固定题型 + Prompt 类别
- `prompt_version`
  - 具体版本内容、状态、创建人、发布时间

## 6. 配置模型
可运营项统一通过配置类表承载：
- `member_plan`
- `sys_config`
- `announcement`
- `prompt_template`
- `prompt_version`

## 7. 审计模型
审计范围包含：
- AI 任务链路：`analysis_task_log`
- 后台操作链路：`admin_op_log`
- 导出行为：`analysis_export_log`
- 订单行为：`member_order`

## 8. 数据边界
- 学生侧业务只读取自己相关任务、订单、生词
- 后台可读取全局任务、配置、用户、订单
- 删除历史时，业务要求删除图片、文本、结果

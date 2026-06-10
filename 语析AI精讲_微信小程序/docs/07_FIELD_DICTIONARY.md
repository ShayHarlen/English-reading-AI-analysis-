# 字段字典

## 1. 通用字段
| 字段名 | 说明 |
| --- | --- |
| `id` | 主键ID |
| `created_at` | 创建时间 |
| `updated_at` | 更新时间 |
| `deleted_at` | 软删除时间 |

## 2. 用户相关
### 2.1 `app_user`
| 字段名 | 说明 |
| --- | --- |
| `id` | 用户ID |
| `openid` | 微信唯一标识 |
| `nickname` | 昵称 |
| `avatar` | 头像URL |
| `status` | 用户状态：`normal` / `banned` |
| `last_login_at` | 最近登录时间 |

### 2.2 `user_quota_account`
| 字段名 | 说明 |
| --- | --- |
| `user_id` | 用户ID |
| `trial_total` | 总试用次数 |
| `trial_used` | 已使用试用次数 |
| `gift_total` | 后台赠送总次数 |
| `gift_used` | 已使用赠送次数 |

### 2.3 `user_membership`
| 字段名 | 说明 |
| --- | --- |
| `user_id` | 用户ID |
| `is_member` | 是否会员：`0` / `1` |
| `start_at` | 会员开始时间 |
| `expire_at` | 会员结束时间 |
| `source_order_id` | 来源订单ID |

## 3. 会员与订单
### 3.1 `member_plan`
| 字段名 | 说明 |
| --- | --- |
| `id` | 套餐ID |
| `name` | 套餐名称 |
| `price` | 套餐价格 |
| `duration_days` | 有效天数 |
| `quota_rule` | 额度规则：`limited` / `unlimited` |
| `status` | 套餐状态：`active` / `inactive` |

### 3.2 `member_order`
| 字段名 | 说明 |
| --- | --- |
| `id` | 订单ID |
| `user_id` | 用户ID |
| `plan_id` | 套餐ID |
| `amount` | 订单金额 |
| `status` | 订单状态：`pending` / `paid` / `cancelled` / `refunded` |
| `paid_at` | 支付时间 |
| `expire_at` | 权益到期时间 |

## 4. 解析任务
### 4.1 `analysis_task`
| 字段名 | 说明 |
| --- | --- |
| `id` | 任务ID |
| `user_id` | 用户ID |
| `task_type` | 题型：`reading` / `cloze` / `seven_select_five` / `grammar_fill` / `sentence_translation` |
| `title` | 自动生成标题 |
| `status` | 任务状态 |
| `image_count` | 图片数量 |
| `ocr_text` | OCR 原始文本 |
| `corrected_text` | 用户校对文本 |
| `result_text` | 最终长讲义正文 |
| `result_struct_json` | 结构化结果 |
| `continue_count` | 自动续写次数 |
| `is_exported` | 是否导出过：`0` / `1` |
| `exported_at` | 最近导出时间 |
| `fail_reason` | 失败原因 |
| `finished_at` | 完成时间 |

### 4.2 `analysis_task_image`
| 字段名 | 说明 |
| --- | --- |
| `id` | 图片ID |
| `task_id` | 任务ID |
| `seq` | 图片顺序 |
| `file_url` | 图片地址 |
| `file_size` | 文件大小 |
| `width` | 宽度 |
| `height` | 高度 |

### 4.3 `analysis_task_log`
| 字段名 | 说明 |
| --- | --- |
| `id` | 日志ID |
| `task_id` | 任务ID |
| `step_type` | 步骤：`upload` / `ocr` / `main_analysis` / `continue` / `export` |
| `provider` | 服务提供方：`system` / `doubao` / `deepseek` |
| `prompt_version_id` | Prompt 版本ID |
| `request_snapshot` | 请求快照 |
| `response_snapshot` | 响应快照 |
| `latency_ms` | 耗时毫秒 |
| `status` | 执行状态：`running` / `success` / `failed` |
| `error_msg` | 错误信息 |

### 4.4 `analysis_export_log`
| 字段名 | 说明 |
| --- | --- |
| `id` | 导出日志ID |
| `task_id` | 任务ID |
| `user_id` | 用户ID |
| `export_type` | 导出类型，当前为 `word` |

## 5. 词汇系统
### 5.1 `vocab_master`
| 字段名 | 说明 |
| --- | --- |
| `id` | 词条ID |
| `word` | 单词 |
| `phrase` | 短语 |
| `phonetic` | 音标 |
| `meaning_json` | 中文义列表 |
| `pos` | 词性 |
| `exam_freq_total` | 总考频 |
| `collocations_json` | 常见搭配 |
| `derivatives_json` | 派生词 |
| `examples_json` | 例句 |
| `is_syllabus` | 是否大纲词：`0` / `1` |

### 5.2 `word_favorite`
| 字段名 | 说明 |
| --- | --- |
| `id` | 收藏ID |
| `user_id` | 用户ID |
| `vocab_id` | 词条ID |
| `source_task_id` | 来源任务ID |

### 5.3 `dictionary_cache`
| 字段名 | 说明 |
| --- | --- |
| `id` | 缓存ID |
| `query_word` | 查询词 |
| `phonetic` | 音标 |
| `meaning_json` | 缓存释义 |
| `source` | 来源：`system` / `third_party` |
| `expire_at` | 缓存过期时间 |

## 6. Prompt 与配置
### 6.1 `prompt_template`
| 字段名 | 说明 |
| --- | --- |
| `id` | 模板ID |
| `task_type` | 题型 |
| `prompt_kind` | 类型：`ocr_clean` / `main_analysis` / `continue_analysis` |
| `name` | 模板名称 |
| `current_version_id` | 当前发布版本ID |
| `status` | 模板状态：`active` / `inactive` |

### 6.2 `prompt_version`
| 字段名 | 说明 |
| --- | --- |
| `id` | 版本ID |
| `template_id` | 模板ID |
| `version_no` | 版本号 |
| `content` | Prompt 内容 |
| `status` | 版本状态：`draft` / `published` / `archived` |
| `remark` | 变更说明 |
| `created_by` | 创建人 |

### 6.3 `sys_config`
| 字段名 | 说明 |
| --- | --- |
| `id` | 配置ID |
| `config_key` | 配置键 |
| `config_value` | 配置值 |
| `remark` | 配置备注 |

### 6.4 `announcement`
| 字段名 | 说明 |
| --- | --- |
| `id` | 公告ID |
| `title` | 公告标题 |
| `content` | 公告内容 |
| `status` | 公告状态：`draft` / `published` / `offline` |
| `start_at` | 开始时间 |
| `end_at` | 结束时间 |

## 7. 后台权限
### 7.1 `admin_role`
| 字段名 | 说明 |
| --- | --- |
| `id` | 角色ID |
| `role_name` | 角色名称 |
| `permissions_json` | 权限集合 |
| `status` | 角色状态：`active` / `inactive` |

### 7.2 `admin_user`
| 字段名 | 说明 |
| --- | --- |
| `id` | 管理员ID |
| `username` | 管理员账号 |
| `password_hash` | 密码哈希 |
| `role_id` | 角色ID |
| `status` | 管理员状态：`active` / `inactive` |
| `last_login_at` | 最近登录时间 |

### 7.3 `admin_op_log`
| 字段名 | 说明 |
| --- | --- |
| `id` | 操作日志ID |
| `admin_user_id` | 管理员ID |
| `action` | 操作动作 |
| `target_type` | 目标类型 |
| `target_id` | 目标ID |
| `detail_json` | 操作详情 |

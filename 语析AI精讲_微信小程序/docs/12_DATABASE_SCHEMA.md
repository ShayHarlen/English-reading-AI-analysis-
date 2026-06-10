# 数据库建表 SQL 草案

说明：
- 使用 MySQL 8 语法
- 所有表统一包含：`created_at`、`updated_at`、`deleted_at`
- 枚举字段统一使用 `varchar` 并在注释中说明取值
- JSON 字段统一使用 `json`
- 所有表和字段命名统一使用 `snake_case`

```sql
CREATE TABLE `app_user` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '用户ID',
  `openid` VARCHAR(64) NOT NULL COMMENT '微信唯一标识',
  `nickname` VARCHAR(64) NOT NULL DEFAULT '' COMMENT '昵称',
  `avatar` VARCHAR(255) NOT NULL DEFAULT '' COMMENT '头像URL',
  `status` VARCHAR(16) NOT NULL DEFAULT 'normal' COMMENT '用户状态：normal/banned',
  `last_login_at` DATETIME DEFAULT NULL COMMENT '最近登录时间',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `deleted_at` DATETIME DEFAULT NULL COMMENT '软删除时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_app_user_openid` (`openid`),
  KEY `idx_app_user_status` (`status`),
  KEY `idx_app_user_deleted_at` (`deleted_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='学生端用户表';
```
设计说明：用户主表只存登录身份与基础状态，不冗余会员和次数信息。

```sql
CREATE TABLE `user_quota_account` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '主键ID',
  `user_id` BIGINT UNSIGNED NOT NULL COMMENT '用户ID',
  `trial_total` INT NOT NULL DEFAULT 3 COMMENT '总试用次数',
  `trial_used` INT NOT NULL DEFAULT 0 COMMENT '已使用试用次数',
  `gift_total` INT NOT NULL DEFAULT 0 COMMENT '赠送总次数',
  `gift_used` INT NOT NULL DEFAULT 0 COMMENT '已使用赠送次数',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `deleted_at` DATETIME DEFAULT NULL COMMENT '软删除时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_user_quota_account_user_id` (`user_id`),
  KEY `idx_user_quota_account_deleted_at` (`deleted_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='用户次数账户表';
```
设计说明：次数账户独立拆表，方便试用规则和赠送次数单独演进。

```sql
CREATE TABLE `user_membership` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '主键ID',
  `user_id` BIGINT UNSIGNED NOT NULL COMMENT '用户ID',
  `is_member` TINYINT NOT NULL DEFAULT 0 COMMENT '是否会员：0否 1是',
  `start_at` DATETIME DEFAULT NULL COMMENT '会员开始时间',
  `expire_at` DATETIME DEFAULT NULL COMMENT '会员结束时间',
  `source_order_id` BIGINT UNSIGNED DEFAULT NULL COMMENT '来源订单ID',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `deleted_at` DATETIME DEFAULT NULL COMMENT '软删除时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_user_membership_user_id` (`user_id`),
  KEY `idx_user_membership_expire_at` (`expire_at`),
  KEY `idx_user_membership_deleted_at` (`deleted_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='用户会员状态表';
```
设计说明：会员状态做快照表，前台查询不用每次聚合订单。

```sql
CREATE TABLE `member_plan` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '套餐ID',
  `name` VARCHAR(64) NOT NULL COMMENT '套餐名称',
  `price` DECIMAL(10,2) NOT NULL DEFAULT 0.00 COMMENT '价格',
  `duration_days` INT NOT NULL DEFAULT 30 COMMENT '有效天数',
  `quota_rule` VARCHAR(32) NOT NULL DEFAULT 'unlimited' COMMENT '额度规则：limited/unlimited',
  `status` VARCHAR(16) NOT NULL DEFAULT 'active' COMMENT '套餐状态：active/inactive',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `deleted_at` DATETIME DEFAULT NULL COMMENT '软删除时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_member_plan_name` (`name`),
  KEY `idx_member_plan_status` (`status`),
  KEY `idx_member_plan_deleted_at` (`deleted_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='会员套餐表';
```
设计说明：套餐信息由后台维护，支持后续价格和权益调整。

```sql
CREATE TABLE `member_order` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '订单ID',
  `user_id` BIGINT UNSIGNED NOT NULL COMMENT '用户ID',
  `plan_id` BIGINT UNSIGNED NOT NULL COMMENT '套餐ID',
  `amount` DECIMAL(10,2) NOT NULL DEFAULT 0.00 COMMENT '订单金额',
  `status` VARCHAR(16) NOT NULL DEFAULT 'pending' COMMENT '订单状态：pending/paid/cancelled/refunded',
  `paid_at` DATETIME DEFAULT NULL COMMENT '支付时间',
  `expire_at` DATETIME DEFAULT NULL COMMENT '权益到期时间',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `deleted_at` DATETIME DEFAULT NULL COMMENT '软删除时间',
  PRIMARY KEY (`id`),
  KEY `idx_member_order_user_id` (`user_id`),
  KEY `idx_member_order_plan_id` (`plan_id`),
  KEY `idx_member_order_status` (`status`),
  KEY `idx_member_order_created_at` (`created_at`),
  KEY `idx_member_order_deleted_at` (`deleted_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='会员订单表';
```
设计说明：订单表记录购买行为与会员到期时间，是会员权益的审计源。

```sql
CREATE TABLE `analysis_task` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '任务ID',
  `user_id` BIGINT UNSIGNED NOT NULL COMMENT '用户ID',
  `task_type` VARCHAR(32) NOT NULL COMMENT '题型：reading/cloze/seven_select_five/grammar_fill/sentence_translation',
  `title` VARCHAR(128) NOT NULL DEFAULT '' COMMENT '任务标题',
  `status` VARCHAR(32) NOT NULL DEFAULT 'pending_upload' COMMENT '任务状态：pending_upload/ocr_running/wait_correct/analyzing/continuing/done/failed/deleted',
  `image_count` INT NOT NULL DEFAULT 0 COMMENT '图片数量',
  `ocr_text` LONGTEXT NULL COMMENT 'OCR原始文本',
  `corrected_text` LONGTEXT NULL COMMENT '用户校对文本',
  `result_text` LONGTEXT NULL COMMENT '最终长讲义结果',
  `result_struct_json` JSON NULL COMMENT '结构化结果',
  `continue_count` INT NOT NULL DEFAULT 0 COMMENT '自动续写次数',
  `is_exported` TINYINT NOT NULL DEFAULT 0 COMMENT '是否导出过：0否 1是',
  `exported_at` DATETIME DEFAULT NULL COMMENT '最近导出时间',
  `fail_reason` VARCHAR(255) NOT NULL DEFAULT '' COMMENT '失败原因',
  `finished_at` DATETIME DEFAULT NULL COMMENT '完成时间',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `deleted_at` DATETIME DEFAULT NULL COMMENT '软删除时间',
  PRIMARY KEY (`id`),
  KEY `idx_analysis_task_user_id` (`user_id`),
  KEY `idx_analysis_task_task_type` (`task_type`),
  KEY `idx_analysis_task_status` (`status`),
  KEY `idx_analysis_task_created_at` (`created_at`),
  KEY `idx_analysis_task_deleted_at` (`deleted_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='解析任务主表';
```
设计说明：任务主表承载 OCR、校对、解析、导出、失败重试的核心状态。

```sql
CREATE TABLE `analysis_task_image` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '图片ID',
  `task_id` BIGINT UNSIGNED NOT NULL COMMENT '任务ID',
  `seq` INT NOT NULL COMMENT '图片顺序',
  `file_url` VARCHAR(255) NOT NULL COMMENT '图片地址',
  `file_size` BIGINT UNSIGNED NOT NULL DEFAULT 0 COMMENT '文件大小',
  `width` INT NOT NULL DEFAULT 0 COMMENT '图片宽度',
  `height` INT NOT NULL DEFAULT 0 COMMENT '图片高度',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `deleted_at` DATETIME DEFAULT NULL COMMENT '软删除时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_analysis_task_image_task_seq` (`task_id`, `seq`),
  KEY `idx_analysis_task_image_deleted_at` (`deleted_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='解析任务图片表';
```
设计说明：图片顺序必须可追溯，避免 OCR 合并顺序丢失。

```sql
CREATE TABLE `analysis_task_log` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '日志ID',
  `task_id` BIGINT UNSIGNED NOT NULL COMMENT '任务ID',
  `step_type` VARCHAR(32) NOT NULL COMMENT '步骤：upload/ocr/main_analysis/continue/export',
  `provider` VARCHAR(32) NOT NULL DEFAULT 'system' COMMENT '服务提供方：system/doubao/deepseek',
  `prompt_version_id` BIGINT UNSIGNED DEFAULT NULL COMMENT 'Prompt版本ID',
  `request_snapshot` LONGTEXT NULL COMMENT '请求快照',
  `response_snapshot` LONGTEXT NULL COMMENT '响应快照',
  `latency_ms` INT NOT NULL DEFAULT 0 COMMENT '耗时毫秒',
  `status` VARCHAR(16) NOT NULL DEFAULT 'running' COMMENT '执行状态：running/success/failed',
  `error_msg` VARCHAR(255) NOT NULL DEFAULT '' COMMENT '错误信息',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `deleted_at` DATETIME DEFAULT NULL COMMENT '软删除时间',
  PRIMARY KEY (`id`),
  KEY `idx_analysis_task_log_task_id` (`task_id`),
  KEY `idx_analysis_task_log_step_type` (`step_type`),
  KEY `idx_analysis_task_log_status` (`status`),
  KEY `idx_analysis_task_log_prompt_version_id` (`prompt_version_id`),
  KEY `idx_analysis_task_log_deleted_at` (`deleted_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='解析任务链路日志表';
```
设计说明：日志表用于任务追踪、失败分析、Prompt 回溯和运营排障。

```sql
CREATE TABLE `analysis_export_log` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '导出日志ID',
  `task_id` BIGINT UNSIGNED NOT NULL COMMENT '任务ID',
  `user_id` BIGINT UNSIGNED NOT NULL COMMENT '用户ID',
  `export_type` VARCHAR(32) NOT NULL DEFAULT 'word' COMMENT '导出类型：word',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `deleted_at` DATETIME DEFAULT NULL COMMENT '软删除时间',
  PRIMARY KEY (`id`),
  KEY `idx_analysis_export_log_task_id` (`task_id`),
  KEY `idx_analysis_export_log_user_id` (`user_id`),
  KEY `idx_analysis_export_log_export_type` (`export_type`),
  KEY `idx_analysis_export_log_deleted_at` (`deleted_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='导出日志表';
```
设计说明：导出日志单独留痕，便于统计导出频次和追溯异常。

```sql
CREATE TABLE `vocab_master` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '词条ID',
  `word` VARCHAR(128) NOT NULL DEFAULT '' COMMENT '单词',
  `phrase` VARCHAR(255) NOT NULL DEFAULT '' COMMENT '短语',
  `phonetic` VARCHAR(128) NOT NULL DEFAULT '' COMMENT '音标',
  `meaning_json` JSON NULL COMMENT '中文义列表',
  `pos` VARCHAR(64) NOT NULL DEFAULT '' COMMENT '词性',
  `exam_freq_total` INT NOT NULL DEFAULT 0 COMMENT '总考频',
  `collocations_json` JSON NULL COMMENT '常见搭配',
  `derivatives_json` JSON NULL COMMENT '派生词',
  `examples_json` JSON NULL COMMENT '例句',
  `is_syllabus` TINYINT NOT NULL DEFAULT 0 COMMENT '是否大纲词：0否 1是',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `deleted_at` DATETIME DEFAULT NULL COMMENT '软删除时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_vocab_master_word_phrase` (`word`, `phrase`),
  KEY `idx_vocab_master_exam_freq_total` (`exam_freq_total`),
  KEY `idx_vocab_master_is_syllabus` (`is_syllabus`),
  KEY `idx_vocab_master_deleted_at` (`deleted_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='大纲词汇主表';
```
设计说明：词库主表同时支持单词和短语，为点词卡片和生词本提供统一来源。

```sql
CREATE TABLE `word_favorite` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '收藏ID',
  `user_id` BIGINT UNSIGNED NOT NULL COMMENT '用户ID',
  `vocab_id` BIGINT UNSIGNED NOT NULL COMMENT '词条ID',
  `source_task_id` BIGINT UNSIGNED DEFAULT NULL COMMENT '来源任务ID',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `deleted_at` DATETIME DEFAULT NULL COMMENT '软删除时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_word_favorite_user_vocab` (`user_id`, `vocab_id`),
  KEY `idx_word_favorite_source_task_id` (`source_task_id`),
  KEY `idx_word_favorite_deleted_at` (`deleted_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='用户生词收藏表';
```
设计说明：收藏关系独立建表，便于跨设备同步和后续学习行为分析。

```sql
CREATE TABLE `dictionary_cache` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '缓存ID',
  `query_word` VARCHAR(128) NOT NULL COMMENT '查询词',
  `phonetic` VARCHAR(128) NOT NULL DEFAULT '' COMMENT '音标',
  `meaning_json` JSON NULL COMMENT '释义缓存',
  `source` VARCHAR(32) NOT NULL DEFAULT 'system' COMMENT '来源：system/third_party',
  `expire_at` DATETIME DEFAULT NULL COMMENT '缓存过期时间',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `deleted_at` DATETIME DEFAULT NULL COMMENT '软删除时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_dictionary_cache_query_word` (`query_word`),
  KEY `idx_dictionary_cache_expire_at` (`expire_at`),
  KEY `idx_dictionary_cache_deleted_at` (`deleted_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='词典缓存表';
```
设计说明：非大纲词释义建议走缓存，减少重复调用词典服务。

```sql
CREATE TABLE `prompt_template` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '模板ID',
  `task_type` VARCHAR(32) NOT NULL COMMENT '题型：reading/cloze/seven_select_five/grammar_fill/sentence_translation',
  `prompt_kind` VARCHAR(32) NOT NULL COMMENT '类型：ocr_clean/main_analysis/continue_analysis',
  `name` VARCHAR(64) NOT NULL COMMENT '模板名称',
  `current_version_id` BIGINT UNSIGNED DEFAULT NULL COMMENT '当前发布版本ID',
  `status` VARCHAR(16) NOT NULL DEFAULT 'active' COMMENT '模板状态：active/inactive',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `deleted_at` DATETIME DEFAULT NULL COMMENT '软删除时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_prompt_template_task_kind` (`task_type`, `prompt_kind`),
  KEY `idx_prompt_template_current_version_id` (`current_version_id`),
  KEY `idx_prompt_template_status` (`status`),
  KEY `idx_prompt_template_deleted_at` (`deleted_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='Prompt模板表';
```
设计说明：模板表负责固定题型与 Prompt 类别的映射，版本独立维护。

```sql
CREATE TABLE `prompt_version` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '版本ID',
  `template_id` BIGINT UNSIGNED NOT NULL COMMENT '模板ID',
  `version_no` VARCHAR(32) NOT NULL COMMENT '版本号',
  `content` LONGTEXT NOT NULL COMMENT 'Prompt内容',
  `status` VARCHAR(16) NOT NULL DEFAULT 'draft' COMMENT '版本状态：draft/published/archived',
  `remark` VARCHAR(255) NOT NULL DEFAULT '' COMMENT '变更说明',
  `created_by` BIGINT UNSIGNED NOT NULL COMMENT '创建人',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `deleted_at` DATETIME DEFAULT NULL COMMENT '软删除时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_prompt_version_template_version_no` (`template_id`, `version_no`),
  KEY `idx_prompt_version_status` (`status`),
  KEY `idx_prompt_version_created_by` (`created_by`),
  KEY `idx_prompt_version_deleted_at` (`deleted_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='Prompt版本表';
```
设计说明：版本表负责迭代和回滚，所有线上任务都应记录命中的版本ID。

```sql
CREATE TABLE `sys_config` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '配置ID',
  `config_key` VARCHAR(64) NOT NULL COMMENT '配置键',
  `config_value` LONGTEXT NOT NULL COMMENT '配置值',
  `remark` VARCHAR(255) NOT NULL DEFAULT '' COMMENT '备注',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `deleted_at` DATETIME DEFAULT NULL COMMENT '软删除时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_sys_config_config_key` (`config_key`),
  KEY `idx_sys_config_deleted_at` (`deleted_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='系统配置表';
```
设计说明：试用次数、功能开关等可运营配置统一放配置表。

```sql
CREATE TABLE `announcement` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '公告ID',
  `title` VARCHAR(128) NOT NULL COMMENT '公告标题',
  `content` LONGTEXT NOT NULL COMMENT '公告内容',
  `status` VARCHAR(16) NOT NULL DEFAULT 'draft' COMMENT '公告状态：draft/published/offline',
  `start_at` DATETIME DEFAULT NULL COMMENT '开始时间',
  `end_at` DATETIME DEFAULT NULL COMMENT '结束时间',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `deleted_at` DATETIME DEFAULT NULL COMMENT '软删除时间',
  PRIMARY KEY (`id`),
  KEY `idx_announcement_status` (`status`),
  KEY `idx_announcement_start_at` (`start_at`),
  KEY `idx_announcement_end_at` (`end_at`),
  KEY `idx_announcement_deleted_at` (`deleted_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='公告表';
```
设计说明：公告支持定时展示，供客户端首页与后台统一维护。

```sql
CREATE TABLE `admin_role` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '角色ID',
  `role_name` VARCHAR(64) NOT NULL COMMENT '角色名称',
  `permissions_json` JSON NULL COMMENT '权限集合',
  `status` VARCHAR(16) NOT NULL DEFAULT 'active' COMMENT '角色状态：active/inactive',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `deleted_at` DATETIME DEFAULT NULL COMMENT '软删除时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_admin_role_role_name` (`role_name`),
  KEY `idx_admin_role_status` (`status`),
  KEY `idx_admin_role_deleted_at` (`deleted_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='后台角色表';
```
设计说明：角色与权限分离，便于超级管理员和运营角色控制。

```sql
CREATE TABLE `admin_user` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '管理员ID',
  `username` VARCHAR(64) NOT NULL COMMENT '管理员账号',
  `password_hash` VARCHAR(255) NOT NULL DEFAULT '' COMMENT '密码哈希',
  `role_id` BIGINT UNSIGNED NOT NULL COMMENT '角色ID',
  `status` VARCHAR(16) NOT NULL DEFAULT 'active' COMMENT '管理员状态：active/inactive',
  `last_login_at` DATETIME DEFAULT NULL COMMENT '最近登录时间',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `deleted_at` DATETIME DEFAULT NULL COMMENT '软删除时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_admin_user_username` (`username`),
  KEY `idx_admin_user_role_id` (`role_id`),
  KEY `idx_admin_user_status` (`status`),
  KEY `idx_admin_user_deleted_at` (`deleted_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='后台管理员表';
```
设计说明：后台管理员表与角色表配合使用，实现最小权限原则。

```sql
CREATE TABLE `admin_op_log` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '操作日志ID',
  `admin_user_id` BIGINT UNSIGNED NOT NULL COMMENT '管理员ID',
  `action` VARCHAR(64) NOT NULL COMMENT '操作动作',
  `target_type` VARCHAR(64) NOT NULL COMMENT '目标类型',
  `target_id` BIGINT UNSIGNED DEFAULT NULL COMMENT '目标ID',
  `detail_json` JSON NULL COMMENT '操作详情',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `deleted_at` DATETIME DEFAULT NULL COMMENT '软删除时间',
  PRIMARY KEY (`id`),
  KEY `idx_admin_op_log_admin_user_id` (`admin_user_id`),
  KEY `idx_admin_op_log_target_type_target_id` (`target_type`, `target_id`),
  KEY `idx_admin_op_log_created_at` (`created_at`),
  KEY `idx_admin_op_log_deleted_at` (`deleted_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='后台操作日志表';
```
设计说明：高风险操作必须留痕，支撑审计、回溯和责任界定。

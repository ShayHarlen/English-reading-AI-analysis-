# AI 开发硬性规则

本文件写给后续参与开发 AI 能力的前端、后端、算法、测试与运营同学。以下规则为硬性约束，不得绕过。

## 1. 安全规则
1. 不允许在前端暴露任何第三方模型密钥
2. OCR、主解析、续写全部必须走服务端中转
3. 不允许在前端直接调用生产模型接口
4. 日志中的 `request_snapshot`、`response_snapshot` 必须脱敏

## 2. 任务编排规则
1. 所有 AI 请求都必须挂在 `analysis_task` 上执行
2. 任务状态必须严格使用：
   - `pending_upload`
   - `ocr_running`
   - `wait_correct`
   - `analyzing`
   - `continuing`
   - `done`
   - `failed`
   - `deleted`
3. 不允许自定义临时状态写入正式库
4. 任务相关接口必须返回：
   - `status`
   - `progress_text`
   - `partial_result`
   - `continue_count`
   - `fail_reason`
   - `retryable`
5. 退出小程序后任务必须继续运行，不得依赖前端常驻

## 3. Prompt 规则
1. 每个题型必须独立维护 3 类 Prompt：
   - `ocr_clean`
   - `main_analysis`
   - `continue_analysis`
2. 不允许把所有题型混成一套 Prompt
3. 线上执行必须记录 `prompt_version_id`
4. 生产环境只能使用 `published` 的 Prompt 版本
5. 不允许绕过后台直接修改线上 Prompt

## 4. 结果完整性规则
1. 主解析只有在检测到结束标记时，才能标记 `done`
2. 未检测到结束标记时，必须自动进入 `continuing`
3. 自动续写次数上限为 `2-3` 次
4. 续写超限后必须标记 `failed`
5. `failed` 时必须保留已生成的 `partial_result` 和 `result_text`
6. 如果结果格式不完美但内容可用，按当前 PRD 直接给用户，不额外阻断

## 5. OCR 规则
1. OCR 成功后必须先落 `ocr_text`
2. 用户校对后必须保存 `corrected_text`
3. 主解析输入优先使用 `corrected_text`
4. 没有 `corrected_text` 时使用 `ocr_text`
5. 不允许直接丢弃 OCR 原文

## 6. 存储规则
1. 解析结果必须保存到 `result_text`
2. 结构化结果如有生成，保存到 `result_struct_json`
3. 任务链路必须记录到 `analysis_task_log`
4. 导出行为必须记录到 `analysis_export_log`
5. 用户删除历史时，必须删除图片、文本和结果

## 7. 点词规则
1. 结果页点词能力优先使用 `vocab_master`
2. 大纲词库未命中时，可走 `dictionary_cache`
3. 第三方词典结果应优先写入 `dictionary_cache`
4. 不允许直接把临时词典结果写进 `vocab_master`

## 8. 一致性规则
1. 字段名必须严格使用现有契约中的 `snake_case`
2. 状态名必须严格使用现有契约值
3. 接口返回结构必须严格使用：
   - `code`
   - `message`
   - `data`
   - `request_id`
4. 不允许私自新增线上字段并直接返回给客户端
5. 如需新增字段，必须先更新 `/docs` 中对应契约文档

## 9. 后台运营规则
1. Prompt 发布、补会员、送次数、封禁账号、失败任务重试都必须写入 `admin_op_log`
2. `operator` 不能发布 Prompt
3. `super_admin` 才能修改高风险配置
4. 不允许在数据库中手工改线上关键状态绕过业务流程

## 10. 测试规则
1. 每个题型都必须有固定测试样本
2. 每次 Prompt 变更至少检查：
   - 完成率
   - 耗时
   - 断尾率
   - 漏题率
   - 格式合规率
3. 长文、多图、OCR 较差样本必须纳入回归测试
4. 任何改变任务状态流转的改动都必须补回归测试

## 11. 发布规则
1. 先更新文档，再改代码
2. 先发布 Prompt，再切生产流量
3. 上线前必须确认：
   - 状态流转正确
   - 任务日志可追踪
   - 删除逻辑可用
   - 导出逻辑可用
   - 点词逻辑可用

## 12. 禁止事项
- 禁止前端持有生产模型密钥
- 禁止直接在代码中写死线上 Prompt
- 禁止绕过任务系统直接调模型
- 禁止未落日志的高风险操作
- 禁止私自修改字段名、状态名、接口名

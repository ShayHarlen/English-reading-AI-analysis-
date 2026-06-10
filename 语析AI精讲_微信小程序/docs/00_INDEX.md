# 文档索引

## 文档目的
本目录用于沉淀当前项目的产品定义、信息架构、用户流程、数据模型、接口契约、数据库结构与 AI 开发规则，作为产品、设计、前端、后端、测试、运营共同遵循的统一开发契约。

## 推荐阅读顺序
1. [01_PRD.md](./01_PRD.md)
2. [02_INFORMATION_ARCHITECTURE.md](./02_INFORMATION_ARCHITECTURE.md)
3. [03_USER_FLOWS.md](./03_USER_FLOWS.md)
4. [04_DATA_MODEL.md](./04_DATA_MODEL.md)
5. [05_API_LIST.md](./05_API_LIST.md)
6. [06_MVP_PLAN.md](./06_MVP_PLAN.md)
7. [07_FIELD_DICTIONARY.md](./07_FIELD_DICTIONARY.md)
8. [08_STATE_MACHINE.md](./08_STATE_MACHINE.md)
9. [09_ADMIN_PERMISSIONS.md](./09_ADMIN_PERMISSIONS.md)
10. [10_PROMPT_RULES.md](./10_PROMPT_RULES.md)
11. [11_API_CONTRACT.md](./11_API_CONTRACT.md)
12. [12_DATABASE_SCHEMA.md](./12_DATABASE_SCHEMA.md)
13. [AI_RULES.md](./AI_RULES.md)

## 文档说明
- `01_PRD.md`
  - 产品概述、目标用户、功能范围、商业规则、技术原则。
- `02_INFORMATION_ARCHITECTURE.md`
  - 学生端与后台端信息架构、页面清单、模块映射。
- `03_USER_FLOWS.md`
  - 核心用户流程、后台流程、任务流程图。
- `04_DATA_MODEL.md`
  - 核心数据对象、表关系、业务含义。
- `05_API_LIST.md`
  - 学生端与后台端接口清单，便于前后端快速对照。
- `06_MVP_PLAN.md`
  - 阶段划分、MVP 范围、验收标准、建议排期。
- `07_FIELD_DICTIONARY.md`
  - 核心字段统一字典，字段名以此为准。
- `08_STATE_MACHINE.md`
  - 任务状态定义、状态流转、异常口径。
- `09_ADMIN_PERMISSIONS.md`
  - 后台角色定义与权限矩阵。
- `10_PROMPT_RULES.md`
  - Prompt 分层、发布、回滚、评估规则。
- `11_API_CONTRACT.md`
  - 全量接口 JSON 示例，统一返回结构。
- `12_DATABASE_SCHEMA.md`
  - MySQL 8 建表 SQL 草案。
- `AI_RULES.md`
  - 后续开发 AI 能力时必须遵守的硬性规则。

## 统一约定
- 字段名统一使用 `snake_case`
- 状态字段统一使用 `varchar` 保存状态值
- 所有接口统一返回：`code`, `message`, `data`, `request_id`
- 所有表统一包含：`created_at`, `updated_at`, `deleted_at`
- 任务状态统一使用：
  - `pending_upload`
  - `ocr_running`
  - `wait_correct`
  - `analyzing`
  - `continuing`
  - `done`
  - `failed`
  - `deleted`

## 当前范围边界
- 仅整理已经确认的 PRD、接口契约、数据库草案
- 本目录不新增产品功能
- 如需修改字段、接口、状态、Prompt 规则，应先更新本目录文档，再进入开发

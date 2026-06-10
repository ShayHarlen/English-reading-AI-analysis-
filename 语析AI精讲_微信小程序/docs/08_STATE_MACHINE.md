# 状态机说明

## 1. 任务状态定义
| 状态 | 含义 | 前端展示文案建议 |
| --- | --- | --- |
| `pending_upload` | 任务刚创建，未传完图片 | 等待上传 |
| `ocr_running` | 正在 OCR | 识图中... |
| `wait_correct` | OCR 完成，等待用户校对或确认 | 识别完成，待校对 |
| `analyzing` | 主解析中 | 名师讲解中... |
| `continuing` | 自动续写中 | 自动续写中，请稍候... |
| `done` | 解析完成 | 解析全部完成 |
| `failed` | 最终失败 | 解析失败，可继续或重试 |
| `deleted` | 用户删除 | 已删除 |

## 2. 状态流转图
```mermaid
stateDiagram-v2
[*] --> pending_upload
pending_upload --> ocr_running : 图片上传完成并触发OCR
ocr_running --> wait_correct : OCR成功
ocr_running --> failed : OCR失败
wait_correct --> analyzing : 用户确认OCR文本
analyzing --> done : 检测到结束标记
analyzing --> continuing : 流结束但未检测到结束标记
analyzing --> failed : 主解析异常且不可恢复
continuing --> done : 续写后检测到结束标记
continuing --> continuing : 继续续写且次数未超限
continuing --> failed : 续写次数超限
done --> analyzing : 用户重新解析
failed --> continuing : 用户手动继续解析
pending_upload --> deleted
wait_correct --> deleted
done --> deleted
failed --> deleted
```

## 3. 关键规则
1. OCR 成功后进入 `wait_correct`
2. 用户可以直接开始解析，也可以先保存 `corrected_text`
3. 主解析流结束但未检测到结束标记时，自动进入 `continuing`
4. 自动续写最多 `2-3` 次
5. 续写超限后置为 `failed`
6. `failed` 状态保留已生成文本
7. `done` 状态允许再次导出、重新解析
8. 删除任务后业务状态进入 `deleted`

## 4. 异常口径
| 异常 | 处理方式 |
| --- | --- |
| OCR 接口失败 | `status=failed`，`fail_reason=ocr_failed` |
| 主解析网络断开 | 先检查完整性，不完整则进入 `continuing` |
| 续写超限 | `status=failed`，保留部分结果 |
| 模型返回空文本 | 记日志并进入 `failed` |
| 导出失败 | 不改任务主状态，仅写导出日志 |

## 5. 接口强制字段
所有任务相关接口必须体现：
- `status`
- `progress_text`
- `partial_result`
- `continue_count`
- `fail_reason`
- `retryable`

## 6. 超时建议
- OCR 超时：`60-90秒`
- 主解析单轮超时：`120-180秒`
- 续写单轮超时：`60-120秒`
- 任务总时长上限：默认建议 `10分钟`

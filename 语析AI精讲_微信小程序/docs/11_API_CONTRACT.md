# 接口返回 JSON 示例

## 1. 统一约定
- 所有接口统一返回：
  - `code`
  - `message`
  - `data`
  - `request_id`
- 所有任务相关接口必须体现：
  - `status`
  - `progress_text`
  - `partial_result`
  - `continue_count`
  - `fail_reason`
  - `retryable`

---

## 一、学生端接口

### 1. `POST /auth/wechat-login`
说明：学生端微信登录

请求参数示例
```json
{
  "body": {
    "openid": "oWx1234567890",
    "nickname": "小明",
    "avatar": "https://cdn.example.com/avatar/xm.png"
  }
}
```

成功返回示例
```json
{
  "code": 0,
  "message": "success",
  "data": {
    "id": 2001,
    "openid": "oWx1234567890",
    "nickname": "小明",
    "avatar": "https://cdn.example.com/avatar/xm.png",
    "status": "normal",
    "last_login_at": "2026-05-15 20:10:00",
    "created_at": "2026-05-15 20:10:00",
    "updated_at": "2026-05-15 20:10:00"
  },
  "request_id": "req_20260515_000001"
}
```

失败返回示例
```json
{
  "code": 40101,
  "message": "微信登录失败",
  "data": {},
  "request_id": "req_20260515_000002"
}
```

### 2. `GET /client/config`
说明：获取客户端初始化配置

请求参数示例
```json
{
  "query": {}
}
```

成功返回示例
```json
{
  "code": 0,
  "message": "success",
  "data": {
    "sys_config": [
      {
        "id": 1,
        "config_key": "trial_total",
        "config_value": "3",
        "remark": "游客总试用次数",
        "created_at": "2026-05-15 18:00:00",
        "updated_at": "2026-05-15 18:00:00"
      }
    ],
    "announcement": [
      {
        "id": 1,
        "title": "欢迎使用",
        "content": "五个题型已开放。",
        "status": "published",
        "start_at": "2026-05-15 00:00:00",
        "end_at": "2026-06-15 23:59:59",
        "created_at": "2026-05-15 18:00:00",
        "updated_at": "2026-05-15 18:00:00"
      }
    ],
    "member_plan": [
      {
        "id": 1,
        "name": "包月会员",
        "price": "19.90",
        "duration_days": 30,
        "quota_rule": "unlimited",
        "status": "active",
        "created_at": "2026-05-15 18:00:00",
        "updated_at": "2026-05-15 18:00:00"
      }
    ]
  },
  "request_id": "req_20260515_000003"
}
```

失败返回示例
```json
{
  "code": 50001,
  "message": "获取客户端配置失败",
  "data": {},
  "request_id": "req_20260515_000004"
}
```

### 3. `POST /tasks`
说明：创建解析任务

请求参数示例
```json
{
  "body": {
    "task_type": "reading"
  }
}
```

成功返回示例
```json
{
  "code": 0,
  "message": "success",
  "data": {
    "id": 1001,
    "user_id": 2001,
    "task_type": "reading",
    "title": "",
    "status": "pending_upload",
    "progress_text": "等待上传",
    "partial_result": "",
    "continue_count": 0,
    "fail_reason": "",
    "retryable": 0,
    "image_count": 0,
    "is_exported": 0,
    "created_at": "2026-05-15 20:12:00",
    "finished_at": null
  },
  "request_id": "req_20260515_000005"
}
```

失败返回示例
```json
{
  "code": 40301,
  "message": "试用次数已用尽",
  "data": {
    "status": "failed",
    "progress_text": "试用次数已用尽",
    "partial_result": "",
    "continue_count": 0,
    "fail_reason": "quota_exhausted",
    "retryable": 0
  },
  "request_id": "req_20260515_000006"
}
```

### 4. `POST /tasks/{id}/images`
说明：上传任务图片

请求参数示例
```json
{
  "path": {
    "id": 1001
  },
  "body": {
    "seq": [1, 2, 3]
  }
}
```

成功返回示例
```json
{
  "code": 0,
  "message": "success",
  "data": {
    "id": 1001,
    "status": "pending_upload",
    "progress_text": "等待上传",
    "partial_result": "",
    "continue_count": 0,
    "fail_reason": "",
    "retryable": 0,
    "image_count": 3
  },
  "request_id": "req_20260515_000007"
}
```

失败返回示例
```json
{
  "code": 40401,
  "message": "解析任务不存在",
  "data": {
    "status": "failed",
    "progress_text": "解析任务不存在",
    "partial_result": "",
    "continue_count": 0,
    "fail_reason": "task_not_found",
    "retryable": 0
  },
  "request_id": "req_20260515_000008"
}
```

### 5. `POST /tasks/{id}/ocr`
说明：触发 OCR

请求参数示例
```json
{
  "path": {
    "id": 1001
  },
  "body": {}
}
```

成功返回示例
```json
{
  "code": 0,
  "message": "success",
  "data": {
    "id": 1001,
    "status": "ocr_running",
    "progress_text": "识图中...",
    "partial_result": "",
    "continue_count": 0,
    "fail_reason": "",
    "retryable": 0
  },
  "request_id": "req_20260515_000009"
}
```

失败返回示例
```json
{
  "code": 40901,
  "message": "当前状态不能触发OCR",
  "data": {
    "status": "failed",
    "progress_text": "当前状态不能触发OCR",
    "partial_result": "",
    "continue_count": 0,
    "fail_reason": "invalid_task_status",
    "retryable": 0
  },
  "request_id": "req_20260515_000010"
}
```

### 6. `PUT /tasks/{id}/corrected-text`
说明：保存 OCR 校对文本

请求参数示例
```json
{
  "path": {
    "id": 1001
  },
  "body": {
    "corrected_text": "This is the corrected text."
  }
}
```

成功返回示例
```json
{
  "code": 0,
  "message": "success",
  "data": {
    "id": 1001,
    "status": "wait_correct",
    "progress_text": "识别完成，待校对",
    "partial_result": "",
    "continue_count": 0,
    "fail_reason": "",
    "retryable": 0
  },
  "request_id": "req_20260515_000011"
}
```

失败返回示例
```json
{
  "code": 40401,
  "message": "解析任务不存在",
  "data": {
    "status": "failed",
    "progress_text": "解析任务不存在",
    "partial_result": "",
    "continue_count": 0,
    "fail_reason": "task_not_found",
    "retryable": 0
  },
  "request_id": "req_20260515_000012"
}
```

### 7. `POST /tasks/{id}/analyze`
说明：触发主解析

请求参数示例
```json
{
  "path": {
    "id": 1001
  },
  "body": {}
}
```

成功返回示例
```json
{
  "code": 0,
  "message": "success",
  "data": {
    "id": 1001,
    "title": "人与自然主题阅读精讲",
    "status": "analyzing",
    "progress_text": "名师讲解中...",
    "partial_result": "",
    "continue_count": 0,
    "fail_reason": "",
    "retryable": 0
  },
  "request_id": "req_20260515_000013"
}
```

失败返回示例
```json
{
  "code": 40901,
  "message": "当前状态不能开始解析",
  "data": {
    "status": "failed",
    "progress_text": "当前状态不能开始解析",
    "partial_result": "",
    "continue_count": 0,
    "fail_reason": "invalid_task_status",
    "retryable": 0
  },
  "request_id": "req_20260515_000014"
}
```

### 8. `POST /tasks/{id}/continue`
说明：手动继续解析

请求参数示例
```json
{
  "path": {
    "id": 1001
  },
  "body": {}
}
```

成功返回示例
```json
{
  "code": 0,
  "message": "success",
  "data": {
    "id": 1001,
    "status": "continuing",
    "progress_text": "自动续写中，请稍候...",
    "partial_result": "【一、全文带读与逐句拆解】\n1. [原句] ...",
    "continue_count": 1,
    "fail_reason": "",
    "retryable": 0
  },
  "request_id": "req_20260515_000015"
}
```

失败返回示例
```json
{
  "code": 40901,
  "message": "当前状态不能继续解析",
  "data": {
    "status": "failed",
    "progress_text": "当前状态不能继续解析",
    "partial_result": "【一、全文带读与逐句拆解】\n1. [原句] ...",
    "continue_count": 3,
    "fail_reason": "continue_limit_reached",
    "retryable": 1
  },
  "request_id": "req_20260515_000016"
}
```

### 9. `POST /tasks/{id}/reparse`
说明：重新解析

请求参数示例
```json
{
  "path": {
    "id": 1001
  },
  "body": {}
}
```

成功返回示例
```json
{
  "code": 0,
  "message": "success",
  "data": {
    "id": 1001,
    "status": "analyzing",
    "progress_text": "名师讲解中...",
    "partial_result": "",
    "continue_count": 0,
    "fail_reason": "",
    "retryable": 0
  },
  "request_id": "req_20260515_000017"
}
```

失败返回示例
```json
{
  "code": 40401,
  "message": "解析任务不存在",
  "data": {
    "status": "failed",
    "progress_text": "解析任务不存在",
    "partial_result": "",
    "continue_count": 0,
    "fail_reason": "task_not_found",
    "retryable": 0
  },
  "request_id": "req_20260515_000018"
}
```

### 10. `GET /tasks/{id}`
说明：获取任务详情

请求参数示例
```json
{
  "path": {
    "id": 1001
  },
  "query": {}
}
```

成功返回示例
```json
{
  "code": 0,
  "message": "success",
  "data": {
    "id": 1001,
    "user_id": 2001,
    "task_type": "reading",
    "title": "人与自然主题阅读精讲",
    "status": "done",
    "progress_text": "解析全部完成",
    "partial_result": "【一、全文带读与逐句拆解】\n1. [原句] ...",
    "continue_count": 1,
    "fail_reason": "",
    "retryable": 0,
    "image_count": 3,
    "ocr_text": "This is OCR text.",
    "corrected_text": "This is corrected text.",
    "result_text": "【一、全文带读与逐句拆解】\n1. [原句] ...",
    "result_struct_json": null,
    "is_exported": 1,
    "exported_at": "2026-05-15 20:40:00",
    "created_at": "2026-05-15 20:12:00",
    "finished_at": "2026-05-15 20:32:00"
  },
  "request_id": "req_20260515_000019"
}
```

失败返回示例
```json
{
  "code": 40401,
  "message": "解析任务不存在",
  "data": {
    "status": "failed",
    "progress_text": "解析任务不存在",
    "partial_result": "",
    "continue_count": 0,
    "fail_reason": "task_not_found",
    "retryable": 0
  },
  "request_id": "req_20260515_000020"
}
```

### 11. `GET /tasks`
说明：获取历史记录

请求参数示例
```json
{
  "query": {}
}
```

成功返回示例
```json
{
  "code": 0,
  "message": "success",
  "data": [
    {
      "id": 1001,
      "user_id": 2001,
      "task_type": "reading",
      "title": "人与自然主题阅读精讲",
      "status": "done",
      "progress_text": "解析全部完成",
      "partial_result": "【一、全文带读与逐句拆解】\n1. [原句] ...",
      "continue_count": 1,
      "fail_reason": "",
      "retryable": 0,
      "image_count": 3,
      "is_exported": 1,
      "created_at": "2026-05-15 20:12:00",
      "finished_at": "2026-05-15 20:32:00"
    }
  ],
  "request_id": "req_20260515_000021"
}
```

失败返回示例
```json
{
  "code": 40101,
  "message": "未登录",
  "data": [],
  "request_id": "req_20260515_000022"
}
```

### 12. `DELETE /tasks/{id}`
说明：删除历史任务

请求参数示例
```json
{
  "path": {
    "id": 1001
  },
  "body": {}
}
```

成功返回示例
```json
{
  "code": 0,
  "message": "success",
  "data": {
    "id": 1001,
    "status": "deleted",
    "progress_text": "已删除",
    "partial_result": "",
    "continue_count": 1,
    "fail_reason": "",
    "retryable": 0
  },
  "request_id": "req_20260515_000023"
}
```

失败返回示例
```json
{
  "code": 40401,
  "message": "解析任务不存在",
  "data": {
    "status": "failed",
    "progress_text": "解析任务不存在",
    "partial_result": "",
    "continue_count": 0,
    "fail_reason": "task_not_found",
    "retryable": 0
  },
  "request_id": "req_20260515_000024"
}
```

### 13. `POST /exports/word`
说明：导出 Word

请求参数示例
```json
{
  "body": {
    "task_id": 1001
  }
}
```

成功返回示例
```json
{
  "code": 0,
  "message": "success",
  "data": {
    "id": 1001,
    "is_exported": 1,
    "exported_at": "2026-05-15 20:40:00"
  },
  "request_id": "req_20260515_000025"
}
```

失败返回示例
```json
{
  "code": 40901,
  "message": "当前任务不能导出",
  "data": {
    "id": 1001,
    "is_exported": 0
  },
  "request_id": "req_20260515_000026"
}
```

### 14. `GET /words/lookup`
说明：点击单词查词卡

请求参数示例
```json
{
  "query": {
    "word": "abandon",
    "task_id": 1001
  }
}
```

成功返回示例
```json
{
  "code": 0,
  "message": "success",
  "data": {
    "id": 3001,
    "word": "abandon",
    "phrase": "",
    "phonetic": "/əˈbændən/",
    "meaning_json": ["放弃", "抛弃"],
    "pos": "verb",
    "exam_freq_total": 12,
    "collocations_json": ["abandon doing sth"],
    "derivatives_json": ["abandoned", "abandonment"],
    "examples_json": ["He abandoned the plan."],
    "is_syllabus": 1,
    "updated_at": "2026-05-15 19:00:00"
  },
  "request_id": "req_20260515_000027"
}
```

失败返回示例
```json
{
  "code": 40401,
  "message": "词条不存在",
  "data": {},
  "request_id": "req_20260515_000028"
}
```

### 15. `POST /words/favorites`
说明：收藏生词

请求参数示例
```json
{
  "body": {
    "vocab_id": 3001,
    "source_task_id": 1001
  }
}
```

成功返回示例
```json
{
  "code": 0,
  "message": "success",
  "data": {
    "id": 4001,
    "user_id": 2001,
    "vocab_id": 3001,
    "source_task_id": 1001,
    "created_at": "2026-05-15 20:35:00",
    "updated_at": "2026-05-15 20:35:00"
  },
  "request_id": "req_20260515_000029"
}
```

失败返回示例
```json
{
  "code": 40901,
  "message": "该词已收藏",
  "data": {},
  "request_id": "req_20260515_000030"
}
```

### 16. `GET /words/favorites`
说明：获取生词本

请求参数示例
```json
{
  "query": {}
}
```

成功返回示例
```json
{
  "code": 0,
  "message": "success",
  "data": [
    {
      "id": 4001,
      "user_id": 2001,
      "vocab_id": 3001,
      "source_task_id": 1001,
      "word": "abandon",
      "phrase": "",
      "phonetic": "/əˈbændən/",
      "meaning_json": ["放弃", "抛弃"],
      "pos": "verb",
      "exam_freq_total": 12,
      "collocations_json": ["abandon doing sth"],
      "derivatives_json": ["abandoned", "abandonment"],
      "examples_json": ["He abandoned the plan."],
      "is_syllabus": 1,
      "created_at": "2026-05-15 20:35:00",
      "updated_at": "2026-05-15 20:35:00"
    }
  ],
  "request_id": "req_20260515_000031"
}
```

失败返回示例
```json
{
  "code": 40101,
  "message": "未登录",
  "data": [],
  "request_id": "req_20260515_000032"
}
```

### 17. `DELETE /words/favorites/{id}`
说明：取消收藏生词

请求参数示例
```json
{
  "path": {
    "id": 4001
  },
  "body": {}
}
```

成功返回示例
```json
{
  "code": 0,
  "message": "success",
  "data": {
    "id": 4001,
    "user_id": 2001,
    "vocab_id": 3001,
    "source_task_id": 1001,
    "created_at": "2026-05-15 20:35:00",
    "updated_at": "2026-05-15 20:36:00",
    "deleted_at": "2026-05-15 20:36:00"
  },
  "request_id": "req_20260515_000033"
}
```

失败返回示例
```json
{
  "code": 40401,
  "message": "收藏记录不存在",
  "data": {},
  "request_id": "req_20260515_000034"
}
```

### 18. `GET /member/plans`
说明：获取会员套餐

请求参数示例
```json
{
  "query": {}
}
```

成功返回示例
```json
{
  "code": 0,
  "message": "success",
  "data": [
    {
      "id": 1,
      "name": "包月会员",
      "price": "19.90",
      "duration_days": 30,
      "quota_rule": "unlimited",
      "status": "active",
      "created_at": "2026-05-15 18:00:00",
      "updated_at": "2026-05-15 18:00:00"
    }
  ],
  "request_id": "req_20260515_000035"
}
```

失败返回示例
```json
{
  "code": 50001,
  "message": "获取会员套餐失败",
  "data": [],
  "request_id": "req_20260515_000036"
}
```

### 19. `POST /member/orders`
说明：创建会员订单

请求参数示例
```json
{
  "body": {
    "plan_id": 1
  }
}
```

成功返回示例
```json
{
  "code": 0,
  "message": "success",
  "data": {
    "id": 5001,
    "user_id": 2001,
    "plan_id": 1,
    "amount": "19.90",
    "status": "pending",
    "paid_at": null,
    "expire_at": null,
    "created_at": "2026-05-15 20:50:00",
    "updated_at": "2026-05-15 20:50:00"
  },
  "request_id": "req_20260515_000037"
}
```

失败返回示例
```json
{
  "code": 40901,
  "message": "会员套餐不可购买",
  "data": {},
  "request_id": "req_20260515_000038"
}
```

### 20. `GET /member/me`
说明：获取我的会员与次数状态

请求参数示例
```json
{
  "query": {}
}
```

成功返回示例
```json
{
  "code": 0,
  "message": "success",
  "data": {
    "user_id": 2001,
    "is_member": 1,
    "start_at": "2026-05-15 20:55:00",
    "expire_at": "2026-06-14 20:55:00",
    "trial_total": 3,
    "trial_used": 2,
    "gift_total": 0,
    "gift_used": 0,
    "updated_at": "2026-05-15 20:55:00"
  },
  "request_id": "req_20260515_000039"
}
```

失败返回示例
```json
{
  "code": 40101,
  "message": "未登录",
  "data": {},
  "request_id": "req_20260515_000040"
}
```

---

## 二、后台端接口

### 21. `POST /admin/login`
说明：后台管理员登录

请求参数示例
```json
{
  "body": {
    "username": "admin",
    "password_hash": "sha256_xxxxxxxxx"
  }
}
```

成功返回示例
```json
{
  "code": 0,
  "message": "success",
  "data": {
    "id": 7001,
    "username": "admin",
    "role_id": 8001,
    "status": "active",
    "last_login_at": "2026-05-15 21:00:00",
    "created_at": "2026-05-15 18:00:00",
    "updated_at": "2026-05-15 21:00:00"
  },
  "request_id": "req_20260515_000041"
}
```

失败返回示例
```json
{
  "code": 40101,
  "message": "管理员登录失败",
  "data": {},
  "request_id": "req_20260515_000042"
}
```

### 22. `GET /admin/dashboard`
说明：获取后台看板基础数据

请求参数示例
```json
{
  "query": {}
}
```

成功返回示例
```json
{
  "code": 0,
  "message": "success",
  "data": {
    "analysis_task": [
      {
        "id": 1001,
        "status": "done",
        "created_at": "2026-05-15 20:12:00",
        "finished_at": "2026-05-15 20:32:00"
      }
    ],
    "member_order": [
      {
        "id": 5001,
        "user_id": 2001,
        "plan_id": 1,
        "amount": "19.90",
        "status": "paid",
        "paid_at": "2026-05-15 20:55:00",
        "expire_at": "2026-06-14 20:55:00",
        "created_at": "2026-05-15 20:50:00",
        "updated_at": "2026-05-15 20:55:00"
      }
    ]
  },
  "request_id": "req_20260515_000043"
}
```

失败返回示例
```json
{
  "code": 50001,
  "message": "获取数据看板失败",
  "data": {},
  "request_id": "req_20260515_000044"
}
```

### 23. `GET /admin/users`
说明：获取用户列表

请求参数示例
```json
{
  "query": {}
}
```

成功返回示例
```json
{
  "code": 0,
  "message": "success",
  "data": [
    {
      "id": 2001,
      "openid": "oWx1234567890",
      "nickname": "小明",
      "avatar": "https://cdn.example.com/avatar/xm.png",
      "status": "normal",
      "trial_total": 3,
      "trial_used": 2,
      "gift_total": 0,
      "gift_used": 0,
      "is_member": 1,
      "expire_at": "2026-06-14 20:55:00",
      "created_at": "2026-05-15 20:10:00",
      "updated_at": "2026-05-15 20:55:00"
    }
  ],
  "request_id": "req_20260515_000045"
}
```

失败返回示例
```json
{
  "code": 40301,
  "message": "无权限访问用户列表",
  "data": [],
  "request_id": "req_20260515_000046"
}
```

### 24. `POST /admin/users/{id}/grant-member`
说明：补会员

请求参数示例
```json
{
  "path": {
    "id": 2001
  },
  "body": {
    "start_at": "2026-05-15 21:05:00",
    "expire_at": "2026-06-14 21:05:00"
  }
}
```

成功返回示例
```json
{
  "code": 0,
  "message": "success",
  "data": {
    "user_id": 2001,
    "is_member": 1,
    "start_at": "2026-05-15 21:05:00",
    "expire_at": "2026-06-14 21:05:00",
    "source_order_id": null,
    "updated_at": "2026-05-15 21:05:00"
  },
  "request_id": "req_20260515_000047"
}
```

失败返回示例
```json
{
  "code": 40301,
  "message": "无权限补会员",
  "data": {},
  "request_id": "req_20260515_000048"
}
```

### 25. `POST /admin/users/{id}/grant-quota`
说明：送次数

请求参数示例
```json
{
  "path": {
    "id": 2001
  },
  "body": {
    "gift_total": 10
  }
}
```

成功返回示例
```json
{
  "code": 0,
  "message": "success",
  "data": {
    "user_id": 2001,
    "trial_total": 3,
    "trial_used": 2,
    "gift_total": 10,
    "gift_used": 0,
    "updated_at": "2026-05-15 21:06:00"
  },
  "request_id": "req_20260515_000049"
}
```

失败返回示例
```json
{
  "code": 40301,
  "message": "无权限送次数",
  "data": {},
  "request_id": "req_20260515_000050"
}
```

### 26. `POST /admin/users/{id}/ban`
说明：封禁账号

请求参数示例
```json
{
  "path": {
    "id": 2001
  },
  "body": {
    "status": "banned"
  }
}
```

成功返回示例
```json
{
  "code": 0,
  "message": "success",
  "data": {
    "id": 2001,
    "openid": "oWx1234567890",
    "nickname": "小明",
    "avatar": "https://cdn.example.com/avatar/xm.png",
    "status": "banned",
    "last_login_at": "2026-05-15 20:10:00",
    "created_at": "2026-05-15 20:10:00",
    "updated_at": "2026-05-15 21:07:00"
  },
  "request_id": "req_20260515_000051"
}
```

失败返回示例
```json
{
  "code": 40301,
  "message": "无权限封禁账号",
  "data": {},
  "request_id": "req_20260515_000052"
}
```

### 27. `GET /admin/orders`
说明：订单列表

请求参数示例
```json
{
  "query": {}
}
```

成功返回示例
```json
{
  "code": 0,
  "message": "success",
  "data": [
    {
      "id": 5001,
      "user_id": 2001,
      "plan_id": 1,
      "amount": "19.90",
      "status": "paid",
      "paid_at": "2026-05-15 20:55:00",
      "expire_at": "2026-06-14 20:55:00",
      "created_at": "2026-05-15 20:50:00",
      "updated_at": "2026-05-15 20:55:00"
    }
  ],
  "request_id": "req_20260515_000053"
}
```

失败返回示例
```json
{
  "code": 40301,
  "message": "无权限访问订单列表",
  "data": [],
  "request_id": "req_20260515_000054"
}
```

### 28. `GET /admin/tasks`
说明：任务列表

请求参数示例
```json
{
  "query": {}
}
```

成功返回示例
```json
{
  "code": 0,
  "message": "success",
  "data": [
    {
      "id": 1001,
      "user_id": 2001,
      "task_type": "reading",
      "title": "人与自然主题阅读精讲",
      "status": "failed",
      "progress_text": "未检测到结束标记，自动接力续写中...",
      "partial_result": "【一、全文带读与逐句拆解】\n1. [原句] ...",
      "continue_count": 3,
      "fail_reason": "continue_limit_reached",
      "retryable": 1,
      "image_count": 3,
      "is_exported": 0,
      "created_at": "2026-05-15 20:12:00",
      "finished_at": null
    }
  ],
  "request_id": "req_20260515_000055"
}
```

失败返回示例
```json
{
  "code": 40301,
  "message": "无权限访问任务列表",
  "data": [],
  "request_id": "req_20260515_000056"
}
```

### 29. `GET /admin/tasks/{id}`
说明：任务详情链路

请求参数示例
```json
{
  "path": {
    "id": 1001
  },
  "query": {}
}
```

成功返回示例
```json
{
  "code": 0,
  "message": "success",
  "data": {
    "analysis_task": {
      "id": 1001,
      "user_id": 2001,
      "task_type": "reading",
      "title": "人与自然主题阅读精讲",
      "status": "failed",
      "progress_text": "未检测到结束标记，自动接力续写中...",
      "partial_result": "【一、全文带读与逐句拆解】\n1. [原句] ...",
      "continue_count": 3,
      "fail_reason": "continue_limit_reached",
      "retryable": 1,
      "image_count": 3,
      "ocr_text": "This is OCR text.",
      "corrected_text": "This is corrected text.",
      "result_text": "【一、全文带读与逐句拆解】\n1. [原句] ...",
      "result_struct_json": null,
      "is_exported": 0,
      "created_at": "2026-05-15 20:12:00",
      "finished_at": null
    },
    "analysis_task_image": [
      {
        "id": 6001,
        "task_id": 1001,
        "seq": 1,
        "file_url": "https://cdn.example.com/task/1001/1.png",
        "file_size": 123456,
        "width": 1080,
        "height": 1920,
        "created_at": "2026-05-15 20:12:10",
        "updated_at": "2026-05-15 20:12:10"
      }
    ],
    "analysis_task_log": [
      {
        "id": 6101,
        "task_id": 1001,
        "step_type": "main_analysis",
        "provider": "deepseek",
        "prompt_version_id": 9201,
        "request_snapshot": "messages:[...]",
        "response_snapshot": "data: ...",
        "latency_ms": 82000,
        "status": "failed",
        "error_msg": "continue_limit_reached",
        "created_at": "2026-05-15 20:25:00",
        "updated_at": "2026-05-15 20:25:00"
      }
    ]
  },
  "request_id": "req_20260515_000057"
}
```

失败返回示例
```json
{
  "code": 40401,
  "message": "解析任务不存在",
  "data": {},
  "request_id": "req_20260515_000058"
}
```

### 30. `POST /admin/tasks/{id}/retry`
说明：失败任务重试

请求参数示例
```json
{
  "path": {
    "id": 1001
  },
  "body": {}
}
```

成功返回示例
```json
{
  "code": 0,
  "message": "success",
  "data": {
    "id": 1001,
    "status": "analyzing",
    "progress_text": "名师讲解中...",
    "partial_result": "",
    "continue_count": 0,
    "fail_reason": "",
    "retryable": 0
  },
  "request_id": "req_20260515_000059"
}
```

失败返回示例
```json
{
  "code": 40301,
  "message": "无权限重试任务",
  "data": {
    "status": "failed",
    "progress_text": "无权限重试任务",
    "partial_result": "【一、全文带读与逐句拆解】\n1. [原句] ...",
    "continue_count": 3,
    "fail_reason": "permission_denied",
    "retryable": 1
  },
  "request_id": "req_20260515_000060"
}
```

### 31. `GET /admin/prompts`
说明：Prompt 列表

请求参数示例
```json
{
  "query": {}
}
```

成功返回示例
```json
{
  "code": 0,
  "message": "success",
  "data": {
    "prompt_template": [
      {
        "id": 9101,
        "task_type": "reading",
        "prompt_kind": "main_analysis",
        "name": "阅读理解主解析",
        "current_version_id": 9201,
        "status": "active",
        "created_at": "2026-05-15 18:00:00",
        "updated_at": "2026-05-15 18:00:00"
      }
    ],
    "prompt_version": [
      {
        "id": 9201,
        "template_id": 9101,
        "version_no": "reading_main_v1",
        "content": "你是一位精通高考英语...",
        "status": "published",
        "remark": "首版上线",
        "created_by": 7001,
        "created_at": "2026-05-15 18:10:00",
        "updated_at": "2026-05-15 18:10:00"
      }
    ]
  },
  "request_id": "req_20260515_000061"
}
```

失败返回示例
```json
{
  "code": 40301,
  "message": "无权限访问Prompt列表",
  "data": {},
  "request_id": "req_20260515_000062"
}
```

### 32. `POST /admin/prompts/version`
说明：新建 Prompt 版本

请求参数示例
```json
{
  "body": {
    "template_id": 9101,
    "version_no": "reading_main_v2",
    "content": "你是一位精通高考英语...",
    "status": "draft",
    "remark": "优化长文断尾",
    "created_by": 7001
  }
}
```

成功返回示例
```json
{
  "code": 0,
  "message": "success",
  "data": {
    "id": 9202,
    "template_id": 9101,
    "version_no": "reading_main_v2",
    "content": "你是一位精通高考英语...",
    "status": "draft",
    "remark": "优化长文断尾",
    "created_by": 7001,
    "created_at": "2026-05-15 21:10:00",
    "updated_at": "2026-05-15 21:10:00"
  },
  "request_id": "req_20260515_000063"
}
```

失败返回示例
```json
{
  "code": 40901,
  "message": "Prompt版本号重复",
  "data": {},
  "request_id": "req_20260515_000064"
}
```

### 33. `POST /admin/prompts/{id}/publish`
说明：发布 Prompt 版本

请求参数示例
```json
{
  "path": {
    "id": 9202
  },
  "body": {
    "status": "published"
  }
}
```

成功返回示例
```json
{
  "code": 0,
  "message": "success",
  "data": {
    "id": 9202,
    "template_id": 9101,
    "version_no": "reading_main_v2",
    "content": "你是一位精通高考英语...",
    "status": "published",
    "remark": "优化长文断尾",
    "created_by": 7001,
    "created_at": "2026-05-15 21:10:00",
    "updated_at": "2026-05-15 21:11:00"
  },
  "request_id": "req_20260515_000065"
}
```

失败返回示例
```json
{
  "code": 40301,
  "message": "无权限发布Prompt",
  "data": {},
  "request_id": "req_20260515_000066"
}
```

### 34. `GET /admin/vocab`
说明：词库列表

请求参数示例
```json
{
  "query": {}
}
```

成功返回示例
```json
{
  "code": 0,
  "message": "success",
  "data": [
    {
      "id": 3001,
      "word": "abandon",
      "phrase": "",
      "phonetic": "/əˈbændən/",
      "meaning_json": ["放弃", "抛弃"],
      "pos": "verb",
      "exam_freq_total": 12,
      "collocations_json": ["abandon doing sth"],
      "derivatives_json": ["abandoned", "abandonment"],
      "examples_json": ["He abandoned the plan."],
      "is_syllabus": 1,
      "updated_at": "2026-05-15 19:00:00"
    }
  ],
  "request_id": "req_20260515_000067"
}
```

失败返回示例
```json
{
  "code": 40301,
  "message": "无权限访问词库列表",
  "data": [],
  "request_id": "req_20260515_000068"
}
```

### 35. `POST /admin/vocab/import`
说明：导入词库

请求参数示例
```json
{
  "body": {}
}
```

成功返回示例
```json
{
  "code": 0,
  "message": "success",
  "data": [
    {
      "id": 3002,
      "word": "ability",
      "phrase": "",
      "phonetic": "/əˈbɪləti/",
      "meaning_json": ["能力"],
      "pos": "noun",
      "exam_freq_total": 25,
      "collocations_json": ["have the ability to do sth"],
      "derivatives_json": [],
      "examples_json": ["He has the ability to solve the problem."],
      "is_syllabus": 1,
      "updated_at": "2026-05-15 21:15:00"
    }
  ],
  "request_id": "req_20260515_000069"
}
```

失败返回示例
```json
{
  "code": 40901,
  "message": "词库导入失败",
  "data": [],
  "request_id": "req_20260515_000070"
}
```

### 36. `PUT /admin/vocab/{id}`
说明：编辑词条

请求参数示例
```json
{
  "path": {
    "id": 3001
  },
  "body": {
    "word": "abandon",
    "phrase": "",
    "phonetic": "/əˈbændən/",
    "meaning_json": ["放弃", "抛弃"],
    "pos": "verb",
    "exam_freq_total": 12,
    "collocations_json": ["abandon doing sth"],
    "derivatives_json": ["abandoned", "abandonment"],
    "examples_json": ["He abandoned the plan."],
    "is_syllabus": 1
  }
}
```

成功返回示例
```json
{
  "code": 0,
  "message": "success",
  "data": {
    "id": 3001,
    "word": "abandon",
    "phrase": "",
    "phonetic": "/əˈbændən/",
    "meaning_json": ["放弃", "抛弃"],
    "pos": "verb",
    "exam_freq_total": 12,
    "collocations_json": ["abandon doing sth"],
    "derivatives_json": ["abandoned", "abandonment"],
    "examples_json": ["He abandoned the plan."],
    "is_syllabus": 1,
    "updated_at": "2026-05-15 21:16:00"
  },
  "request_id": "req_20260515_000071"
}
```

失败返回示例
```json
{
  "code": 40401,
  "message": "词条不存在",
  "data": {},
  "request_id": "req_20260515_000072"
}
```

### 37. `GET /admin/plans`
说明：套餐列表

请求参数示例
```json
{
  "query": {}
}
```

成功返回示例
```json
{
  "code": 0,
  "message": "success",
  "data": [
    {
      "id": 1,
      "name": "包月会员",
      "price": "19.90",
      "duration_days": 30,
      "quota_rule": "unlimited",
      "status": "active",
      "created_at": "2026-05-15 18:00:00",
      "updated_at": "2026-05-15 18:00:00"
    }
  ],
  "request_id": "req_20260515_000073"
}
```

失败返回示例
```json
{
  "code": 40301,
  "message": "无权限访问套餐列表",
  "data": [],
  "request_id": "req_20260515_000074"
}
```

### 38. `PUT /admin/plans/{id}`
说明：编辑套餐

请求参数示例
```json
{
  "path": {
    "id": 1
  },
  "body": {
    "name": "包月会员",
    "price": "19.90",
    "duration_days": 30,
    "quota_rule": "unlimited",
    "status": "active"
  }
}
```

成功返回示例
```json
{
  "code": 0,
  "message": "success",
  "data": {
    "id": 1,
    "name": "包月会员",
    "price": "19.90",
    "duration_days": 30,
    "quota_rule": "unlimited",
    "status": "active",
    "created_at": "2026-05-15 18:00:00",
    "updated_at": "2026-05-15 21:18:00"
  },
  "request_id": "req_20260515_000075"
}
```

失败返回示例
```json
{
  "code": 40301,
  "message": "无权限编辑套餐",
  "data": {},
  "request_id": "req_20260515_000076"
}
```

### 39. `GET /admin/announcements`
说明：公告列表

请求参数示例
```json
{
  "query": {}
}
```

成功返回示例
```json
{
  "code": 0,
  "message": "success",
  "data": [
    {
      "id": 1,
      "title": "欢迎使用",
      "content": "五个题型已开放。",
      "status": "published",
      "start_at": "2026-05-15 00:00:00",
      "end_at": "2026-06-15 23:59:59",
      "created_at": "2026-05-15 18:00:00",
      "updated_at": "2026-05-15 18:00:00"
    }
  ],
  "request_id": "req_20260515_000077"
}
```

失败返回示例
```json
{
  "code": 40301,
  "message": "无权限访问公告列表",
  "data": [],
  "request_id": "req_20260515_000078"
}
```

### 40. `PUT /admin/announcements/{id}`
说明：编辑公告

请求参数示例
```json
{
  "path": {
    "id": 1
  },
  "body": {
    "title": "欢迎使用",
    "content": "五个题型已开放。",
    "status": "published",
    "start_at": "2026-05-15 00:00:00",
    "end_at": "2026-06-15 23:59:59"
  }
}
```

成功返回示例
```json
{
  "code": 0,
  "message": "success",
  "data": {
    "id": 1,
    "title": "欢迎使用",
    "content": "五个题型已开放。",
    "status": "published",
    "start_at": "2026-05-15 00:00:00",
    "end_at": "2026-06-15 23:59:59",
    "created_at": "2026-05-15 18:00:00",
    "updated_at": "2026-05-15 21:20:00"
  },
  "request_id": "req_20260515_000079"
}
```

失败返回示例
```json
{
  "code": 40401,
  "message": "公告不存在",
  "data": {},
  "request_id": "req_20260515_000080"
}
```

### 41. `GET /admin/config`
说明：获取系统配置

请求参数示例
```json
{
  "query": {}
}
```

成功返回示例
```json
{
  "code": 0,
  "message": "success",
  "data": [
    {
      "id": 1,
      "config_key": "trial_total",
      "config_value": "3",
      "remark": "游客总试用次数",
      "created_at": "2026-05-15 18:00:00",
      "updated_at": "2026-05-15 18:00:00"
    }
  ],
  "request_id": "req_20260515_000081"
}
```

失败返回示例
```json
{
  "code": 40301,
  "message": "无权限访问系统配置",
  "data": [],
  "request_id": "req_20260515_000082"
}
```

### 42. `PUT /admin/config`
说明：编辑系统配置

请求参数示例
```json
{
  "body": {
    "sys_config": [
      {
        "id": 1,
        "config_key": "trial_total",
        "config_value": "3",
        "remark": "游客总试用次数"
      }
    ]
  }
}
```

成功返回示例
```json
{
  "code": 0,
  "message": "success",
  "data": [
    {
      "id": 1,
      "config_key": "trial_total",
      "config_value": "3",
      "remark": "游客总试用次数",
      "created_at": "2026-05-15 18:00:00",
      "updated_at": "2026-05-15 21:22:00"
    }
  ],
  "request_id": "req_20260515_000083"
}
```

失败返回示例
```json
{
  "code": 40301,
  "message": "无权限编辑系统配置",
  "data": [],
  "request_id": "req_20260515_000084"
}
```

### 43. `GET /admin/roles`
说明：角色列表

请求参数示例
```json
{
  "query": {}
}
```

成功返回示例
```json
{
  "code": 0,
  "message": "success",
  "data": [
    {
      "id": 8001,
      "role_name": "super_admin",
      "permissions_json": ["all"],
      "status": "active",
      "created_at": "2026-05-15 18:00:00",
      "updated_at": "2026-05-15 18:00:00"
    }
  ],
  "request_id": "req_20260515_000085"
}
```

失败返回示例
```json
{
  "code": 40301,
  "message": "无权限访问角色列表",
  "data": [],
  "request_id": "req_20260515_000086"
}
```

### 44. `PUT /admin/roles/{id}`
说明：编辑角色权限

请求参数示例
```json
{
  "path": {
    "id": 8001
  },
  "body": {
    "role_name": "super_admin",
    "permissions_json": ["all"],
    "status": "active"
  }
}
```

成功返回示例
```json
{
  "code": 0,
  "message": "success",
  "data": {
    "id": 8001,
    "role_name": "super_admin",
    "permissions_json": ["all"],
    "status": "active",
    "created_at": "2026-05-15 18:00:00",
    "updated_at": "2026-05-15 21:24:00"
  },
  "request_id": "req_20260515_000087"
}
```

失败返回示例
```json
{
  "code": 40301,
  "message": "无权限编辑角色权限",
  "data": {},
  "request_id": "req_20260515_000088"
}
```

### 45. `GET /admin/op-logs`
说明：获取操作日志

请求参数示例
```json
{
  "query": {}
}
```

成功返回示例
```json
{
  "code": 0,
  "message": "success",
  "data": [
    {
      "id": 9001,
      "admin_user_id": 7001,
      "action": "grant_member",
      "target_type": "app_user",
      "target_id": 2001,
      "detail_json": {
        "start_at": "2026-05-15 21:05:00",
        "expire_at": "2026-06-14 21:05:00"
      },
      "created_at": "2026-05-15 21:05:00",
      "updated_at": "2026-05-15 21:05:00"
    }
  ],
  "request_id": "req_20260515_000089"
}
```

失败返回示例
```json
{
  "code": 40301,
  "message": "无权限访问操作日志",
  "data": [],
  "request_id": "req_20260515_000090"
}
```

---

## 三、建议新增字段
以下字段未混入正式示例，仅作为后续技术落地建议：

1. 登录接口：
- `access_token`
- `refresh_token`
- `expires_in`

2. 导出接口：
- `file_url`
- `file_key`

3. 会员下单接口：
- `order_no`
- `pay_payload`

4. 列表接口：
- `page`
- `page_size`
- `total`

5. 数据看板接口：
- `analysis_complete_rate`
- `average_waiting_time_ms`
- `member_conversion_rate`

6. 上传图片接口：
- `upload_batch_no`
- `storage_key`

7. Prompt 发布链路：
- `published_at`

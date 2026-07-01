# Yudao 后续开发、调试、维护 AI 提示词文档

> 适用项目：yudao-vue-pro / ruoyi-vue-pro
> 推荐配合：`yudao-project` Skill、`项目手册阅读摘要.md`、`docs阅读文档.md`、`Skill导入说明.md`
> 用途：在后续对话中快速约束 AI 的阅读路径、实现边界、调试方法和维护策略。

## 1. 通用上下文提示词

### 1.1 项目理解提示词

```text
请使用 yudao-project Skill 理解当前项目。

请先阅读以下上下文文档：
- 项目手册阅读摘要.md
- docs阅读文档.md
- Skill导入说明.md

然后按以下顺序分析：
1. 判断本次任务属于哪个模块或哪些模块。
2. 阅读 docs/{module}/README.md，确认模块职责、API 索引、依赖关系。
3. 阅读 docs/{module}/data-model.md，确认数据表、字段、状态和关联关系。
4. 阅读 docs/{module}/api-{domain}.md，确认接口路径、权限、参数、返回值和业务流程。
5. 阅读 docs/{module}/pitfalls.md，确认易错点、事务、权限、多租户、并发和状态约束。
6. 再阅读源码中同模块相似功能，复用现有命名、分层、注解、权限和错误码风格。

输出时请先给出模块判断和关键依据，再给出实施方案或代码修改结果。
```

### 1.2 模块定位提示词

```text
请基于 yudao-project Skill 和 docs/README.md，判断以下需求应该放在哪个模块：

需求：{填写业务需求}

请输出：
1. 推荐模块。
2. 是否涉及跨模块调用。
3. 应阅读的 docs 文件清单。
4. 应参考的源码目录。
5. 需要注意的权限、多租户、数据权限、状态流转或事务风险。
6. 如果模块归属不唯一，请给出候选方案和选择建议。
```

### 1.3 修改前约束提示词

```text
在修改代码前，请遵守以下约束：

1. 必须先阅读目标模块现有相似实现，不要凭空设计。
2. 只做本任务直接需要的改动，不做无关重构。
3. 后端遵循 yudao 项目分层：controller、service、dal、dataobject、vo、convert、enums、api。
4. 接口返回统一使用 CommonResult，分页统一使用 PageResult。
5. 权限标识遵循 {module}:{feature}:{operation}。
6. Mapper 优先使用 BaseMapperX 和 LambdaQueryWrapperX。
7. DO 使用 BaseDO 或 TenantBaseDO，不重复定义审计字段、deleted、tenantId。
8. 涉及多租户、数据权限、状态机、金额、库存、支付回调、工作流时，必须先读 pitfalls.md。
9. SQL 变更应新增变更脚本，不随意修改历史脚本。
10. 修改完成后说明变更文件、核心逻辑和验证建议。
```

## 2. 后续开发维度提示词

### 2.1 新增 CRUD 功能

```text
请使用 yudao-project Skill，为以下需求设计并实现 CRUD 功能：

模块：{module}
功能名称：{feature}
业务说明：{description}
字段清单：{fields}
是否多租户：{yes/no/不确定}
是否需要导入导出：{yes/no}
是否需要批量删除：{yes/no}
是否需要状态流转：{yes/no}
是否需要前端页面：{yes/no}

请先执行：
1. 阅读 docs/{module}/README.md。
2. 阅读 docs/{module}/data-model.md。
3. 阅读 docs/{module}/pitfalls.md。
4. 搜索同模块相似 CRUD 实现。

然后输出并执行：
1. 数据库表设计或变更脚本。
2. DO、Mapper、Service、Controller、VO、Convert、错误码、权限 SQL 的文件清单。
3. 后端代码实现。
4. 如需要前端，按当前前端项目风格补充 API、页面、路由或菜单。
5. 修改完成后给出验证方式。

要求：严格复用项目既有命名、包路径、权限、错误码、分页、导入导出和多租户规范。
```

### 2.2 扩展现有模块功能

```text
请使用 yudao-project Skill，扩展现有模块功能：

模块：{module}
现有功能：{existing_feature}
扩展需求：{new_requirement}

请先阅读：
- docs/{module}/README.md
- docs/{module}/api-{domain}.md
- docs/{module}/data-model.md
- docs/{module}/pitfalls.md

请再搜索源码中与 {existing_feature} 相关的 Controller、Service、Mapper、DO、VO、枚举、错误码和权限 SQL。

请输出：
1. 当前实现链路说明。
2. 需要修改的文件清单。
3. 是否影响接口、数据库、前端、权限、菜单、字典、缓存、消息或定时任务。
4. 最小变更方案。
5. 代码修改。
6. 验证建议。

要求：不改变无关接口契约，不做跨模块重构，不引入不必要抽象。
```

### 2.3 新增模块

```text
请使用 yudao-project Skill，评估并设计一个新模块：

模块名称：{module_name}
业务背景：{business_context}
核心功能：{features}
是否独立部署或可插拔：{yes/no/不确定}
涉及模块依赖：{dependencies}

请先判断是否真的需要新增模块：
1. 如果适合放入现有模块，请说明推荐模块和理由。
2. 如果适合新增模块，请继续设计。

新增模块设计请输出：
1. 模块边界和职责。
2. 与 system、infra、pay、member、mall、crm、erp、bpm 等模块的依赖关系。
3. 包结构和 Maven 模块结构建议。
4. 领域模型、聚合根、实体和值对象。
5. 数据库表设计原则和表清单。
6. API 分组和权限命名。
7. 错误码段建议。
8. 菜单和按钮权限设计。
9. 开发步骤和验证建议。

要求：简单 CRUD 或配置类功能优先放入现有模块，不要过度拆模块。
```

### 2.4 设计数据库表

```text
请使用 yudao-project Skill，为以下业务设计数据库表：

模块：{module}
业务对象：{entity}
业务说明：{description}
字段需求：{fields}
唯一性要求：{unique_constraints}
查询条件：{query_conditions}
是否多租户：{yes/no/不确定}
是否软删除：默认遵循项目规范

请先阅读：
- docs/{module}/data-model.md
- skills/design/db-designer.yaml 的设计约束或 yudao-project Skill 中的数据库规范

请输出：
1. 表名和设计理由。
2. 字段清单、类型、默认值、注释。
3. 主键、唯一索引、普通索引。
4. 多租户字段和软删除设计。
5. 与现有表的关系。
6. MySQL SQL 脚本。
7. 对应 DO 类型映射建议。

要求：表名小写下划线，字段和表必须有 COMMENT，审计字段遵循项目现有风格。
```

### 2.5 设计或审查 API

```text
请使用 yudao-project Skill，设计或审查以下 API：

模块：{module}
功能：{feature}
接口目标：{api_goal}
调用端：管理后台 / App / 内部模块 / 第三方回调

请先阅读：
- docs/{module}/README.md
- docs/{module}/api-{domain}.md
- docs/{module}/pitfalls.md

请输出：
1. URL 路径建议，遵循 /{module}/{feature}/{operation}。
2. HTTP 方法建议。
3. 请求 VO 和响应 VO 设计。
4. 权限标识。
5. Controller、Service、Mapper 分层职责。
6. 错误码设计。
7. 是否需要操作日志、访问日志、导出日志。
8. 多租户、数据权限、幂等、事务、状态流转注意事项。
9. 如是审查，请指出与项目规范不一致之处并给出修正建议。
```

### 2.6 前端页面开发

```text
请为 yudao 项目开发前端页面：

前端项目：Vue3 / Vben5 / Vue2 / Admin Uniapp / 不确定
模块：{module}
功能：{feature}
页面类型：列表 / 表单 / 详情 / 弹窗 / 导入导出 / 移动端
后端接口：{api_paths}

请先确认当前前端项目技术栈，并阅读对应项目手册：
- Vue3：项目手册/18.前端手册 Vue 3.x
- Vben5：项目手册/19.前端手册 Vben 5.x
- Vue2：项目手册/20.前端手册 Vue 2.x
- Admin Uniapp：项目手册/21.前端手册 Admin Uniapp

请再搜索现有相似页面，复用：
1. API 文件组织方式。
2. 页面目录结构。
3. 表格、表单、弹窗、字典、权限按钮写法。
4. 导入导出和状态标签写法。

请实现页面并说明：
1. 新增或修改的文件。
2. 路由或菜单配置。
3. 权限点。
4. 联调和验证方式。
```

## 3. 调试排障维度提示词

### 3.1 通用 Bug 排查

```text
请帮我排查 yudao 项目中的 Bug：

现象：{bug_description}
报错信息：{error_message}
复现步骤：{steps}
相关模块：{module_or_unknown}
相关接口或页面：{api_or_page}

请按以下流程排查：
1. 先判断可能涉及的模块。
2. 阅读 docs/{module}/README.md、api-{domain}.md、data-model.md、pitfalls.md。
3. 搜索相关 Controller、Service、Mapper、DO、VO、枚举、配置。
4. 建立 2-3 个可能原因假设。
5. 逐个用代码证据验证或排除。
6. 找到根因后给出最小修复方案。
7. 修复后给出验证步骤。

要求：不要只根据报错猜测；必须结合源码、配置和文档定位根因。
```

### 3.2 后端接口异常排查

```text
请排查后端接口异常：

接口路径：{path}
HTTP 方法：{method}
请求参数：{params}
响应结果或错误：{response_or_error}
当前用户/租户/权限信息：{auth_context}

请检查：
1. Controller 是否存在对应路径和方法。
2. 权限标识是否匹配菜单/按钮权限。
3. 请求 VO 校验是否失败。
4. Service 业务校验是否抛出错误码。
5. Mapper 查询条件是否正确，是否受租户或数据权限影响。
6. 是否存在字典、枚举、状态机、逻辑删除导致的数据过滤。
7. 是否有事务、缓存、异步任务或消息消费影响。

请输出：
1. 调用链路。
2. 根因判断。
3. 修复方案。
4. 是否需要同步前端、权限 SQL、菜单、字典或配置。
```

### 3.3 数据权限 / 多租户问题排查

```text
请排查 yudao 项目的数据权限或多租户问题：

问题描述：{description}
用户：{user}
租户：{tenant}
角色/部门：{role_dept}
接口或 SQL：{api_or_sql}
预期数据：{expected}
实际数据：{actual}

请重点检查：
1. DO 是否继承 TenantBaseDO 或是否使用 @TenantIgnore。
2. 表中 tenant_id 是否正确写入。
3. 查询是否被租户拦截器过滤。
4. 是否启用了数据权限注解或数据权限规则。
5. 用户、部门、角色、岗位关系是否满足数据范围。
6. Mapper 自定义 SQL 是否遗漏 tenant_id、deleted 或数据权限条件。
7. 跨模块 API 调用是否传递了正确上下文。

请输出根因、影响范围、最小修复方案和验证 SQL/接口建议。
```

### 3.4 支付 / 回调 / 金额问题排查

```text
请排查支付模块问题：

问题类型：支付下单 / 支付回调 / 退款 / 转账 / 钱包 / 金额异常
现象：{description}
订单号：{order_no}
渠道：支付宝 / 微信 / 模拟支付 / 其他
回调内容：{notify_payload}
日志：{logs}

请先阅读：
- docs/pay/README.md
- docs/pay/api-order.md
- docs/pay/api-notify.md
- docs/pay/api-refund.md
- docs/pay/data-model.md
- docs/pay/pitfalls.md

请重点检查：
1. 金额单位和精度。
2. 支付渠道配置。
3. 回调验签。
4. 重复回调幂等处理。
5. 订单状态机。
6. 事务边界。
7. 通知与业务订单状态同步。
8. 多租户隔离。

请输出调用链路、根因、修复方案和回归验证方式。
```

### 3.5 库存 / 单据 / 状态机问题排查

```text
请排查库存、单据或状态机问题：

模块：mall / erp / mes / wms
业务对象：{entity}
单据编号：{no}
当前状态：{status}
预期状态或库存：{expected}
实际状态或库存：{actual}
相关操作：{operation}

请先阅读对应模块：
- docs/{module}/README.md
- docs/{module}/data-model.md
- docs/{module}/api-{domain}.md
- docs/{module}/pitfalls.md

请重点检查：
1. 单据状态流转是否合法。
2. 库存变更是否只能由规定动作触发。
3. 是否存在重复提交或并发扣减。
4. 主子表数据是否一致。
5. 事务是否覆盖单据和库存变更。
6. 是否存在逻辑删除、租户、仓库、批次、SKU 过滤问题。
7. 是否有异步任务或消息导致最终一致性延迟。

请输出根因、修复方案、数据修复建议和回归用例。
```

### 3.6 前端页面问题排查

```text
请排查 yudao 前端页面问题：

前端项目：Vue3 / Vben5 / Vue2 / Admin Uniapp / 不确定
页面路径：{page_path}
问题现象：{description}
浏览器错误：{console_error}
接口响应：{api_response}

请先确认前端项目技术栈，再检查：
1. 路由和菜单配置是否正确。
2. 页面权限点是否匹配后端权限。
3. API 文件路径、请求方法、参数是否正确。
4. 字典、枚举、状态标签是否正确加载。
5. 表单校验和字段映射是否与后端 VO 一致。
6. 分页、导出、导入、弹窗关闭刷新逻辑是否符合项目既有写法。
7. 是否存在环境变量或接口代理配置问题。

请输出问题定位、修复方案和验证步骤。
```

## 4. 维护治理维度提示词

### 4.1 代码审查

```text
请基于 yudao-project Skill 对以下改动做代码审查：

改动范围：{files_or_diff}
业务目的：{purpose}
目标模块：{module}

请重点审查：
1. 是否符合模块职责和分层规范。
2. 是否复用现有命名、包路径、注解、错误码和权限风格。
3. Controller 是否使用 CommonResult、PageResult、@Operation、@PreAuthorize。
4. Service 是否包含必要校验、事务和状态控制。
5. Mapper 是否使用 BaseMapperX、LambdaQueryWrapperX，查询是否考虑 tenant_id、deleted、数据权限。
6. DO、VO、Convert 是否符合项目规范。
7. SQL 是否有注释、索引、多租户、软删除和版本变更脚本。
8. 是否引入无关重构、过度抽象或破坏兼容。
9. 是否存在安全、权限、数据越权、并发、缓存一致性风险。

请按严重程度输出问题、原因和修改建议。
```

### 4.2 模块维护与影响分析

```text
请对以下 yudao 模块改动做维护影响分析：

模块：{module}
改动目标：{change_goal}
计划修改：{planned_changes}

请先阅读：
- docs/{module}/README.md
- docs/{module}/data-model.md
- docs/{module}/pitfalls.md

请输出：
1. 受影响的接口。
2. 受影响的数据表。
3. 受影响的前端页面。
4. 受影响的权限、菜单、字典、配置。
5. 受影响的跨模块调用。
6. 受影响的定时任务、消息队列、缓存或异步任务。
7. 数据迁移和兼容性风险。
8. 回归测试建议。
9. 是否建议拆分为多个小改动。
```

### 4.3 数据库变更维护

```text
请审查或设计 yudao 数据库变更：

模块：{module}
变更目标：{goal}
涉及表：{tables}
变更内容：{changes}

请检查：
1. 是否应新增 update 脚本，而不是修改历史 SQL。
2. 字段类型、默认值、NOT NULL、COMMENT 是否合理。
3. 是否需要 tenant_id、deleted、审计字段。
4. 是否需要唯一索引或普通索引。
5. 唯一索引是否考虑软删除 deleted。
6. 是否影响 DO、VO、Mapper、导入导出、前端表单。
7. 是否需要数据迁移 SQL。
8. 是否影响已有数据和线上兼容性。

请输出 SQL、影响范围和上线注意事项。
```

### 4.4 版本升级维护

```text
请帮我制定 yudao 项目版本升级维护方案：

当前版本：{current_version}
目标版本：{target_version}
涉及模块：{modules}

请先阅读：
- 项目手册/22.更新日志
- 项目手册/1.萌新必读/表结构变更（版本升级）
- 相关模块 docs/{module}/README.md、data-model.md、pitfalls.md

请输出：
1. 版本间主要功能变化。
2. 数据库变更清单。
3. 后端接口和配置变更。
4. 前端构建、路由、菜单、权限变化。
5. 第三方依赖、Maven、NPM、环境变量变化。
6. 需要备份的数据。
7. 升级步骤。
8. 回滚方案。
9. 升级后验证清单。
```

### 4.5 生产问题复盘

```text
请帮我对 yudao 生产问题做复盘：

问题时间：{time}
影响范围：{impact}
现象：{symptom}
根因初步判断：{initial_root_cause}
相关模块：{modules}
相关日志/接口/SQL：{evidence}

请输出：
1. 时间线。
2. 影响范围。
3. 根因分析。
4. 代码或配置层面的直接原因。
5. 流程、测试、监控或发布层面的间接原因。
6. 短期修复措施。
7. 长期治理措施。
8. 需要补充的监控、告警、日志、测试用例。
9. 后续负责人和检查项建议。

要求：区分事实、推测和待验证事项。
```

## 5. 组合场景提示词

### 5.1 从需求到落地开发

```text
请基于 yudao-project Skill，将以下需求从分析到实现完整落地：

需求：{requirement}

请按阶段执行：
1. 判断模块归属和业务边界。
2. 阅读对应 docs 和项目手册。
3. 分析现有相似实现。
4. 输出实现方案和文件清单。
5. 确认数据库、API、权限、前端、菜单、字典、错误码影响。
6. 实施最小代码改动。
7. 给出验证步骤和风险说明。

要求：每一步都基于当前项目实际代码和文档，不要引入无关架构或过度设计。
```

### 5.2 从报错到修复

```text
请基于 yudao-project Skill，从以下报错定位并修复问题：

报错：{error}
复现步骤：{steps}
相关上下文：{context}

请按阶段执行：
1. 判断涉及模块。
2. 阅读模块 docs 和 pitfalls。
3. 搜索报错关键词、接口路径、类名或 SQL。
4. 建立可能原因假设。
5. 用源码和配置验证根因。
6. 实施最小修复。
7. 给出回归验证步骤。

要求：不要重复尝试无效操作；如果证据不足，请列出需要补充的信息。
```

### 5.3 从维护目标到治理计划

```text
请基于 yudao-project Skill，为以下维护目标制定治理计划：

维护目标：{maintenance_goal}
涉及模块：{modules}
已知问题：{known_issues}

请输出：
1. 当前现状分析。
2. 风险和技术债清单。
3. 优先级排序。
4. 分阶段治理方案。
5. 每阶段涉及文件、接口、表和配置。
6. 回归验证策略。
7. 上线和回滚注意事项。

要求：优先小步改造，保持接口契约、权限标识、错误码和数据结构稳定。
```

## 6. 高风险场景专用提示词

### 6.1 多租户改造

```text
请评估以下功能的多租户改造风险：

模块：{module}
功能：{feature}
涉及表：{tables}
涉及接口：{apis}

请检查 tenant_id、TenantBaseDO、@TenantIgnore、Mapper 查询、唯一索引、历史数据迁移、跨模块 API 和数据权限影响。
请输出改造方案、风险点、SQL 变更、代码变更和验证清单。
```

### 6.2 工作流接入

```text
请为以下业务接入 yudao BPM 工作流：

业务模块：{module}
业务单据：{business_entity}
审批场景：{approval_scene}
状态字段：{status_field}

请先阅读 docs/bpm 和目标模块 docs。
请设计流程发起、审批回调、状态同步、权限控制、表单展示、消息通知和异常回滚方案。
要求保持业务状态和流程状态一致，并说明事务边界。
```

### 6.3 第三方平台接入

```text
请为 yudao 项目接入第三方平台：

模块：{module}
平台：{platform}
能力：{capability}
认证方式：{auth_method}
回调要求：{callback_requirement}

请优先判断是否适合使用工厂模式、策略模式或模板方法模式。
请参考 pay、mp、ai、iot、infra 等模块的同类实现。
请输出配置设计、客户端设计、接口设计、回调验签、幂等处理、错误码、日志和验证方案。
```

## 7. 使用建议

- 开发类任务优先使用“通用上下文提示词 + 对应开发提示词”。
- 调试类任务优先使用“通用 Bug 排查 + 具体问题提示词”。
- 维护类任务优先使用“模块维护与影响分析 + 代码审查/数据库变更/版本升级”。
- 不确定模块归属时先使用“模块定位提示词”。
- 涉及支付、库存、流程、权限、多租户、第三方回调时，必须要求 AI 先读对应 `pitfalls.md`。
- 涉及前端时必须先确认当前前端项目，不要混用 Vue3、Vben5、Vue2、Uniapp 写法。
- 提示词中 `{module}`、`{feature}`、`{domain}`、`{requirement}` 等占位符应替换为实际任务内容。

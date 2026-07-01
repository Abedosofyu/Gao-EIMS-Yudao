# Skill 导入说明

> 来源目录：`skills/`
> Trae Skill：`.trae/skills/yudao-project/SKILL.md`
> 用途：说明当前项目 skills 知识库的导入状态和后续使用方式。

## 1. 原始 skills 目录结构

`skills` 是一套 YAML/Markdown 项目知识库，不是 Trae 原生 Skill 目录格式。

主要结构：

```text
skills/
├── index.yaml
├── design/
│   ├── api-designer.yaml
│   ├── crud-designer.yaml
│   ├── db-designer.yaml
│   └── entity-designer.yaml
├── modules/
│   ├── ai/
│   ├── bpm/
│   ├── crm/
│   ├── erp/
│   ├── im/
│   ├── infra/
│   ├── iot/
│   ├── mall/
│   ├── member/
│   ├── mes/
│   ├── mp/
│   ├── pay/
│   ├── report/
│   ├── system/
│   └── wms/
├── patterns/
│   ├── factory-pattern.yaml
│   ├── strategy-pattern.yaml
│   ├── template-method-pattern.yaml
│   └── index.yaml
├── templates/
│   ├── extraction-prompt.md
│   └── skill-template.yaml
└── usage/
    ├── entity-implementation.md
    ├── extend-module.md
    ├── index.md
    ├── new-module.md
    ├── pattern-usage.md
    ├── quick-start.md
    └── refactor-module.md
```

内容类型：

- `index.yaml`：总索引、模块清单、设计规范索引、使用样例自动引用机制。
- `design/*.yaml`：数据库、实体、API、CRUD 设计规范。
- `modules/*/skill-*.yaml`：各模块知识，包括 system、infra、pay、member、mall、crm、erp、bpm、ai、iot、mp、report、mes、wms、im。
- `patterns/*.yaml`：工厂模式、策略模式、模板方法模式。
- `usage/*.md`：快速上手、新增实体、扩展模块、新增模块、重构模块、模式应用。
- `templates/*`：Skill 模板与知识提取模板。

## 2. 当前导入状态

当前项目已存在并可用的 Trae Skill：

```text
.trae/skills/yudao-project/SKILL.md
```

该文件符合 Trae Skill 规范：

- 位于标准目录 `.trae/skills/yudao-project/`。
- 主文件名为 `SKILL.md`。
- 包含 frontmatter：`name` 和 `description`。
- 正文包含调用场景、项目模块地图、全局设计规范、CRUD 流程、设计模式、工作流、质量检查清单和原始资料索引。

结论：`skills` 已导入为综合 Skill：`yudao-project`。

## 3. 已整合内容

`yudao-project` 已整合：

- `skills/index.yaml`：模块索引、模块优先级、设计规范索引。
- `skills/design/*.yaml`：数据库设计、DO 实体设计、API 设计、CRUD 代码生成流程。
- `skills/modules/*/skill-*.yaml`：15 个模块知识。
- `skills/patterns/*.yaml`：工厂模式、策略模式、模板方法模式和组合使用指南。
- `skills/usage/*.md`：快速定位、新增实体、扩展模块、改造模块、新增模块、模式使用。
- `skills/templates/*`：模块 Skill 模板和知识提取框架。

## 4. 是否需要额外导入

当前不需要额外导入。

原因：

- Trae 已能识别 `yudao-project`。
- 该 Skill 已作为综合入口整合原始 `skills` 目录。
- 拆分多个 Skill 可能导致后续选择分散，当前更适合使用统一入口。

可选优化但非必要：

- `skills/index.yaml` 中部分进度统计可能仍按旧模块数记录，实际已有 15 个模块。
- 部分 `usage` 文档可能未显式列入 `mes`、`wms`、`im`，但综合 Skill 已覆盖这些模块。
- 若未来需要更细粒度，可拆为 `yudao-crud`、`yudao-modules`、`yudao-patterns`。

## 5. 后续触发场景

后续遇到以下任务时，应使用 `yudao-project` Skill：

- 新增模块、扩展模块、改造模块或重构业务逻辑。
- 判断某业务功能应放在哪个模块。
- 设计数据库表、SQL、索引、初始化数据或变更脚本。
- 根据需求或表结构生成 CRUD 代码。
- 生成或审查 DO、Mapper、Service、Controller、VO、错误码、权限 SQL。
- 设计或审查 REST API、权限标识、统一响应、导入导出接口。
- 应用工厂模式、策略模式、模板方法模式。
- 开发支付、短信、文件存储、AI 模型、IoT 协议等多实现扩展场景。
- 需要遵循项目既有分层、命名、多租户、权限、数据权限、错误码规范。

## 6. 推荐使用方式

后续开发任务建议这样描述：

```text
请使用 yudao-project Skill，先判断模块归属，再按项目规范实现……
```

或：

```text
请基于 yudao-project Skill，结合 docs/{module}/README.md、api 文档、data-model.md、pitfalls.md，完成……
```

推荐搭配：

- `yudao-project`：提供项目开发规范、模块地图、设计模式和 CRUD 约束。
- `docs/`：提供模块接口、数据模型和易错点。
- `项目手册/`：提供官方开发指南、部署、前端、工作流和业务模块使用说明。

## 7. 关键结论

- 原始 `skills/` 是项目知识库。
- `.trae/skills/yudao-project/SKILL.md` 是已导入的 Trae Skill。
- 当前无需额外导入即可使用。
- 后续涉及 yudao/ruoyi-vue-pro 开发、模块设计、CRUD 生成、API 设计、数据库设计、设计模式应用时，优先使用 `yudao-project`。

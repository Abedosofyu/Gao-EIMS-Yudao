# 高氏集团 EIMS

仓库名称：`Gao-EIMS-Yudao`

本仓库是基于 `yudao-vue-pro / ruoyi-vue-pro` 整理迁移的高氏集团 EIMS 实例项目。项目面向企业内部经营管理场景，整合系统管理、基础设施、会员、支付、流程、报表、商城、CRM、ERP、IoT、MES、WMS、公众号、IM 和 AI 等能力，作为高氏集团后续 EIMS 业务扩展、二次开发、调试维护和部署交付的基础代码库。

## 项目定位

高氏集团 EIMS 以 Yudao 后台能力为底座，保留完整后端 Maven 多模块工程、当前使用的 Vue3 管理端、数据库初始化脚本、项目手册和 AI 维护说明。迁移包已剔除依赖目录、编译产物、缓存、日志和本机 IDE 配置，适合直接推送到 GitHub 作为新的项目仓库。

## 技术栈

- 后端：Java、Spring Boot、Maven、MyBatis Plus、Spring Security、Redis、Quartz、Flowable/BPM 等
- 前端：Vue 3、Vite、TypeScript、Element Plus、Pinia、Vue Router、pnpm
- 数据库：MySQL，数据库脚本位于 `sql/mysql`
- 部署运维：Docker、Linux、Jenkins、Nginx/HTTPS 等参考 `项目手册` 与 `script`
- AI 维护：参考 `AI维护说明` 中的项目维护提示词、手册摘要和 Skill 导入说明

## 目录结构

```text
.
├── yudao-server                 # 后端启动服务
├── yudao-framework              # 通用框架与 starter
├── yudao-dependencies           # Maven 依赖版本管理
├── yudao-module-system          # 系统管理
├── yudao-module-infra           # 基础设施
├── yudao-module-member          # 会员中心
├── yudao-module-pay             # 支付中心
├── yudao-module-bpm             # 工作流 BPM
├── yudao-module-report          # 报表能力
├── yudao-module-mall            # 商城业务
├── yudao-module-crm             # 客户关系管理
├── yudao-module-erp             # ERP 业务
├── yudao-module-iot             # IoT 物联网
├── yudao-module-mes             # MES 生产制造
├── yudao-module-wms             # WMS 仓储管理
├── yudao-module-mp              # 公众号能力
├── yudao-module-im              # 即时通讯
├── yudao-module-ai              # AI 大模型能力
├── yudao-ui/yudao-ui-admin-vue3-master
│   └── 当前保留的 Vue3 管理端
├── sql/mysql                    # MySQL 数据库脚本
├── docs                         # 各模块开发说明
├── 项目手册                     # 原项目手册资料
├── AI维护说明                   # 后续 AI 协作维护资料
└── script                       # Docker、部署和辅助脚本
```

## 数据库

数据库脚本集中在 `sql/mysql`，包含：

- `ruoyi-vue-pro.sql`：基础项目 SQL
- `ruoyi-vue-pro-mall.sql`：商城相关 SQL
- `system`、`infra`、`member`、`pay`、`bpm`、`report`、`mp`、`mall`、`crm`、`erp`、`iot`、`mes`、`wms`、`ai` 等模块脚本
- `quartz.sql`：定时任务相关表

迁移包根目录还保留了数据库备份与补充脚本：

- `ruoyi-vue-pro-backup-before-fix.sql`
- `scan_questions.sql`

导入数据库前，请先根据目标环境确认 MySQL 版本、字符集、库名、账号权限和各模块启用范围。

## 后端启动

准备环境：

- JDK 17 或项目要求的兼容版本
- Maven 3.8+
- MySQL
- Redis

常用命令：

```bash
mvn clean package -DskipTests
```

本地开发时，重点检查：

- `yudao-server/src/main/resources/application.yaml`
- `yudao-server/src/main/resources/application-dev.yaml`
- `yudao-server/src/main/resources/application-local.yaml`

数据库、Redis、文件存储、短信、支付、AI 模型、IoT、消息队列等外部配置需要按实际环境调整。

## 前端启动

当前迁移包仅保留 Vue3 管理端：

```bash
cd yudao-ui/yudao-ui-admin-vue3-master
pnpm install
pnpm dev
```

构建命令请参考该目录下的 `package.json`，不同环境配置位于 `.env`、`.env.dev`、`.env.local`、`.env.prod`、`.env.stage`、`.env.test`。

## AI 维护说明

后续使用 AI 辅助开发、调试和维护时，优先阅读：

- `AI维护说明/Gao-EIMS-Yudao后续开发调试维护AI提示词.md`
- `AI维护说明/Gao-EIMS-Yudao项目手册阅读摘要.md`
- `AI维护说明/Skill导入说明.md`

推荐工作方式：

1. 先判断需求归属模块。
2. 阅读对应 `docs/{module}/README.md` 与 `项目手册`。
3. 搜索同模块已有实现，复用现有分层、命名、权限、错误码、分页、导入导出和多租户规范。
4. 涉及数据库变更时，同步补充 SQL、DO、Mapper、VO、Convert、权限、菜单、字典和前端页面。
5. 版本升级或生产问题排查时，优先做影响分析和回滚方案。

## 迁移包说明

本迁移包已保留项目运行和二次开发所需源码、配置、数据库脚本和文档，并剔除以下内容：

- `node_modules`
- `target`
- `dist`
- `build`
- `coverage`
- `logs`
- `.cache`
- `.vite`
- `.idea`
- `.vscode`
- 编译包、缓存、日志和临时文件

更详细的迁移说明见 `迁移说明.md`。

## 开发注意事项

- 不要混用多个前端版本写法，本仓库当前主前端为 Vue3 管理端。
- 新增后端功能遵循 Yudao 分层：`controller`、`service`、`dal`、`dataobject`、`vo`、`convert`、`enums`、`api`。
- 新增接口通常需要同步权限、菜单、前端路由、API 文件、字典和数据库脚本。
- 涉及多租户、数据权限、字段权限、数据脱敏时，必须优先参考现有模块和项目手册。
- 数据库表名使用小写下划线，字段和表需保留 `COMMENT`，审计字段遵循项目既有规范。

## License

本项目迁移自 Yudao/RuoYi-Vue-Pro 相关工程，原始许可信息见 `LICENSE`。高氏集团业务定制部分请按内部项目规范管理。

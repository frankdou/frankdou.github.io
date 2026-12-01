## Security Audit Workflow

### 需要安装 / 结合的 Skill

|Skill / 工具|用途|
|---|---|
|**Semgrep `code-security`**|代码安全漏洞、数据流、SAST|
|**Semgrep**|自动扫描 + 修复后复测|
|**Threat Modeling**|架构、信任边界、攻击面|
|**OWASP Secure Code Review**|人工审查基准|
|**Red Team Review**|从攻击者视角寻找攻击链|

---

# ① Security Recon

### 操作

让 Agent **只读项目，不修改代码**，先建立安全地图。

### Prompt

```text
请以资深 Application Security Engineer + DevSecOps Engineer 的身份，
对当前项目进行 Security Recon。

暂时不要修改任何代码。

分析：

1. 项目整体架构
2. 所有 API / Web / SSE / WebSocket / Worker / Cron 等入口
3. Authentication / Authorization
4. 用户输入和外部数据来源
5. 数据库 / Redis / 文件系统 / 第三方 API
6. 敏感数据和 Secrets
7. Docker / CI/CD / 部署配置
8. 第三方依赖
9. Trust Boundary
10. 潜在高风险模块

输出：

- Architecture Security Map
- Attack Surface
- Trust Boundaries
- Critical Assets
- Authentication / Authorization Flow
- Sensitive Data Flow
- High Risk Components
- 后续安全审查重点

不要修改任何文件。
```

### 作用

**先搞清楚“系统哪里可能被攻击”，而不是马上找代码漏洞。**

---

# ② Threat Modeling

### 操作

从攻击者角度建立威胁模型。

### Prompt

```text
基于 Security Recon 结果，对整个项目进行 Threat Modeling。

请从攻击者角度分析，而不是开发者角度。

重点考虑：

- 未登录攻击者
- 普通用户
- 低权限用户
- 恶意管理员
- 被盗账号
- 恶意第三方 API / Webhook
- 恶意文件
- 恶意输入
- 被污染的第三方依赖

重点检查：

- Authentication Bypass
- Authorization Bypass
- IDOR / BOLA
- Privilege Escalation
- SSRF
- SQL Injection
- Command Injection
- XSS
- CSRF
- Path Traversal
- File Upload
- Session / Token
- Secret Leakage
- Sensitive Data Exposure
- Rate Limit
- Race Condition
- Replay Attack
- Webhook Security
- Multi-tenant Data Isolation
- Business Logic Abuse

暂时不要修改代码。

输出 Critical / High / Medium / Low 风险清单。

每个问题包含：

- Attack Scenario
- Entry Point
- Vulnerable Component
- Impact
- Preconditions
- Risk Level
- 建议验证方式
```

### 作用

**回答“如果我是攻击者，我会怎么打这个系统”。**

---

# ③ SAST + Dependency Security Scan

### 操作

通过**Semgrep `code-security`** 进行安全扫描。

### Prompt

```text
现在执行项目的自动化 Security Scan。

使用 Semgrep / code-security Skill 对整个项目进行安全扫描。

重点检查：

- Injection
- XSS
- SSRF
- Path Traversal
- Command Injection
- SQL Injection
- Authentication
- Authorization
- Secrets
- Cryptography
- File Upload
- Race Condition
- Docker
- GitHub Actions / CI
- Infrastructure
- Dependency / Supply Chain

不要直接修改代码。

将扫描结果与之前的 Threat Model 对照。

去除明显误报，并按照：

Critical
High
Medium
Low

进行重新分类。

最终形成 Security Findings。
```

### 作用

**机器负责找“代码模式型漏洞”。**

---

# ④ AI Deep Security Review

最关键的一步。

### Prompt

```text
现在对项目进行一次 Deep Security Code Review。

不要只按照 OWASP Checklist 逐项检查。

结合：

1. Security Recon
2. Threat Model
3. Semgrep Findings
4. 项目实际业务逻辑

重点检查：

- 权限边界
- 用户之间的数据隔离
- 管理员权限
- API 权限
- IDOR / BOLA
- Token / Session
- 输入验证
- 文件处理
- 第三方 API
- Webhook
- 数据库访问
- Redis
- 日志
- 错误处理
- 敏感信息
- 并发
- Race Condition
- Business Logic

重点寻找“代码本身看起来正常，
但组合起来可能造成安全问题”的漏洞。

不要修改代码。

只输出确认存在或高度怀疑的问题。

每个问题：

- Severity
- Location
- Vulnerability
- Attack Scenario
- Impact
- Why Existing Protection Is Insufficient
- Recommended Fix
```

### 作用

**AI 开始负责机器规则不容易发现的业务逻辑漏洞。**

---

# ⑤ Red Team Review

### Prompt

```text
现在扮演 Red Team。

假设你已经获得一个普通用户账号，
并且只能通过正常 API / Web 接口与系统交互。

尝试寻找从低权限到高权限的攻击路径。

重点寻找：

普通用户
↓
越权
↓
读取其他用户数据
↓
获取敏感信息
↓
提升权限
↓
管理员功能
↓
服务器 / 数据库控制

重点检查：

- IDOR / BOLA
- Authorization Bypass
- Privilege Escalation
- SSRF
- File Upload
- Command Injection
- SQL Injection
- Token 攻击
- Session 攻击
- Race Condition
- Replay
- Rate Limit Bypass
- Business Logic Abuse

不要修改代码。

对于每条攻击路径输出：

攻击者身份
→ 入口
→ 攻击步骤
→ 利用漏洞
→ 权限变化
→ 最终影响

只报告有实际攻击可能的问题。
```

### 作用

**找“攻击链”，而不是孤立漏洞。**

---

# ⑥ 修复

到这里才允许 Agent 修改代码。

### Prompt

```text
基于已经确认的 Security Findings，
现在开始进行安全修复。

要求：

1. 只修复已经确认的问题
2. 不进行无关重构
3. 不改变正常业务行为
4. 优先修复 Critical / High
5. 保持现有 API 兼容性
6. 不通过简单关闭功能来规避问题
7. 不降低现有权限控制
8. 增加必要的测试

每修复一个问题：

- 说明 Root Cause
- 说明 Fix
- 增加 / 修改对应测试
- 说明是否可能产生 Breaking Change

完成后输出：

Security Fix Summary
```

### 作用

**控制修改范围，避免 Agent 借安全审查顺便“大重构”。**

---

# ⑦ Security Regression

最后必须重新审。

### Prompt

```text
现在对安全修复后的项目进行 Security Regression Review。

重新执行：

1. Semgrep Security Scan
2. Dependency Scan
3. 原 Security Findings 验证
4. Threat Model 验证
5. 关键权限流程验证
6. Red Team 攻击路径验证

重点确认：

- 原漏洞是否真正修复
- 是否产生新的漏洞
- 是否出现权限绕过
- 是否破坏正常业务
- 是否存在新的攻击路径

禁止修改代码。

最终输出：

Security Audit Result

- Fixed
- Partially Fixed
- Still Vulnerable
- False Positive
- New Finding

最后给出：

Critical / High / Medium / Low

剩余风险清单。
```

---

# 最终流程

```text
Security Audit
│
├─ ① Recon
│      ↓
├─ ② Threat Model
│      ↓
├─ ③ Semgrep / SAST
│      ↓
├─ ④ Deep Security Review
│      ↓
├─ ⑤ Red Team
│      ↓
├─ ⑥ Fix
│      ↓
└─ ⑦ Regression
```

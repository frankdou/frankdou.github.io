适用于 **Cursor / Antigravity + `code-simplification` + `grill-me`**。

核心目标：

> **减少项目中的概念、模块、状态、依赖和抽象，而不是单纯减少代码量。**

---

## 0. 建立 Git 基线

### 操作

```bash
git switch -c simplify/project-cleanup
git tag pre-simplification
```

---

## 1. 测试保护 + 架构地图

### 提示词

```text
分析当前项目的测试保护情况和整体架构。

只分析，不修改代码。

输出：

1. 核心模块及测试覆盖情况
2. 缺少测试保护的关键路径
3. 项目主要模块和依赖关系
4. State / Event / Lifecycle / Async 边界
5. Manager / Factory / Adapter / Provider / Wrapper 等抽象
6. 动态 import、reflection、plugin 等可能导致误判的机制

标记后续 Simplification 中需要特别谨慎的区域。
```

### 操作

无。

---

## 2. Project-wide Simplification Audit

### 提示词

```text
使用 code-simplification skill，对整个项目进行 Simplification Audit。

只分析，不修改代码。

重点寻找真正降低复杂度的问题：

- Dead Code
- 重复逻辑
- 重复状态
- 不必要 abstraction
- Manager / Wrapper / Factory / Provider / Adapter
- 单 implementation abstraction
- 单 consumer abstraction
- speculative design
- 不必要配置 / API / dependency
- 复杂 lifecycle
- 可以合并的模块

不要做代码风格优化。

每个问题提供：
- 文件和代码证据
- 当前设计
- 为什么增加复杂度
- 建议的简化方式
- 风险

分为：

P0：删除类，低风险
P1：结构简化，需要修改代码
P2：涉及 API / lifecycle / concurrency / 架构边界

不要修改文件。
```

### 操作

**人工快速确认 Audit 清单是否存在明显误判。**

---

## 3. P0：删除低风险复杂度

### 提示词

```text
处理刚才 Audit 中的 P0。

只处理高置信度、低风险的删除类问题。

每项执行：

1. 搜索 production consumer
2. 检查配置、测试、CI、动态引用
3. 删除
4. 运行相关测试
5. 检查 git diff

不要进行其他重构。

证据不足的项目跳过，并标记 NEEDS_MANUAL_REVIEW。
```

### 操作

```bash
git add -A
git commit -m "[tmp] P0: remove dead code and obsolete configuration"
git tag simplify-p0
```

---

## 4. P1：简化重复逻辑和过度抽象

### 提示词

```text
继续使用 code-simplification skill，处理 P1。

重点减少：

- 重复逻辑
- 重复状态
- Manager
- Wrapper
- Factory
- Provider
- Adapter
- Coordinator
- 单 implementation abstraction
- 单 consumer abstraction

对于重复逻辑，先确认语义和演化方向确实一致。

对于行为敏感的逻辑，先建立 Golden Master：
- typical inputs
- boundary values
- invalid values
- error cases

完成合并后运行 Golden Master 和现有测试。

不要为了消除重复而创建新的 abstraction。

不要修改 API、lifecycle、concurrency，除非明确属于 P2。

每完成一个逻辑单元都检查 diff 和测试。
```

### 操作

```bash
git add -A
git commit -m "[tmp] P1: simplify duplicated logic and abstractions"
git tag simplify-p1
```

---

## 5. Second Audit

### 提示词

```text
第一轮 Simplification 已完成。

再次使用 code-simplification skill 对整个项目进行 Audit。

只分析，不修改。

重点检查：

- 是否还有高价值 Simplification
- 是否只是把复杂度转移到了其他地方
- 是否产生新的 abstraction / wrapper
- 是否仍存在重复状态
- 是否仍存在重复逻辑
- 是否留下 obsolete code
- 是否产生新的 hidden coupling

只报告高置信度问题。

如果没有明显高价值问题，输出：
NO_HIGH_VALUE_SIMPLIFICATION_FOUND
```

### 操作

如果有新的 **P0/P1**，回到对应步骤处理。

没有则继续。

---

## 6. Grill-me 反向审查

### 提示词

```text
使用 grill-me 对本次 Simplification 进行反向审查。

不要继续重构。

只检查当前改动是否存在实际风险：

- production behavior
- API / backward compatibility
- lifecycle
- concurrency
- defensive code
- error behavior
- side effects
- hidden coupling
- 架构边界
- 复杂度是否只是转移

每个问题必须提供代码证据。

分类：

SAFE
NEEDS_ADJUSTMENT
ROLLBACK_RECOMMENDED

对于 ROLLBACK_RECOMMENDED：
指出具体 commit、文件和原因。

不要自行设计新的架构方案。
```

### 操作

```text
SAFE
→ 继续

NEEDS_ADJUSTMENT
→ Agent 修复，最后统一检查

ROLLBACK_RECOMMENDED
→ 人工判断是否回滚
```

---

## 7. 最终验证

### 提示词

```text
进行 Simplification 最终验证。

不要进行新的重构。

运行：

- Unit Test
- Integration Test
- E2E Test
- Lint
- Typecheck
- Build

检查：

- unused imports
- unused dependencies
- obsolete tests
- debug code
- obsolete configuration
- git diff

最后总结：

1. 删除了什么
2. 合并了什么
3. 简化了什么
4. 哪些问题保留
5. 测试结果
6. 是否存在行为变化
7. 是否建议合并
```

### 如果测试失败

```text
从 pre-simplification 到当前 HEAD 的 [tmp] commit 中，
使用 git bisect 定位第一个引入该失败的 commit。

输出：

- commit
- 文件
- 具体改动
- 失败原因

不要自行修改。
```

---

## 8. 最终 Squash

### 操作

```bash
git diff pre-simplification
```

确认最终 Diff 后：

```bash
git reset --soft pre-simplification
```

让 Agent 生成最终 Commit：

### 提示词

```text
根据本次 Simplification 的最终结果，生成：

1. Conventional Commit message
2. PR description

PR description 包含：
- 改动摘要
- 删除内容
- 简化内容
- 风险
- 测试结果

只描述实际完成的修改。
```

### 最终操作

```bash
git commit -m "refactor: simplify project architecture"
git diff pre-simplification
git status
```

确认无误后：

```bash
git push
```

---

# 最终简版流程

```text
Git Baseline
    ↓
Test + Architecture Map
    ↓
Project Audit
    ↓
P0 删除 → [tmp] commit
    ↓
P1 简化 → [tmp] commit
    ↓
Second Audit
    ↓
Grill-me
    ↓
Test / Build / Typecheck
    ↓
Final Diff Review
    ↓
Soft Reset
    ↓
Squash Commit
    ↓
Push
```

**实际执行时，真正需要人工介入的只有 3 个点：**

1. **Audit 后**：确认 AI 没有明显误判。
    
2. **Grill-me 出现高风险问题时**：人工决定是否回滚。
    
3. **最终 Squash 前**：看一次完整 Diff。
    

其他步骤基本可以交给 Agent 自动完成。
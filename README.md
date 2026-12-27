# pride7 的博客

分享有意思的软件、自己做的游戏，以及平时的学习笔记和随笔。

**在线访问：<https://pride7.github.io>** · [作品](https://pride7.github.io/projects/) · [归档](https://pride7.github.io/archive/) · [RSS](https://pride7.github.io/rss.xml)

## 本地运行

需要 [Node.js](https://nodejs.org) 和 [pnpm](https://pnpm.io)。

| 命令 | 作用 |
| --- | --- |
| `pnpm install` | 安装依赖 |
| `pnpm dev` | 本地预览，地址是 `http://localhost:4321` |
| `pnpm build` | 构建网站和搜索索引，输出到 `dist/` |
| `pnpm new-post <文件名>` | 在 `src/content/posts/` 新建一篇文章 |

搜索功能要先构建才能用，可以运行 `pnpm build`，再用 `pnpm preview` 查看。

推送到 `main` 分支后，GitHub Actions 会自动构建并发布。

## 写文章

文章放在 `src/content/posts/`，图片放在旁边的 `images/` 文件夹。每篇开头要有这几项信息：

```yaml
---
title: 文章标题
published: 2026-01-01
description: 一句话简介
tags: [Python]
category: 技术    # 学习、技术或随笔
draft: false      # 设为 true 就不会发布
---
```

## 常改的地方

| 内容 | 文件 |
| --- | --- |
| 站点标题、导航、头像、评论 | `src/config.ts` |
| 作品列表 | `src/data/projects.ts` |
| 关于页 | `src/content/spec/about.md` |
| 页面宽度、每页文章数 | `src/constants/constants.ts` |

## 致谢与许可

网站使用 [Astro](https://astro.build) 构建，基于 [saicaca](https://github.com/saicaca) 的 [Fuwari](https://github.com/saicaca/fuwari) 主题修改。

- 代码：[MIT](LICENSE)
- 文章：[CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)

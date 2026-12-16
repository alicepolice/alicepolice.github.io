# 个人主页

用 [Shirone](https://github.com/LyraVoid/Shirone) 主题（npm 包 `shirones`）搭的静态网站，推到 GitHub 后由 `.github/workflows/deploy.yml` 自动发布。

| 想改什么 | 改哪里 |
|---|---|
| 写文章 | `shirones/content/posts/<英文短名>/index.md`，图片放同一个文件夹；抄一篇现有的改最快 |
| 系列 | `shirones/content/series/<短名>.md`，文章里写 `series: <短名>` |
| 时间线 | `shirones/config/data/timeline.ts` |
| 项目 | `shirones/config/data/projects.ts`，`phase` 是状态：exploring / building / shipped |
| 关于 | `shirones/content/spec/about.md` |
| 名字、简介、头像 | `shirones/config/profileConfig.ts`，头像是 `public/avatar.jpg` |
| 标题、主题色 | `shirones/config/siteConfig.ts` |
| 导航、看板链接 | `shirones/config/navBarConfig.ts` |
| 打开关掉的页面 | `shirones/config/<名字>Config.ts` 里的 `enable` |

仓库是公开的：`draft: true` 的草稿和加密文章，原文在仓库里都看得到。

# 个人主页

用 [Shirone](https://github.com/LyraVoid/Shirone) 主题（npm 包 `shirones`）搭的静态网站，推到 GitHub 后由 `.github/workflows/deploy.yml` 自动发布到 https://alicepolice.github.io/ ，同一份构建结果也会放到 `built` 分支，https://because.wiki/ 的服务器每分钟来取一次。`built` 分支是自动生成的，不要手改。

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
| 留言（Giscus） | `shirones/config/commentConfig.ts`；留言存在本仓库的 Discussions 里，删改留言也在那里。某篇不要留言，就在文章开头写 `comment: false` |
| 访问量（Vercount） | `src/scripts/vercount.ts` 计数，`src/components/` 里两个文件负责显示。只在线上域名计数，本地预览显示 `--`；两个域名各算各的；换域名要改脚本里的 `PRODUCTION_HOSTS` |
| 打开关掉的页面 | `shirones/config/<名字>Config.ts` 里的 `enable` |

仓库是公开的：`draft: true` 的草稿和加密文章，原文在仓库里都看得到。

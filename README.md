# Pengran Chen — Portfolio

Pengran Chen（陈芃然）个人作品集网站。Next.js（App Router）+ TypeScript + Tailwind CSS v4，中英双语。

## 开发

```bash
npm install
npm run dev
```

打开 [http://localhost:3000](http://localhost:3000)。

提交前检查：

```bash
npm run lint
npm run build
```

## 项目结构

- `src/app/` — 页面路由：首页 `/`，装置 `/installations`，AI影像 `/ai-video`，实验影像 `/experimental-video`，游戏 `/games`，关于 `/about`
- `src/data/projects.ts` — 所有作品的数据源（双语文案、年份、工具、链接、详情区块）。新增作品时在这个数组里追加一条记录即可，无需改动页面结构
- `src/components/` — `Nav`、`Footer`、`ParticleField`（首页发光粒子）、`CustomCursor`、`ProjectEntry` / `ProjectMediaCard` / `ProjectDetail`（作品展示与展开详情）、`PageHeader`、`AboutContent`；`custom-details/` 里是 Patrol / Patrol 2 的定制详情版式
- `src/lib/` — 语言状态（`language.tsx`，含随语言切换的页面标题）、素材路径解析（`assets.ts` / `resolveProject.ts`，按 `public/images/<category>/<slug>/` 查找文件，找不到则渲染占位块）、视频嵌入等工具
- `public/images/<category>/<slug>/` — 每件作品的图片与动图素材，`cover.webp` 为封面；`public/resume.pdf` 为简历下载

## 素材约定

- 图片统一用 `.webp`。
- 循环动图用静音 `.mp4`（`autoPlay muted loop playsInline`），不要用 GIF——原 GIF 合计约 65MB，转码后约 1MB。每个 `.mp4` 需配一张同名 `.webp` 作为 poster（首帧），`ImageSlot` 会自动按同名规则取用。
- 作品详情里的素材只写裸文件名，路径由 `resolveProject` 按类别和 slug 解析。

## 部署

- 仓库：https://github.com/chenpr551/portfolio-website
- 线上地址：https://www.pengranchen.com （Vercel 域名 https://portfolio-website-five-lyart-90.vercel.app ）

已连接 Vercel Git 集成，推送到 `master` 分支会自动触发生产部署。

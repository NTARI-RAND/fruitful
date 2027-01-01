> 社区翻译（草稿）—— NTARI 政策 P2-002《全球多语言广播》。来源：README.md（英文原版，2026-12-31 快照）。本文件为机器辅助的社区草稿，依据 P2-002 §3.1 尚待区域维护者审校。根据 §2.2，核心技术规范仍以英文为准。
>
> 如发现译文有误，欢迎 fork 仓库并提交 Pull Request
> 来改进翻译：<https://github.com/NTARI-RAND/fruitful>。翻译修正与代码贡献同样宝贵，我们诚挚欢迎。

# Fruitful

Fruitful 是一个单一的 Next.js 应用。请从仓库根目录运行它。路由位于 `app/` 中，其中聊天位于 `app/chat/`。

挂牌表单支持显式保存的、仅存于浏览器本地的草稿。用法、隐私方面的限制以及检查，
参见[挂牌草稿](docs/listing-drafts.md)。

## 本地运行

使用 `npm ci` 安装依赖。要使用某个特定的后端，请在仓库根目录创建 `.env.local`，并在其中设置该后端的 API 基础 URL。

```dotenv
NEXT_PUBLIC_API_URL=http://localhost:5000
```

请使用您的后端的 API 基础地址，包括它所要求的任何路径前缀，末尾不带斜杠。
当该变量未设置时，共享 API 客户端与首页的挂牌信息请求会回退到 `http://localhost:5000`。

使用 `npm run dev` 启动开发服务器。对于生产环境，请在运行 `npm run build` 之前设置 `NEXT_PUBLIC_API_URL`。
构建会把该值嵌入浏览器包中，因此更改后端 URL 需要重新构建。

如果设置了 `NEXT_PUBLIC_API_KEY`，共享 API 客户端会把它作为 `X-API-Key` 请求头发送。
两个 `NEXT_PUBLIC_*` 值对浏览器用户都是可见的。请把特权密钥和其他机密保留在服务器上。

## 聊天浏览器测试

在全新的检出上运行聊天导航测试之前，请先安装 Playwright 的 Chromium 浏览器。

```sh
npm ci
npx playwright install chromium
npm run test:chat
```

## 市场可用性

失败的挂牌信息请求会显示错误和重试操作，而不是演示库存。
行为、验证命令和集成范围，参见[市场加载与恢复](docs/marketplace-loading.md)。

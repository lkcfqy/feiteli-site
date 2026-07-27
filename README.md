# FEITELI 外贸官网

面向海外经销商、健身房项目采购和自有品牌客户的英文 B2B 官网。当前版本包含产品筛选、OEM 说明、WhatsApp 询盘、联系二维码、移动端适配和搜索/社交分享元数据。

## 资料范围

- 仅使用 FEITELI 当前产品资料。
- 不包含贝克威尔产品、品牌或图片。
- 不展示任何第三方健身品牌名称和商标。
- 不公开底价、采购价、银行资料或 PI 信息。
- 网站产品图仅作可供产品与配置示意，具体材质、颜色、重量、包装和起订量须在报价时确认。

## 本地运行

需要 Node.js 22.13 或以上版本。

```powershell
npm install
npm run dev
```

浏览器打开 `http://localhost:3000`。如果 3000 端口被占用，终端会显示实际端口。

发布前检查：

```powershell
npm test
npm run lint
npm run deploy:dry
```

`deploy:dry` 只编译并检查 Cloudflare Worker，不会发布到线上。

## 需要经常修改的位置

- 产品和参数：`app/data/products.ts`
- WhatsApp、邮箱和联系人：`app/lib/contact.ts`
- 首页内容：`app/page.tsx`
- OEM 页面：`app/oem/page.tsx`
- 样式：`app/globals.css`
- FEITELI Logo：`public/brand/`
- 图片：`public/images/`

询盘表单不会保存客户数据。客户填写后点击按钮，网站会生成结构化内容并打开 WhatsApp，由客户确认后发送。

## 上传 GitHub

重要：只上传 `C:\lkc\ftl\feiteli-site` 这个目录。不要把上一级 `C:\lkc\ftl` 建成公开仓库，因为上一级包含价格表、PI 和其他内部资料。

在 PowerShell 中进入网站目录：

```powershell
cd C:\lkc\ftl\feiteli-site
git add .
git commit -m "Initial FEITELI website"
git branch -M main
git remote add origin https://github.com/你的用户名/你的仓库名.git
git push -u origin main
```

建议 GitHub 仓库命名为 `feiteli-website`，可设为 Private；Cloudflare 也能连接私有仓库。

## 从 GitHub 部署到 Cloudflare

这是一个由 vinext 构建、运行在 Cloudflare Workers 上的网站，不是单纯上传 HTML 文件。

1. 登录 Cloudflare，进入 **Workers & Pages**。
2. 选择创建应用并导入 GitHub 仓库。
3. 选择刚上传的 `feiteli-website` 仓库，生产分支选 `main`。
4. Root directory 保持 `/`。
5. Build command 填写 `npm run build`。
6. Deploy command 填写 `npm run deploy`。
7. 保存并开始第一次构建。
8. 部署成功后进入该 Worker 的 **Settings → Domains & Routes → Add → Custom domain**，绑定已购买的域名。

Cloudflare 每次检测到 `main` 分支的新提交后，会自动重新构建和部署。

如果 Cloudflare 构建环境提示 Node.js 版本过低，在构建变量中添加 `NODE_VERSION=24.18.0`。

## 技术栈

- Next.js / React
- vinext
- Cloudflare Workers + Static Assets
- TypeScript

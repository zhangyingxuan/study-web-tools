# 小鹿练习室

基于 Next.js 的可打印学习练习工具，包含汉字字帖、口算、英文书写、拼音练习和看拼音写汉字。



打开 http://localhost:3000。生产构建使用 ，再用  启动。

各练习页面提供独立标题和描述。部署到正式域名后，可根据实际域名补充 canonical、sitemap 和站点验证信息。

## 评论服务

首页接入 Artalk。Next.js 将 `/artalk/` 请求转发到同一服务器的 `http://127.0.0.1:8080/`；请确保 Artalk 在该地址运行，并将网站地址加入 Artalk 的信任域名。默认站点名为 `小鹿练习室`，如服务端站点名不同，请在构建前设置 `NEXT_PUBLIC_ARTALK_SITE` 与服务端一致。若 Next.js 和 Artalk 运行在不同容器中，需让 Next.js 容器能通过 `127.0.0.1:8080` 访问 Artalk，或调整 `next.config.ts` 中的代理地址。

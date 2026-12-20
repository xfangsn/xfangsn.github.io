# Xingli Fang · 个人学术主页

这是一个独立的 Jekyll 项目。正文、论文、经历和学术服务都由 Liquid 在构建时生成。浏览器端只用原生 CSS 和 JavaScript，无需 Node.js、数据库或 API 密钥。页底 Contact 区域沿用原站的 MapMyVisitors 访客地球仪。

## 本地预览

在这个目录运行以下命令。

```sh
bundle install
bundle exec jekyll serve --host 127.0.0.1 --port 4188
```

打开 <http://127.0.0.1:4188/>。修改 YAML、模板、样式后，刷新浏览器即可查看结果。修改 `_config.yml` 后需要重启服务。只需生成静态文件时，运行 `bundle exec jekyll build`。

本机已有 rbenv 和旧站使用的 Ruby 2.7.2，`.ruby-version` 沿用这个版本以便直接预览。已用 Bundler 2.1.4、github-pages 231 和 Jekyll 3.9.5 验证。新机器可以根据自己的 Ruby 环境调整版本并重新解析依赖。GitHub Pages 自带的 Jekyll 构建环境与本地环境分开。

## 更新内容

| 文件 | 内容 |
| --- | --- |
| [个人资料](_data/profile.yml) | 姓名、院校、简介、求职状态、邮箱与个人链接。首屏红色求职区使用 `availability`（标题）、`availability_details`（时间与岗位）和 `availability_topics`（研究方向）。删除标题可隐藏整个求职区。 |
| [动态](_data/news.yml) | 按最新在前添加，默认显示前 5 条。文本支持 Markdown。 |
| [经历](_data/experience.yml) | 实习与教育经历。机构图标放在 `assets/images/`。 |
| [论文](_data/publications.yml) | 默认显示全部论文，依次为 Conference、Workshop、Journal 和 Preprint，分类内按文件顺序排列。点击分类可单独查看，点击 All 恢复全部。`venue` 填会议、期刊或 workshop 全称，`venue_short` 填简称，可省略。`corresponding: [Long Li, Zaobao Liu]` 表示两位共同通讯作者，姓名须与 `authors` 中的写法一致。单人可写 `corresponding: [Jung-Eun Kim]`，无标记可省略。`type` 使用上述四种分类之一。配图可省略，文件放在 `assets/images/papers/`。 |
| [学术活动](_data/academic.yml) | 教学、审稿与奖项。 |
| [页面结构](index.html) | 首页区块顺序。导航在 `_layouts/default.html`，各区块模板在 `_includes/`。 |
| [样式](assets/css/site.css) | 页面配色、字体、响应式断点和日夜主题。 |

Selected 筛选暂时关闭，论文中的 `selected: true` 标记保留。要重新显示此选项，在 `_config.yml` 中将 `show_selected_publications` 改为 `true` 并重启 Jekyll。默认仍显示全部论文。

默认使用 **Follow system**，网页配色和钟楼插画随浏览器的浅色或深色外观即时切换。右上角的外观菜单可选择 **Light** 或 **Dark** 固定主题，选择 **Follow system** 即可恢复自动切换。浏览器会在本地记住手动选择。

关闭 JavaScript 后仍能阅读全部论文、动态与经历。为兼容旧链接，脚本保留了 `#about-me`、`#profession`、`#services` 和 `#award` 的跳转。

## 补充实习经历

在 `_data/experience.yml` 的 `industry` 下新增一项，或直接修改已有实习的 `note`。在 `note: |` 下面把正文缩进 6 个空格。空行分段，也可使用 Markdown 列表、加粗和链接。实习内容默认全部显示，长度增加时页面自动变高。以下仅为格式示例。

```yaml
industry:
  - name: 公司名称
    period: May – Aug 2027
    role: 职位名称
    team: 团队或项目名称
    note: |
      - 主要工作与个人贡献。
      - 实验结果或[公开项目链接](https://example.org/)。
```

`team` 和 `logo` 都是可选项。省略 `team` 即可隐藏团队或项目名称。如需显示图标，可在 `role` 同级加入 `logo: company.svg`，并将文件放在 `assets/images/`。

## 访客地球仪

`_data/profile.yml` 中的 `mapmyvisitors_id` 来自原站。移除该项即可关闭插件。`assets/css/site.css` 顶部的 `--globe-size` 控制地球仪直径，默认为 `112px`。修改后请刷新页面。

地球仪需要联网，访问页面时会加载 MapMyVisitors 的第三方脚本并请求访客数据。浏览器的跟踪保护或内容拦截器可能阻止显示。没有引入原站的其他统计脚本。

## 部署到 GitHub Pages

本仓库是 [Xingli Fang 的个人主页](https://xfangsn.github.io/)，发布源为 `master` 分支的根目录。将修改推送到 `origin/master` 会更新公开站点。请在推送前检查本地预览和待提交的文件。

- 在仓库根目录用 `JEKYLL_ENV=production bundle exec jekyll build --safe` 检查构建。`_site/` 由 Jekyll 自动生成，无需提交。
- [站点配置](_config.yml) 的 `repository` 为 `xfangsn/xfangsn.github.io`，`baseurl` 为空。
- 在 [GitHub Actions](https://github.com/xfangsn/xfangsn.github.io/actions) 查看发布进度。

参考 [GitHub 的 Jekyll 建站说明](https://docs.github.com/en/pages/setting-up-a-github-pages-site-with-jekyll/creating-a-github-pages-site-with-jekyll)和[发布来源配置](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)。

## 素材

- 简介、头像、经历、动态、机构标识及论文信息来自[原主页](https://xfangsn.github.io/)及其本地源码。英文介绍和动态做了精简，增加了已核对的 [GitHub 个人链接](https://github.com/xfangsn)。
- 论文图来自原站引用的论文页面和原项目图片，在新站中本地加载。图与标识的权利归原权利人。可点击配图放大，点击论文名查看原文。
- [校园插画来源与完整提示词](docs/illustrations.md)记录了日景、夜景的制作过程。
- [Inter](assets/fonts/license-inter.txt)、[Source Serif 4](assets/fonts/license-sourceserif4.txt)、[马善政毛笔楷书](assets/fonts/license-mashanzheng.txt)随附许可。中文字体仅包含“方星力”三个字。

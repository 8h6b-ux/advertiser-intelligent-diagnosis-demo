# 广告主侧智能诊断 Demo

纯静态交互 Demo，无需安装依赖。

## 在线体验

GitHub Pages：<https://8h6b-ux.github.io/advertiser-intelligent-diagnosis-demo/>

页面中的账户、投放和收益数据均为模拟数据，不代表真实客户表现或效果承诺。

## 本地运行

如需通过本地服务器访问，请在工作区根目录执行：

```bash
python3 -m http.server 4173
```

然后访问 `http://localhost:4173/ad-diagnosis-demo/`。也可以直接打开 `index.html` 使用。

## 已实现链路

- 机会总览与优先级解释
- 五维增长机会诊断
- 四层投放漏斗及损失原因联动
- 预算调整、关键词草稿、创意草稿、否词调整方案预览
- 二次确认、执行反馈和优化记录
- 模拟诊断报告导出
- 桌面端与移动端响应式布局

所有业务数字均为模拟数据，产品主链路不依赖竞争者数据。

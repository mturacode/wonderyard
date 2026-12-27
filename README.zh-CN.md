<p align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/banner-dark.svg"><img src="docs/banner-light.svg" alt="wonderyard" width="100%"></picture></p>

<p align="center"><a href="README.md">English</a></p>

一个小院，三个玩具，没人告诉孩子这是数学。你可以按孩子现在喜欢的东西自己做关卡，每一关都先由求解器试玩过。
<p align="center"><img src="docs/yard.png" alt="苹果树、跳过池塘的青蛙、坐在围棋盘上的猫" width="820"></p>


[打开小院](https://mturacode.github.io/wonderyard/)：手机可玩，不用注册，支持中文、英文、土耳其文，还能把题目读出来。

- **苹果排队**：把 12 个苹果摆得每行都满。遇到 13，怎么摆都不行，这就是质数。
- **扔青蛙**：真实重力。同样一扔，在月球和木星上完全不同。
- **猫咪棋子**：堵住最后一口气就抓到猫，也就是吃子棋，很多孩子学围棋的第一步。

**自己做一关**：在网页里动手做，或者让代理来做：

```sh
# Claude Code, 在对话里输入
/plugin marketplace add mturacode/wonderyard
/plugin install wonderyard@wonderyard

# Codex
codex plugin marketplace add mturacode/wonderyard
codex plugin add wonderyard@wonderyard
```

> 给一个喜欢恐龙的六岁孩子做一个小院。

写好的关卡会先被检查：青蛙每个星球试扔 1475 次，围棋会算遍白棋三步以内的所有应对。不能通关的关卡不会生成。

没有积分、倒计时和广告，进度只保存在浏览器里。

完整说明、测试方法和限制见 [English README](README.md)。MIT 许可。

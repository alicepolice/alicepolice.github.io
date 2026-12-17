---
title: "两个本地模型做恐怖游戏配乐，打平了"
published: 2026-12-17
description: "同一段描述，ACE-Step 1.5 和 Stable Audio 3 一共跑了 9 首，看能不能直接当探索 BGM。"
image: "./cover.webp"
tags: ["PS1 风格", "配乐", "ComfyUI", "音乐生成"]
category: 工作流
draft: false
---

想知道本地模型能不能给恐怖游戏做探索时的背景音乐，就用同一段描述跑了 9 首，每首 60 秒。能出素材，但没有一首能直接放进游戏里循环。

描述要的是：走音的合成器铺底、低沉的嗡鸣、零星的音乐盒和钢琴、远处的金属声、磁带底噪，**不要鼓**。

## 试听

**ACE-Step 1.5 XL Turbo，种子 2（6 分）**：没有鼓，声音干净，但同一段约 7 秒的旋律重复了 8 遍。

<audio controls preload="none" style="width:100%" src="/audio/bgm-ace-step-vs-stable-audio/ace-step-seed2.mp3"></audio>

**ACE-Step 1.5 XL Turbo，种子 1（3 分）**：13 秒起变成了 trap 鼓点，最跑偏的一首，音量也偏大。

<audio controls preload="none" style="width:100%" src="/audio/bgm-ace-step-vs-stable-audio/ace-step-seed1.mp3"></audio>

**Stable Audio 3 Medium，扩写，种子 0（6 分）**：要的声音都有，50 秒处冒出一段刺耳的上扬噪声。

<audio controls preload="none" style="width:100%" src="/audio/bgm-ace-step-vs-stable-audio/stable-audio-seed0.mp3"></audio>

**Stable Audio 3 Medium，扩写，种子 1（6 分）**：要的声音也都有，但多了闷鼓，50 秒处有一声尖啸。

<audio controls preload="none" style="width:100%" src="/audio/bgm-ace-step-vs-stable-audio/stable-audio-seed1.mp3"></audio>

![两首曲子的频谱图，上面一首有密集的鼓点竖线](./spectrogram.webp)

## 分数

| 版本 | 种子 | 分数 | 主要问题 |
| --- | --- | --- | --- |
| ACE-Step | 0 | 5 | 有鼓，55 秒突然切断 |
| ACE-Step | 1 | 3 | 整段 trap 鼓 |
| ACE-Step | 2 | 6 | 旋律太重复 |
| Stable Audio 3，扩写 | 0 | 6 | 结尾前有刺耳噪声 |
| Stable Audio 3，扩写 | 1 | 6 | 有闷鼓和尖啸 |
| Stable Audio 3，扩写 | 2 | 没评出来 | 有鼓，两次失真的撞击声 |
| Stable Audio 3，原话 | 0 | 4 | 预告片式重击，失真尖啸 |
| Stable Audio 3，原话 | 1 | 5 | 低音发浑 |
| Stable Audio 3，原话 | 2 | 5 | 开头结尾有吓人的重音 |

“扩写”是工作流自带的一步：先让一个小语言模型把描述改写一遍，再交给 Stable Audio 3。

## 结论

- **两个模型打平**，最高都是 6 分。
- **ACE-Step 更像在写一首歌**。失真少，但写了不要鼓，3 首里还是有 2 首加了鼓。
- **Stable Audio 3 氛围更足**，可惜爱加恐怖片预告那种上扬音效、重击和尖啸，拿来当探索音乐很出戏。
- **速度都不是问题**。模型加载好以后，一首只要几秒，可以多跑几个种子慢慢挑。

## 踩过的坑

- **ACE-Step 出纯音乐，歌词栏只写 `[Instrumental]`**，3 首都没有冒出人声。
- **扩写会丢要求**。这次它把“不要鼓”和“90 年代采样器音色”都删了，扩写的 3 首里有 2 首带鼓，直接用原话的 3 首都没有成套的鼓点。
- **负面提示词没用**。两个工作流的 CFG 都是 1，不想要的东西只能靠改描述或换种子。
- **结尾不能直接接回开头**。ACE-Step 每首最后都有 2 到 4 秒静音，Stable Audio 3 大多会淡出，要循环得自己剪。

## 还没做

- 多跑一些种子，再把描述改平稳一点
- 截中间一段，首尾交叉淡化做成循环
- 放进游戏场景里听

:::note
分数是让 Gemini 隐去模型名逐首听完打的，不是人耳评的，按“能不能直接当探索音乐循环”算，满分 10。每种设置只跑了 3 个种子，结论当方向看。
:::

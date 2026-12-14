---
title: "HRFlowNet: Hierarchical Reaction-Driven GFlowNet for Million-Scale Building-Block Libraries"
author: Kai Zhao, Haiyang Yu, Renjie Wang, Guodong Wu, Xinxin Su, Jiacai Yi, JunYuan Chen, Yidong Song, Yunxiang Zhao
date: "2026-12-07"
journal: Proceedings of the AAAI Conference on Artificial Intelligence (AAAI-27)
external_url: https://arxiv.org/abs/2612.10833
code_url: https://github.com/KaiZhao-bjut/HRFlowNet
doi: "10.48550/arXiv.2612.10833"
description: HRFlowNet is a hierarchical reaction-driven GFlowNet framework for synthesis-aware molecular generation over million-scale building-block libraries (~1.5M BBs and 71 reaction templates), coupling role-aware hierarchical action factorization with reaction-depth-aware reward shaping.
tags:
  - Molecular Generation
  - GFlowNet
  - Synthesizability
  - Drug Discovery
---

Limited synthetic accessibility remains a central bottleneck in deploying deep generative models for practical drug discovery. Reaction-driven Generative Flow Networks (GFlowNets) enforce explicit forward synthesis routes by assembling molecules from predefined reaction templates and purchasable building blocks (BBs), yet scaling to million-scale BB catalogs induces intractable flat action spaces that force existing methods to rely on random candidate subsampling.

Accepted at **AAAI-27** (extended preprint: [arXiv:2612.10833](https://arxiv.org/abs/2612.10833)), **HRFlowNet** introduces a reaction-aware hierarchical policy that factorizes action selection into *reaction*, *role-specific cluster*, and *leaf* decisions, enabling structured full-library sampling across **1,491,685 Enamine building blocks** and **71 reaction templates** (104 reaction roles partitioned into 10,042 feature clusters) without random BB subsampling. Coupled with a reaction-depth-aware reward that discourages unnecessarily long trajectories to balance target-property optimization with retrosynthetic recoverability, HRFlowNet improves macro-averaged Uni-Dock Vina scores by **0.66 kcal/mol** over RxnFlow across five LIT-PCBA protein targets while maintaining comparable or higher AiZynthFinder planning success and shorter planned retrosynthetic routes. Source code is available at [https://github.com/KaiZhao-bjut/HRFlowNet](https://github.com/KaiZhao-bjut/HRFlowNet).

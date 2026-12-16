---
permalink: /
title: ""
excerpt: ""
author_profile: true
redirect_from: 
  - /about/
  - /about.html
---

{% if site.google_scholar_stats_use_cdn %}
{% assign gsDataBaseUrl = "https://cdn.jsdelivr.net/gh/" | append: site.repository | append: "@" %}
{% else %}
{% assign gsDataBaseUrl = "https://raw.githubusercontent.com/" | append: site.repository | append: "/" %}
{% endif %}
{% assign url = gsDataBaseUrl | append: "google-scholar-stats/gs_data_shieldsio.json" %}

<span class='anchor' id='about-me'></span>

<!--
Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus ornare aliquet ipsum, ac tempus justo dapibus sit amet. Suspendisse condimentum, libero vel tempus mattis, risus risus vulputate libero, elementum fermentum mi neque vel nisl. Maecenas facilisis maximus dignissim. Curabitur mattis vulputate dui, tincidunt varius libero luctus eu. Mauris mauris nulla, scelerisque eget massa id, tincidunt congue felis. Sed convallis tempor ipsum rhoncus viverra. Pellentesque nulla orci, accumsan volutpat fringilla vitae, maximus sit amet tortor. Aliquam ultricies odio ut volutpat scelerisque. Donec nisl nisl, porttitor vitae pharetra quis, fringilla sed mi. Fusce pretium dolor ut aliquam consequat. Cras volutpat, tellus accumsan mattis molestie, nisl lacus tempus massa, nec malesuada tortor leo vel quam. Aliquam vel ex consectetur, vehicula leo nec, efficitur eros. Donec convallis non urna quis feugiat.

My research interest includes neural machine translation and computer vision. I have published more than 100 papers at the top international AI conferences with total <a href='https://scholar.google.com/citations?user=DhtAFkwAAAAJ'>google scholar citations <strong><span id='total_cit'>260000+</span></strong></a> (You can also use google scholar badge <a href='https://scholar.google.com/citations?user=DhtAFkwAAAAJ'><img src="https://img.shields.io/endpoint?url={{ url | url_encode }}&logo=Google%20Scholar&labelColor=f6f6f6&color=9cf&style=flat&label=citations"></a>).
-->

Hi! I'm Tianfu Li (李天夫), currently an algorithm researcher at Maniformer Team, AgiBot, where I work on improving robot policies through human egocentric data. I received my M.Phil. degree in Robotics and Autonomous Systems from The Hong Kong University of Science and Technology (Guangzhou), where I was supervised by [Prof. Haoang Li (李昊昂)](https://sites.google.com/view/haoangli/homepage) and [Prof. Lujia Wang (王鲁佳)](https://facultyprofiles.hkust-gz.edu.cn/faculty-personal-page/?id=353).

My research interests include World-Action Models (WAMs), Vision-Language-Action models (VLAs), and Vision-and-Language Navigation (VLN).

<!--
Beyond my academic research, I am an algorithm engineer intern at Knowin AI, where I work on developing advanced robotic manipulation algorithms, bridging the gap between high-level task understanding and low-level motor control. I am passionate about creating embodied agents that can seamlessly interact with humans and their surroundings through natural language instructions and visual perception.
-->

<!--
# 🔥 News
- *2022.02*: &nbsp;🎉🎉 Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus ornare aliquet ipsum, ac tempus justo dapibus sit amet. 
- *2022.02*: &nbsp;🎉🎉 Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus ornare aliquet ipsum, ac tempus justo dapibus sit amet. 
-->

# 📖 Educations

<div class="experience-entry">
  <!-- <div class="experience-logo"><span class="education-logo education-logo-hkust" role="img" aria-label="HKUST Guangzhou logo"></span></div> -->
  <div class="experience-text"><ul><li>M.Phil. in Robotics and Automation Systems, <strong><a href="https://www.hkust-gz.edu.cn/">The Hong Kong University of Science and Technology (Guangzhou)</a></strong>, Guangzhou, China, <em>Sept. 2024 - Oct. 2026</em></li></ul></div>
</div>

<div class="experience-entry">
  <!-- <div class="experience-logo"><span class="education-logo education-logo-scu" role="img" aria-label="Sichuan University logo"></span></div> -->
  <div class="experience-text"><ul><li>B.Eng. in Computer Science and Technology, <strong><a href="https://en.scu.edu.cn/">Sichuan University</a></strong>, Chengdu, China, <em>Sept. 2020 - Jun. 2024</em></li></ul></div>
</div>

# 💻 Experience

<div class="experience-entry">
  <!-- <div class="experience-logo"><img class="experience-logo-agibot" src="{{ '/images/company-logos/agibot.png' | relative_url }}" alt="AgiBot logo"></div> -->
  <div class="experience-text"><ul><li>Researcher, Ego-based VLA Pre/Mid-Training, <strong><a href="https://www.maniformer.ai/en">Maniformer Team</a>, <a href="https://www.agibot.com/">AgiBot 智元机器人</a></strong>, Shanghai, China, <em>Sept. 2026 - Present</em></li></ul></div>
</div>

<div class="experience-entry">
  <!-- <div class="experience-logo"><img class="experience-logo-roboscience" src="{{ '/images/company-logos/roboscience-bilingual.jpg' | relative_url }}" alt="RoboScience 机器科学 logo"></div> -->
  <div class="experience-text"><ul><li>Researcher (Intern), WAM Post-Training, <strong><a href="https://www.robosci.com/en/home-en/">RoboScience 机器科学</a></strong>, Shenzhen, China, <em>Apr. 2026 - Sept. 2026</em></li></ul></div>
</div>

<!--
- Algorithm Engineer for Robotic Manipulation, **[Knowin AI](https://knowinai.com/)**, Shenzhen, China, *Jan. 2026 - Apr. 2026*
-->

# 📝 Publications 

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">Preprint</div><img src='images/elastic-wam-overview.webp' alt="Elastic-WAM overview: adaptive spatiotemporal refinement for robot control" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

[Elastic-WAM: Adaptive Spatiotemporal Imagination for Efficient Robot Control](https://arxiv.org/abs/2611.14257)

Haitian Li<sup>*</sup>, **Tianfu Li<sup>*</sup>**, Xuxi Zhao, Zizheng Liu, et al.

<p class="paper-links"><a href="https://lihaitian.com/Elastic-WAM/">Project Page</a> <strong aria-hidden="true">|</strong> <a href="https://arxiv.org/abs/2611.14257">ArXiv Preprint</a></p>

- Introduced a unified field that decides when, how far, and where to refine imagined futures, improving robotic manipulation while reducing inference latency by 32.2% on RoboCasa-GR1.
</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">Preprint</div><img src='images/slip-vla-figures.webp' alt="SLIP-VLA Figures 1 and 2: overview and model pipeline" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

[SLIP-VLA: Single-Step Latent Imagination for Policy Learning in Vision-Language-Action Models](https://arxiv.org/abs/2609.33575)

**Tianfu Li<sup>*</sup>**, Haoxuan Xu<sup>*</sup>, Wenbo Chen<sup>*</sup>, Haitian Li, et al.

<p class="paper-links"><a href="https://haoxuanxu1024.github.io/SLIP_VLA/">Project Page</a> <strong aria-hidden="true">|</strong> <a href="https://arxiv.org/abs/2609.33575">ArXiv Preprint</a></p>

- Generates temporally dense future representations in a single 12 ms denoising step and shapes them for perception and control to enable efficient future-aware robot manipulation.
</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">Preprint</div><img src='images/mvg-wam-fig2.webp' alt="MVG-WAM Figure 2: multi-view geometry-aware model architecture" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

[MVG-WAM: Multiple View Geometry-Aware World-Action Modeling for Robotic Manipulation](https://arxiv.org/abs/2609.37793)

Wenbo Chen<sup>*</sup>, **Tianfu Li<sup>*</sup>**, Haoxuan Xu<sup>*</sup>, Zhihao Cao, et al.

<p class="paper-links"><a href="https://bobc-123.github.io/MVG-WAM/">Project Page</a> <strong aria-hidden="true">|</strong> <a href="https://arxiv.org/abs/2609.37793">ArXiv Preprint</a></p>

- Models cross-view geometry with an epipolar-constrained global state and view-specific features, improving multi-view robotic manipulation without inference-time depth decoding.
</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">NeurIPS</div><img src='images/irpo-fig2.webp' alt="IRPO Figure 2: hard-sample GRPO post-training framework for image restoration" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

[IRPO: Boosting Image Restoration via Post-training GRPO](https://arxiv.org/abs/2512.00814)

Haoxuan Xu<sup>*</sup>, Yi Liu<sup>*</sup>, **Tianfu Li**, Ruolin Shen, et al.

Conference on Neural Information Processing Systems (NeurIPS), 2026.

<p class="paper-links"><a href="https://github.com/HaoxuanXU1024/IRPO">Project Page</a> <strong aria-hidden="true">|</strong> <a href="https://arxiv.org/abs/2512.00814">ArXiv Preprint</a></p>

- Applies GRPO post-training to hard image restoration samples with fidelity and quality-aware rewards, improving AdaIR by 0.93 dB in-domain and 3.43 dB out-of-domain.
</div>
</div>

N.B.: <sup>*</sup> indicates equal contribution.

{% comment %}
<div class='paper-box'><div class='paper-box-image'><div><div class="badge">Preprint</div><img src='images/p3nav.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

[P<sup>3</sup>Nav: End-to-End Perception, Prediction and Planning for Vision-and-Language Navigation](http://arxiv.org/abs/2603.17459)

**ArXiv Preprint**

**Tianfu Li<sup>\*</sup>**, Wenbo Chen**<sup>\*</sup>**, Haoxuan Xu**<sup>\*</sup>**, et al.

<!--[**Project**](https://tli794.github.io/homepage/)--> <!--<strong><span class='show_paper_citations' data='DhtAFkwAAAAJ:ALROH1vI_8AC'></span></strong>-->
- Unified perception, prediction, and planning in a single VLN network, using intermediate modules to sharpen scene understanding and boost navigation accuracy.
</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">Preprint</div><img src='images/hcsg.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

[HCSG: Human-Centric Semantic-Geometric Reasoning for Vision-Language Navigation](https://arxiv.org/abs/2605.13321)

**ArXiv Preprint**

Haoxuan Xu**<sup>\*</sup>**, **Tianfu Li<sup>\*</sup>**, Wenbo Chen, et al.

<!--[**Project**](https://tli794.github.io/homepage/)--> <!--<strong><span class='show_paper_citations' data='DhtAFkwAAAAJ:ALROH1vI_8AC'></span></strong>-->
- Formulated human-aware VLN as a navigation problem that requires both semantic understanding of human activities and geometric foresight of human motion.
</div>
</div>

<!--
- [Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus ornare aliquet ipsum, ac tempus justo dapibus sit amet](https://github.com), A, B, C, **CVPR 2020**
-->

N.B.: **<sup>\*</sup>** indicates equal contribution.
{% endcomment %}

<!--
# 🔭 Projects 

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">Group Project</div><img src='images/servicerobot2.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

[Embodied AI-based Multi-terrain Service Robots with Dynamic SLAM and VLN](https://hkustgz-my.sharepoint.com/:v:/g/personal/tli794_connect_hkust-gz_edu_cn/IQDgJwFjAooCSo7sP3nDN0oJAW-Q2tHK82hu6SsTg-3mu2o?nav=eyJyZWZlcnJhbEluZm8iOnsicmVmZXJyYWxBcHAiOiJPbmVEcml2ZUZvckJ1c2luZXNzIiwicmVmZXJyYWxBcHBQbGF0Zm9ybSI6IldlYiIsInJlZmVycmFsTW9kZSI6InZpZXciLCJyZWZlcnJhbFZpZXciOiJNeUZpbGVzTGlua0NvcHkifX0&e=VJfYsC)

**Red Brid M.Phil. (RBM) Group Project**

- Proposed an embodied AI-based robotic system for autonomous daily service in dynamic indoor environments;
- Integrated semantic sence graphs with geometric maps;
- Devised object-oriented/language-guided navigation functions;
- Deployed this system on a real-world wheeled robot.
</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">Group Project</div><img src='images/coastalrobot.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

[Coastal Hydrological Monitoring Unmanned System](https://mp.weixin.qq.com/s/ZgVO-W9tWL1KAQG7vN-JXg)

**Red Brid Project**

- Participated in the development of the advanced “sea-land-air” collaborative unmanned monitoring system;
- Contributed to the VLN module for unmanned ground vehicles (UGV) serving as drone-delivery rovers.
</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">Individual Project</div><img src='images/gesturerobot.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

[Gesture Recognition for Robot Control under Optical Camera Communication Interference]()

**Bachelor’s Dissertation**

- Designed a style-transfer-based denoising pipeline using CycleGAN to isolate gesture data from noisy image matrices;
- Integrated Swin-Transformer to enhance spatial feature extraction and signal disentanglement;
- Deployed the model on ROS, with Qt-based visualization interface.
</div>
</div>

-->

# 🎖 Honors and Awards
- Third Prize in China Graduate AI Innovation Competition
- Postgraduate Studentship (PGS) Award from The Hong Kong University of Science and Technology (Guangzhou)
- Outstanding Bachelor’s Dissertation of Sichuan University 
- Outstanding Graduate of Sichuan University
- Outstanding Undergraduate of Sichuan University
- Comprehensive Scholarship from Sichuan University
- Individual Scholarship from Sichuan University
- Meritorious Winner in Mathematical Contest in Modeling by COMAP 

<div class="homepage-bottom-space" aria-hidden="true"></div>

<!--
# 💬 Invited Talks
- *2021.06*, Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus ornare aliquet ipsum, ac tempus justo dapibus sit amet. 
- *2021.03*, Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus ornare aliquet ipsum, ac tempus justo dapibus sit amet.  \| [\[video\]](https://github.com/)
-->

<!--
- Algorithm Engineer for Robotic Manipulation, **[Knowin AI](https://mp.weixin.qq.com/s/HTQM37HK87JvG75Ga801EA)**, Shenzhen, China, *Jan. 2026 - Apr. 2026*
-->

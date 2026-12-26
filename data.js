const siteData = {
  profile: {
    name: "Chengqi Shi",
    initials: "CS",
    avatarImage: "./asserts/avatar.jpg",
    title: "Undergraduate Student",
    affiliation: "Xi'an Jiaotong University",
    email: "cqshi@stu.xjtu.edu.cn",
    scholarUrl: "https://scholar.google.com/citations?user=kj8WqooAAAAJ&hl=zh-CN",
    githubUrl: "https://github.com/lnscq",
    cvUrl: "./asserts/CV.pdf",
    wechatQrImage: "./assets/wechat-qr.jpg",
    contacts: [
      {
        icon: "fa-building-columns",
        text: "Department of Computer Science, Xi'an Jiaotong University",
      },
      {
        icon: "fa-location-dot",
        text: "Xi'an / Shanghai, China",
      },
      {
        icon: "fa-envelope",
        text: "cqshi@stu.xjtu.edu.cn",
        href: "mailto:cqshi@stu.xjtu.edu.cn",
      },
    ],
  },
  about: {
    title: "About Me",
    paragraphs: [
      "I'm an undergraduate studying computer science at <strong>Xi'an Jiaotong University (XJTU)</strong>, where I entered the <strong>Young Gifted Class</strong> at age 15. I'm interested in <strong>embodied intelligence and humanoid robotics</strong>.",
      "I was a research intern at the <a href=\"https://www.cs.sjtu.edu.cn/en/\" target=\"_blank\" rel=\"noreferrer\"><strong>School of Computer Science, Shanghai Jiao Tong University</strong></a>. I'm currently an algorithm intern at <a href=\"https://www.limxdynamics.com/\" target=\"_blank\" rel=\"noreferrer\"><strong>LimX Dynamics</strong></a>. My current work focuses on whole-body manipulation for humanoid robots.",
      "In my free time, I enjoy climbing, frisbee, and playing guitar. If you'd like to talk research or explore a collaboration, feel free to <a href=\"./assets/wechat-qr.jpg\" data-wechat-trigger aria-haspopup=\"dialog\" aria-controls=\"wechat-contact\">reach out on WeChat</a>."
    ],
    notice:
      "I am currently seeking Fall 2029 Ph.D. opportunities. If my research interests align with yours, please feel free to contact me."
  },
  news: [
    {
      date: "2026/11",
      text: "Our team reached the finals of Robbyant's LingBot Embodied AI Challenge and won the <strong>Merit Award (14/1855)</strong> in the on-site hackathon! <a href=\"https://mp.weixin.qq.com/s/3J1SwdE0M-ByRtEfc3rlZg\" target=\"_blank\" rel=\"noreferrer\">Coverage by 新智元 (AI Era)</a>.",
    },
    {
      date: "2026/09",
      text: "Our <a href=\"https://arxiv.org/abs/2609.17210\" target=\"_blank\" rel=\"noreferrer\">FluxVLA Engine</a> technical report is out!",
    },
    {
      date: "2026/08",
      text: "Our team won National First Prize in the RoboCup Special Competition.",
    },
    {
      date: "2026/07",
      text: "Started a research internship at Shanghai Jiao Tong University.",
    },
    {
      date: "2026/04",
      text: "Updated my academic homepage and released a new project page.",
    },
  ],
  workExperience: [
    {
      institution: "LimX Dynamics",
      role: "Embodied Intelligence Algorithm Intern",
      period: "August 2026 - Present",
      logo: "./assets/limx-dynamics-light.png",
      darkLogo: "./assets/limx-dynamics.png",
      logoAlt: "LimX Dynamics logo",
      url: "https://www.limxdynamics.com/",
    },
    {
      institution: "Shanghai Jiao Tong University",
      role: "Research Intern, School of Computer Science",
      period: "February 2026 - December 2026",
      logo: "./asserts/sjtu.png",
      logoAlt: "Shanghai Jiao Tong University logo",
      url: "https://www.cs.sjtu.edu.cn/en/",
    },
  ],
  education: [
    {
      institution: "Xi'an Jiaotong University",
      role: "School of Computer Science and Technology",
      period: "September 2025 - Present",
      logo: "./asserts/xjtu.png",
      logoAlt: "Xi'an Jiaotong University logo",
      url: "http://www.cs.xjtu.edu.cn/",
    },
    {
      institution: "Xi'an Jiaotong University",
      role: "Young Gifted Class",
      period: "September 2023 - July 2025",
      logo: "./asserts/xjtu.png",
      logoAlt: "Xi'an Jiaotong University logo",
      url: "https://bjb.xjtu.edu.cn/info/1071/1237.htm",
    },
  ],
  publications: [
    {
      title: "EgoLoAF: Learning Humanoid Loco-Manipulation from Egocentric Demonstrations with Hand–Object Affordances",
      pageUrl: "https://arxiv.org/abs/2611.32260",
      image: "./assets/egoloaf-project-film.jpg",
      hoverImage: "./assets/egoloaf-project-film.gif",
      imageAlt: "EgoLoAF project film opening slide with the paper title, authors, and participating institutions",
      venue: "In Submission, 2026.11",
      authors: [
        { name: "Yiming Zeng*" },
        { name: "Jiangyuxuan Dai*" },
        { name: "Yuheng Na*" },
        { name: "TAN ZHU XUAN" },
        { name: "Zihan Lin" },
        { name: "Xinfang Qi" },
        { name: "Shijian Zhang" },
        { name: "Chengqi Shi", highlight: true },
        { name: "Yihan Kuang" },
        { name: "Zhide Zhong" },
        { name: "Junjie He" },
        { name: "Junfeng Li" },
        { name: "Zimu Han" },
        { name: "Naipeng Li", corresponding: true },
        { name: "Haoang Li", corresponding: true },
      ],
      summary:
        "Converts egocentric human demonstrations into humanoid training data and uses explicit hand–object affordances for VLA post-training, without wearable motion trackers or task-specific robot teleoperation demonstrations. Achieves near-teleoperation performance with 4.03× higher data-collection efficiency across four real-world tasks.",
      paperUrl: "https://arxiv.org/abs/2611.32260",
      projectUrl: "https://egoloaf.github.io/",
      videoUrl: "https://egoloaf.github.io/#film",
      bibtex: `@misc{zeng2026egoloaf,
  title   = {EgoLoAF: Learning Humanoid Loco-Manipulation from
             Egocentric Demonstrations with Hand--Object Affordances},
  author  = {Yiming Zeng and Jiangyuxuan Dai and Yuheng Na and
             {TAN ZHU XUAN} and Zihan Lin and Xinfang Qi and
             Shijian Zhang and Chengqi Shi and Yihan Kuang and
             Zhide Zhong and Junjie He and Junfeng Li and
             Zimu Han and Naipeng Li and Haoang Li},
  year    = {2026},
  url     = {https://arxiv.org/abs/2611.32260}
}`,
    },
    {
      title: "SP-HLM: Sparse-Pose-Driven Motion Generation and Whole-Body Control for Humanoid Loco-Manipulation",
      pageUrl: "https://arxiv.org/abs/2610.30044",
      image: "./assets/sp-hlm-cover.jpg",
      hoverImage: "./assets/sp-hlm-cover.gif",
      imageAlt: "SP-HLM project video title over a montage of simulated and real humanoid robot demonstrations",
      venue: "arXiv preprint, In Submission, 2026.10",
      authors: [
        { name: "Zhaohui Yang*" },
        { name: "Quanbao Lin*" },
        { name: "Chengqi Shi*", highlight: true },
        { name: "Zhenglang Weng" },
        { name: "Jicheng Lin" },
        { name: "Boyu Chen" },
        { name: "Tengjie Zhu" },
        { name: "Guanzhu Ren" },
        { name: "Jiahao Xu" },
        { name: "Yang Feng" },
        { name: "Xiaokang Yang" },
        { name: "Yao Mu", corresponding: true },
      ],
      summary:
        "A sparse-pose-driven framework connecting vision-language-action prediction, real-time motion generation, and whole-body control for humanoid loco-manipulation. Five task-critical body poses and a learned motion prior enable coordinated behavior in simulation and on a real humanoid robot.",
      paperUrl: "https://arxiv.org/pdf/2610.30044",
      projectUrl: "https://sp-hlm.github.io/",
      bibtex: `@article{yang2026sphlm,
  title={{SP-HLM}: Sparse-Pose-Driven Motion Generation and Whole-Body Control for Humanoid Loco-Manipulation},
  author={Yang, Zhaohui and Lin, Quanbao and Shi, Chengqi and Weng, Zhenglang and Lin, Jicheng and Chen, Boyu and Zhu, Tengjie and Ren, Guanzhu and Xu, Jiahao and Feng, Yang and Yang, Xiaokang and Mu, Yao},
  journal={arXiv preprint arXiv:2610.30044},
  year={2026},
  doi={10.48550/arXiv.2610.30044},
  url={https://arxiv.org/abs/2610.30044}
}`,
    },
    {
      title: "FluxVLA Engine: A One-Stop VLA Engineering Platform for Embodied Intelligence",
      pageUrl: "https://arxiv.org/abs/2609.17210",
      image: "./assets/fluxvla-demo-cover.png",
      hoverImage: "./assets/fluxvla-demo-cover.gif",
      imageAlt: "FluxVLA Engine real-robot demos: mobile manipulation, tabletop tidying, bimanual cloth folding, and object retrieval from a bag",
      venue: "Tech Report, 2026.09",
      authors: [{ name: "Flux Team" }],
      summary:
        "An open, configuration-driven platform unifying embodied-policy training, simulation evaluation, human-in-the-loop correction, and real-robot deployment in a reproducible data-to-deployment workflow.",
      paperUrl: "https://arxiv.org/pdf/2609.17210",
      projectUrl: "https://fluxvla.limxdynamics.com/",
      codeUrl: "https://github.com/FluxVLA/FluxVLA",
      bibtex: `@article{li2026fluxvla,
  title={{FluxVLA Engine}: A One-Stop {VLA} Engineering Platform for Embodied Intelligence},
  author={Li, Yinhao and Mao, Weixin and Lan, Zihan and Rong, Jikun and Hu, Qirui and Zhang, Yiming and Deng, Weipeng and Shen, Bowen and Zhu, Minzhao and Mao, Yiming and Yang, Yan and Cui, Chenguang and Chen, Hongyuan and Huang, Xu and Zhao, Zheyi and Shen, Pinxi and He, Bozhen and Fu, Zhen and Wang, Yifan and Zhang, Zexin and Gao, Ang and Chen, Haoyu and Shi, Chengqi and Chen, Hua},
  journal={arXiv preprint arXiv:2609.17210},
  year={2026},
  doi={10.48550/arXiv.2609.17210},
  url={https://arxiv.org/abs/2609.17210}
}`,
    },
    /* Temporarily hidden publication placeholders.
    {
      title: "Test Time Fine-Tuning for Flow Matching Model via Online-RL",
      pageUrl: "#",
      venue: "Under Review, 2025.11",
      authors: [
        { name: "Chengqi Shi", highlight: true },
        { name: "Longjun Liu", corresponding: true },
      ],
      summary:
        "Online reinforcement learning for test-time fine-tuning of flow matching models.",
    },
    {
      title: "Another Representative Research Project",
      pageUrl: "#",
      venue: "NeurIPS / ICML / ICLR 2025",
      authors: "Collaborator A*, Your Name*, Collaborator C",
      summary:
        "Replace this with a concise abstract-style summary that highlights what changed over prior work.",
      paperUrl: "#",
      projectUrl: "#",
      datasetUrl: "#",
      bibtex: `@article{your2025project,
  title={Another Representative Research Project},
  author={Collaborator A and Your Name and Collaborator C},
  journal={arXiv preprint arXiv:xxxx.xxxxx},
  year={2025}
}`,
    },
    {
      title: "Earlier Work With Strong Practical Impact",
      pageUrl: "#",
      venue: "Robotics and Learning, 2024",
      authors: "Your Name, Collaborator D, Collaborator E",
      summary:
        "Keep each entry compact. If you have many papers, show selected papers here and move the full list to a CV.",
      paperUrl: "#",
      slidesUrl: "#",
      codeUrl: "#",
    },
    */
  ],
  projects: [
    {
      title: "FluxVLA Engine",
      image: "./assets/fluxvla-logo.png",
      description: "An open-source VLA engineering platform for embodied intelligence, unifying data processing, policy training, simulation evaluation, and real-robot deployment.",
      projectUrl: "https://fluxvla.limxdynamics.com/",
      codeUrl: "https://github.com/FluxVLA/FluxVLA",
      starsBadge: "https://img.shields.io/github/stars/FluxVLA/FluxVLA?style=social",
      mediaLinks: [
        {
          name: "具身智能之心",
          title: "高分模型难上真机？FluxVLA Engine正在解决具身的工程泥潭问题",
          url: "https://mp.weixin.qq.com/s?__biz=MzY5NDQyODU2MQ==&mid=2247532404&idx=1&sn=92a190290ed7ec6c1c955ce9e72ecf2c",
        },
        {
          name: "量子位",
          title: "工程能力一键复用，专心卷新能力！轮子造一次就够了｜详解FluxVLA Engine技术报告",
          url: "https://mp.weixin.qq.com/s?__biz=MzIzNjc1NzUzMw==&mid=2247936983&idx=1&sn=4f00f0370cb922a29f253b1bb840f045",
        },
        {
          name: "human five",
          title: "FluxVLA 万字拆解：具身智能从训练到真机的完整工程链路",
          url: "https://mp.weixin.qq.com/s?__biz=Mzg5Mzg3ODEwNA==&mid=2247509026&idx=1&sn=2909ad7e6400dae461ad18a0621c3e32",
        },
      ],
    },
  ],
  links: [
    { name: "蓝色奇夸克", avatar: "https://lsqkk.github.io/image/logo_blue.png", description: "无穷的远方，无数的人们，都和我有关。", url: "https://lsqkk.github.io" },
    { name: "XJTU-AUTO2506", avatar: "https://raw.githubusercontent.com/lsqkk/image/main/202510131153031.png", description: "为世界之光。", url: "https://auto2506.github.io" },
    { name: "Kumomayu", avatar: "https://kumomayu.pages.dev/profile.png", description: "侬好", url: "https://kumomayu.pages.dev/" },
    { name: "Axi's Blog", avatar: "https://axi404.top/avatar/avatar.png", description: "一只可爱小猫", url: "https://axi404.top" },
    { name: "K3vynf's Blog", avatar: "https://github.com/kevynf.png?size=256", description: "May the Force be with you.", url: "https://kevynf.github.io" },
    { name: "lhx's Blog", avatar: "https://lhxzns.pages.dev/head.jpg", description: "Though time may steal the years away, may your heart remain as young as yesterday.", url: "https://lhxzns.pages.dev" },
    { name: "Jacky's Blog", avatar: "https://www.jackyhu.top/avatar.jpg", description: "Still falling.", url: "https://www.jackyhu.top/" },
    { name: "Chen Jing's Blog", avatar: "./assets/chen-jing.jpg", description: "Be global. Be Active.", url: "https://edwinjing-blog.com" },
    { name: "Dreamlifter", avatar: "https://dreamlifter.cc/media/profile-avatar.webp", description: "We live in a twilight world, And there are no friends at dusk.", url: "https://dreamlifter.cc/" },
    { name: "master's blog", avatar: "https://brianwang2007.com/favicon.svg", description: "hungry humble smart clarity", url: "https://brianwang2007.com" },
    { name: "Jiaxuan Zou", avatar: "https://jiaxuanzou0714.github.io/assets/img/favicon.png", description: "My research centers on pre-training and scaling.", url: "https://jiaxuanzou0714.github.io/" },
    { name: "小周的笔记", avatar: "https://thezsc.com/avatar.jpg", description: "小周非常想赚钱赚钱", url: "https://thezsc.com" },
    { name: "Yiran's blog", avatar: "./assets/yiran-li.svg", description: "someone's thoughts and ideas", url: "https://whynot-yr.github.io/lyr-homepage/blog/" },
    { name: "Yuheng Na", avatar: "./assets/yuheng-na.jpg", description: "Embodied AI & Robot Learning", url: "https://yuhengna.github.io/" },
    { name: "時雨のBlog", avatar: "https://www.shiiyu.xyz/img/optimized/texas-f6a2dc99ccfe-320.webp", description: "今天也要开心", url: "https://www.shiiyu.xyz/" },
    { name: "Zimu Han", avatar: "https://hzmsailor.github.io/assets/files/avatar/avatar.png", description: "Robotic Manipulation and Vision-Language-Action Models (VLA)", url: "https://hzmsailor.github.io/" },
    { name: "Yiming Zeng", avatar: "https://yimingzeng.top/images/profile.jpg", description: "Robot learning from human demonstrations and feedback", url: "https://yimingzeng.top/" },
    { name: "Jianyu Zhao", avatar: "https://blackkingahah.github.io/Jianyu-Zhao.github.io/assets/profile-photo-DAQXoTMF.jpg", description: "Controllable video generation, GUI agents, embodied AI and computer vision", url: "https://blackkingahah.github.io/Jianyu-Zhao.github.io/" },
  ],
  honors: [
    {
      date: "2026/11",
      competition: "Robbyant LingBot Embodied AI Challenge",
      award: "Merit Award (14/1855)",
      image: "./assets/lingbot-2026-award.jpg",
      imageType: "photo",
      role: "Finalist",
    },
    {
      date: "2026/10",
      competition: "RoboCup National Competition",
      award: "National Second Prize",
      image: "./assets/certificates/robocup-national-2026.jpg",
    },
    {
      date: "2026/10",
      competition: "Xi'an Jiaotong University",
      award: "Third-Class Scholarship",
    },
    {
      date: "2026/10",
      competition: "Xi'an Jiaotong University",
      award: "Outstanding Student",
    },
    {
      date: "2026/08",
      competition: "RoboCup Special Competition — 3D Object Recognition",
      award: "National First Prize",
      image: "./assets/certificates/robocup-special-2026.jpg",
      role: "Team Captain",
    },
    {
      date: "2026/05",
      competition: "Mathematical Contest in Modeling (MCM)",
      award: "Honorable Mention",
      image: "./assets/certificates/mcm-2026.jpg",
    },
    {
      date: "2025/11",
      competition: "China Undergraduate Physics Experiment Competition (CUPET)",
      image: "./assets/certificates/cupet-2025.jpg",
      award: "National First Prize",
    },
    {
      date: "2025/05",
      competition: "Lanqiao Cup — C/C++ Programming (University Group A)",
      award: "Provincial Third Prize",
      image: "./assets/certificates/lanqiao-cup-2025-redacted.jpg",
    },
  ],
};

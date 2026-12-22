// ============================================================
// 文雀导演台官网 · 可编辑配置
// ------------------------------------------------------------
// bilibiliUrl：B 站视频课主页（所有视频课入口都会跳转到这里）。
// videos：官网展示的课程目录（标题、简介、时长、封面），点击任意一集会打开上面的 B 站链接。
// ============================================================
window.WENQUE_SITE_CONFIG = {
  bilibiliUrl: 'https://space.bilibili.com/1114337430/upload/video',
  videos: [
    {
      id: 'lesson-01',
      title: '认识文雀导演台：安装、健康检查与首次启动',
      desc: '从安装到第一次启动，认识首页、健康检查与 ComfyUI 自动检测。',
      duration: '08:32',
      topic: '入门',
      cover: 'assets/img/videos/refer.webp',
    },
    {
      id: 'lesson-02',
      title: '第一支成片：角色、场景、音色与一键生成',
      desc: '用一套参考素材走通创造视频，从智能分镜到成片输出。',
      duration: '14:20',
      topic: '一键生成',
      cover: 'assets/img/videos/advertisement.webp',
    },
    {
      id: 'lesson-03',
      title: '复刻视频：从参考视频到你的新成片',
      desc: '切镜、逐镜分析、角色与场景对应，完整复刻流程演示。',
      duration: '12:45',
      topic: '复刻视频',
      cover: 'assets/img/videos/replica.webp',
    },
    {
      id: 'lesson-04',
      title: '翻拍视频：还原完整剧本，锁定台词与分镜',
      desc: '上传视频还原剧本，再按剧本重新生成完整成片。',
      duration: '11:10',
      topic: '翻拍视频',
      cover: 'assets/img/videos/keyframes.webp',
    },
    {
      id: 'lesson-05',
      title: '人物替换与二创工具实操',
      desc: '用你的角色替换视频人物，并认识常用二创工具。',
      duration: '09:58',
      topic: '二创',
      cover: 'assets/img/videos/replace.webp',
    },
    {
      id: 'lesson-06',
      title: '模型、API 与渲染队列进阶',
      desc: '本机模型、API 供应商配置与渲染队列管理。',
      duration: '16:05',
      topic: '进阶',
      cover: 'assets/img/videos/projects.webp',
    },
  ],
}

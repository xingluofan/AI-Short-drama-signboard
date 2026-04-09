export default {
  episode: 1,
  shots: [
    {
      shotId: "1-1",
      timeRange: "0s-3s",
      duration: 3,
      assets: ["A1", "S1"],
      aiPrompt: "A futuristic city street, raining, neon lights, 4k, cinematic lighting, a man walking, cyberpunk style.",
      description: "男主Kael在雨中走过赛博朋克街道，环顾四周的霓虹灯牌。",
      status: "completed",
      videoUrl: "/video/cyber-drama-01/1-1.mp4"
    },
    {
      shotId: "1-2",
      timeRange: "3s-7s",
      duration: 4,
      assets: ["A2", "B1", "S1"],
      aiPrompt: "Cyberpunk street corner, a man and a woman meeting, tense atmosphere, rain, volumetric lighting.",
      description: "Kael在街角停下，Lyra从暗处走出，两人目光交汇，气氛紧张。",
      status: "completed",
      videoUrl: "/video/cyber-drama-01/1-2.mp4"
    },
    {
      shotId: "1-3",
      timeRange: "7s-10s",
      duration: 3,
      assets: ["B2", "S2"],
      aiPrompt: "Inside a neon-lit bar, a woman sitting alone, looking at a glowing datapad, moody lighting.",
      description: "画面切换到酒吧内，Lyra独自坐着，查看着发光的数据板。",
      status: "pending",
      videoUrl: null
    },
    {
      shotId: "1-4",
      timeRange: "10s-15s",
      duration: 5,
      assets: ["A4", "S3"],
      aiPrompt: "Rooftop overlooking a futuristic megacity, a man standing near the edge, wind blowing his coat, neon signs in background.",
      description: "Kael站在高楼天台边缘，俯瞰整个赛博城市，风吹动他的风衣。",
      status: "pending",
      videoUrl: null
    }
  ]
};
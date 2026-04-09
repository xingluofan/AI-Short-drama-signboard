<script setup lang="ts">
import { BookOpen, Image as ImageIcon, Film, Hash, Info, FileCode } from 'lucide-vue-next';
</script>

<template>
  <div class="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-10">
    <header class="mb-8">
      <h2 class="text-2xl md:text-3xl font-bold glow-text text-white flex items-center gap-3">
        <BookOpen :size="28" class="text-cyber-accent md:w-8 md:h-8" />
        使用手册 & 规范
      </h2>
      <p class="text-slate-400 mt-2 font-mono text-xs md:text-sm">/SYS_DOCS: GUIDELINES_AND_RULES</p>
    </header>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <!-- Logic & Rules -->
      <div class="space-y-8">
        
        <!-- Progress Calculation -->
        <section class="glass-panel p-6 border border-cyber-border/50">
          <h3 class="text-lg font-bold text-white flex items-center gap-2 mb-4 border-b border-cyber-border/30 pb-2">
            <Hash :size="20" class="text-cyber-purple" />
            系统指标计算规则
          </h3>
          <ul class="space-y-3 text-sm text-slate-300">
            <li class="flex items-start gap-2">
              <span class="text-cyber-accent mt-0.5">▪</span>
              <div>
                <strong class="text-white">剧本完成度:</strong> 
                <p class="mt-1 text-slate-400">公式：<code>已读取到的集数(js文件数) / config.js中的expectedEpisodes * 100%</code>。如果项目未配置expectedEpisodes，系统默认按 100 集计算。</p>
              </div>
            </li>
            <li class="flex items-start gap-2">
              <span class="text-cyber-accent mt-0.5">▪</span>
              <div>
                <strong class="text-white">视频生成进度:</strong> 
                <p class="mt-1 text-slate-400">公式：<code>状态为'completed'的镜头数 / 所有集数中定义的总镜头数</code>。</p>
              </div>
            </li>
            <li class="flex items-start gap-2">
              <span class="text-cyber-accent mt-0.5">▪</span>
              <div>
                <strong class="text-white">总图片资产数:</strong> 
                <p class="mt-1 text-slate-400">系统自动汇总 <code>characters.js</code> 中定义的所有 基础角色卡(base) + 换装卡(outfits) + 场景卡(scenes) 的数量总和。</p>
              </div>
            </li>
          </ul>
        </section>

        <!-- Naming Conventions -->
        <section class="glass-panel p-6 border border-cyber-border/50">
          <h3 class="text-lg font-bold text-white flex items-center gap-2 mb-4 border-b border-cyber-border/30 pb-2">
            <ImageIcon :size="20" class="text-emerald-400" />
            资产文件命名与存放规则
          </h3>
          <div class="space-y-4 text-sm text-slate-300">
            <div>
              <h4 class="font-bold text-white mb-1 flex items-center gap-2"><ImageIcon :size="14"/> 图片资产 (Images)</h4>
              <p class="mb-2 text-slate-400">存放路径：<code>public/image/{项目名}/</code></p>
              <div class="bg-cyber-dark/50 p-3 rounded border border-cyber-border/50 font-mono text-xs">
                A0.png (角色基础卡)<br>
                A1.png, A2.png (角色换装)<br>
                S1.png, S2.png (场景卡)
              </div>
              <p class="mt-2 text-xs text-amber-400/80"><Info :size="12" class="inline mb-0.5"/> 提示：如果没有对应图片，系统会自动调用 AI 生成占位图。</p>
            </div>
            
            <div class="pt-4 border-t border-cyber-border/20">
              <h4 class="font-bold text-white mb-1 flex items-center gap-2"><Film :size="14"/> 视频资产 (Videos)</h4>
              <p class="mb-2 text-slate-400">存放路径：<code>public/video/{项目名}/</code></p>
              <div class="bg-cyber-dark/50 p-3 rounded border border-cyber-border/50 font-mono text-xs">
                S1E01_01.mp4 (对应镜头编号 shotId)
              </div>
            </div>
          </div>
        </section>

      </div>

      <!-- Data Structure & AI Prompts -->
      <div class="space-y-8">
        
        <section class="glass-panel p-6 border border-cyber-border/50 h-full">
          <h3 class="text-lg font-bold text-white flex items-center gap-2 mb-4 border-b border-cyber-border/30 pb-2">
            <FileCode :size="20" class="text-blue-400" />
            剧本分集配置文件格式 (供 AI 参考)
          </h3>
          <p class="text-sm text-slate-400 mb-4">
            当你需要让 AI 帮你润色剧本并生成配置文件时，请将以下格式要求发给 AI：
          </p>
          
          <div class="bg-cyber-dark/80 rounded-lg p-4 border border-cyber-border overflow-x-auto relative group">
            <pre class="text-xs font-mono text-slate-300 leading-relaxed"><code><span class="text-slate-500">// 存放位置: src/data/projects/{项目名}/storyboards/ep{集数}.js</span>
export default {
  <span class="text-cyber-accent">episode</span>: 1, <span class="text-slate-500">// 数字，代表第几集</span>
  <span class="text-cyber-accent">shots</span>: [
    {
      <span class="text-cyber-purple">shotId</span>: "S1E01_01", <span class="text-slate-500">// 镜头编号，需与视频文件名一致</span>
      <span class="text-cyber-purple">timeRange</span>: "0s-3s", <span class="text-slate-500">// 镜头在全集中的时间段</span>
      <span class="text-cyber-purple">duration</span>: 3,        <span class="text-slate-500">// 镜头时长（秒）</span>
      <span class="text-cyber-purple">assets</span>: ["C2", "E2", "S2"], <span class="text-slate-500">// 关联的图片资产编号数组</span>
      <span class="text-cyber-purple">description</span>: "中文的剧本画面与动作描述",
      <span class="text-cyber-purple">aiPrompt</span>: "【都市写实风格】3秒，9:16竖屏...\n(用于直接复制给视频大模型的提示词，需包含运镜、画面、人物细节等)",
      <span class="text-cyber-purple">status</span>: "pending",  <span class="text-slate-500">// 'pending' (未生成) 或 'completed' (已生成)</span>
      <span class="text-cyber-purple">videoUrl</span>: null      <span class="text-slate-500">// 视频路径，如果未生成填 null</span>
    }
  ]
};</code></pre>
          </div>

          <div class="mt-6 p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
            <h4 class="text-sm font-bold text-blue-400 mb-2">给 AI 的 Prompt 示例：</h4>
            <p class="text-xs text-slate-300 leading-relaxed italic selection:bg-blue-500/30">
              "请帮我把下面这段第3集的文字剧本，拆分成上述 JS 配置文件的格式。要求拆分合理，每个镜头控制在 3-8 秒。为每个镜头补充详细的 aiPrompt（包含画面、运镜、灯光、人物动作细节），并根据我提供的角色资产表，在 assets 数组中填入正确的角色换装编号和场景编号。最后输出完整的 ep3.js 文件代码。"
            </p>
          </div>
        </section>

      </div>
    </div>
  </div>
</template>
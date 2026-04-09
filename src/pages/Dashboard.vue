<script setup lang="ts">
import { computed } from 'vue';
import { useProjectData } from '../composables/useProjectData';
import { Activity, Film, Image as ImageIcon, BookOpen } from 'lucide-vue-next';

const { storyboard, characters, projectName, projectConfig, isLoading } = useProjectData();

// Calculate stats
const flatShots = computed(() => {
  if (!storyboard.value.length) return [];
  if (storyboard.value[0].shots) {
    return storyboard.value.flatMap((ep: any) => ep.shots);
  }
  return storyboard.value;
});

const totalShots = computed(() => flatShots.value.length);
const completedShots = computed(() => flatShots.value.filter((s: any) => s.status === 'completed').length);

const completedDuration = computed(() => {
  return flatShots.value
    .filter((s: any) => s.status === 'completed')
    .reduce((acc: number, curr: any) => acc + (curr.duration || 0), 0);
});

// Image Assets Stats
const totalImageAssets = computed(() => {
  let count = 0;
  characters.value.forEach((c: any) => {
    if (c.base) count++;
    if (c.outfits) count += c.outfits.length;
    if (c.scenes) count += c.scenes.length;
  });
  return count;
});

// Episodes / Scripts Completion
const expectedEpisodes = computed(() => projectConfig.value.expectedEpisodes || 100);
const loadedEpisodes = computed(() => storyboard.value.length);
const episodeCompletionRate = computed(() => expectedEpisodes.value === 0 ? 0 : Math.round((loadedEpisodes.value / expectedEpisodes.value) * 100));
</script>

<template>
  <div class="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
    <header class="flex justify-between items-end">
      <div>
        <h2 class="text-2xl md:text-3xl font-bold glow-text text-white">项目控制台</h2>
        <p class="text-slate-400 mt-2 font-mono text-xs md:text-sm">/SYS_MONITORING_PROJECT: <span class="text-cyber-accent">[{{ projectConfig.title || projectName }}]</span></p>
      </div>
      <div class="flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 bg-cyber-accent/10 border border-cyber-accent/30 rounded-lg text-cyber-accent shadow-[0_0_15px_rgba(212,175,55,0.15)]">
        <Activity :size="18" class="animate-pulse" />
        <span class="font-mono text-sm tracking-widest">STATUS: ONLINE</span>
      </div>
    </header>

    <div v-if="isLoading" class="text-center py-20">
      <div class="w-12 h-12 border-4 border-cyber-border border-t-cyber-accent rounded-full animate-spin mx-auto mb-4"></div>
      <p class="text-cyber-accent font-mono animate-pulse">LOADING_DATA...</p>
    </div>

    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      
      <!-- Script Episodes Completion -->
      <div class="glass-panel p-5 md:p-6 glow-border group hover:-translate-y-1 transition-all duration-300">
        <div class="flex items-start justify-between mb-4">
          <div class="p-3 bg-cyber-accent/20 rounded-lg text-cyber-accent group-hover:bg-cyber-accent group-hover:text-cyber-dark transition-colors">
            <BookOpen :size="24" />
          </div>
          <span class="text-xs font-mono text-slate-500">SCRIPT_PROGRESS</span>
        </div>
        <h3 class="text-slate-400 text-sm font-medium mb-1">剧本完成度</h3>
        <div class="flex items-baseline gap-2 mb-1">
          <p class="text-4xl font-bold text-white glow-text">{{ episodeCompletionRate }}<span class="text-2xl text-cyber-accent">%</span></p>
        </div>
        <p class="text-sm font-mono text-slate-500 mb-4">已编写 {{ loadedEpisodes }} / {{ expectedEpisodes }} 集</p>
        
        <!-- Progress Bar -->
        <div class="mt-4 h-2 bg-cyber-dark rounded-full overflow-hidden border border-cyber-border/50">
          <div class="h-full bg-gradient-to-r from-cyber-accent to-cyber-purple transition-all duration-1000 ease-out relative"
               :style="{ width: `${episodeCompletionRate}%` }">
            <div class="absolute top-0 right-0 bottom-0 w-4 bg-white/50 blur-[2px] animate-pulse"></div>
          </div>
        </div>
      </div>

      <!-- Image Assets -->
      <div class="glass-panel p-5 md:p-6 border border-cyber-border/50 group hover:-translate-y-1 transition-all duration-300 hover:border-cyber-purple/50 hover:shadow-[0_0_20px_rgba(229,228,226,0.15)]">
        <div class="flex items-start justify-between mb-4">
          <div class="p-3 bg-cyber-purple/20 rounded-lg text-cyber-purple group-hover:bg-cyber-purple group-hover:text-white transition-colors">
            <ImageIcon :size="24" />
          </div>
          <span class="text-xs font-mono text-slate-500">ASSETS_DB</span>
        </div>
        <h3 class="text-slate-400 text-sm font-medium mb-1">已配置图片资产</h3>
        <p class="text-4xl font-bold text-white">{{ totalImageAssets }} <span class="text-lg text-slate-500 font-mono">ITEMS</span></p>
      </div>

      <!-- Card 3 -->
      <div class="glass-panel p-5 md:p-6 border border-cyber-border/50 group hover:-translate-y-1 transition-all duration-300 hover:border-emerald-500/50 hover:shadow-[0_0_20px_rgba(16,185,129,0.15)]">
        <div class="flex items-start justify-between mb-4">
          <div class="p-3 bg-emerald-500/20 rounded-lg text-emerald-400 group-hover:bg-emerald-500 group-hover:text-white transition-colors">
            <Film :size="24" />
          </div>
          <span class="text-xs font-mono text-slate-500">VIDEO_GENERATED</span>
        </div>
        <h3 class="text-slate-400 text-sm font-medium mb-1">已生成视频</h3>
        <p class="text-4xl font-bold text-white">{{ completedShots }} <span class="text-lg text-slate-500 font-mono">/ {{ totalShots }} SHOTS</span></p>
        <p class="text-sm text-emerald-400 font-mono mt-2">TOTAL DURATION: {{ completedDuration }}s</p>
      </div>
    </div>
  </div>
</template>

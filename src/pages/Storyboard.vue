<script setup lang="ts">
import { ref, computed, watch } from 'vue';
import { useProjectData } from '../composables/useProjectData';
import { Film, PlayCircle, Clock, Tag, Cpu, AlignLeft, ArrowLeft } from 'lucide-vue-next';

const { storyboard, isLoading } = useProjectData();
const selectedShot = ref<any>(null);
const activeEpisodeIndex = ref<number>(0); // Default to first episode
const showMobileDetail = ref(false); // Control mobile view state

// Reset selection when changing episodes
watch(activeEpisodeIndex, () => {
  selectedShot.value = null;
  showMobileDetail.value = false;
});

const selectShot = (shot: any) => {
  selectedShot.value = shot;
  showMobileDetail.value = true;
};

const backToList = () => {
  showMobileDetail.value = false;
};

const currentEpisodeShots = computed(() => {
  if (!storyboard.value.length) return [];
  const ep = storyboard.value[activeEpisodeIndex.value];
  return ep ? ep.shots : [];
});

const totalEpisodes = computed(() => storyboard.value.length);
const totalShotsCount = computed(() => {
  return storyboard.value.reduce((acc, ep) => acc + (ep.shots?.length || 0), 0);
});

const handleVideoError = (e: Event) => {
  const target = e.target as HTMLVideoElement;
  target.poster = 'https://coreva-normal.trae.ai/api/ide/v1/text_to_image?prompt=static%20tv%20noise%20cyberpunk&image_size=landscape_16_9';
};

const copyToClipboard = (text: string) => {
  navigator.clipboard.writeText(text);
};
</script>

<template>
  <div class="h-full flex flex-col lg:flex-row gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-10 relative overflow-hidden">
    
    <!-- Left: List of Shots -->
    <div class="w-full lg:w-1/3 xl:w-1/4 flex flex-col gap-4 h-full" :class="{ 'hidden lg:flex': showMobileDetail }">
      <header class="mb-4">
        <h2 class="text-2xl md:text-3xl font-bold glow-text text-white flex items-center gap-2">
          <Film :size="24" class="text-cyber-purple" />
          分镜剧本库
        </h2>
        <p class="text-slate-400 text-xs md:text-sm mt-1 font-mono">SHOT_LIST // EPISODES: {{ totalEpisodes }} / SHOTS: {{ totalShotsCount }}</p>
      </header>

      <!-- Episode Tabs -->
      <div v-if="!isLoading && storyboard.length > 0" class="flex overflow-x-auto gap-2 pb-2 scrollbar-hide border-b border-cyber-border/50">
        <button 
          v-for="(ep, index) in storyboard" :key="'ep-'+index"
          @click="activeEpisodeIndex = index"
          class="px-4 py-2 whitespace-nowrap text-sm font-mono transition-all duration-300 border-b-2"
          :class="activeEpisodeIndex === index ? 'border-cyber-accent text-cyber-accent bg-cyber-accent/10' : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-white/5'"
        >
          EPISODE {{ ep.episode || (index + 1) }}
        </button>
      </div>

      <div v-if="isLoading" class="py-10 text-center text-cyber-purple font-mono animate-pulse">
        LOADING_DATA...
      </div>
      
      <div v-else class="flex-1 overflow-y-auto pr-2 space-y-3 pb-20 lg:pb-0">
        <div v-for="shot in currentEpisodeShots" :key="shot.shotId" 
             @click="selectShot(shot)"
             :class="['glass-panel p-4 cursor-pointer transition-all duration-300 border-l-4 group', 
                      selectedShot?.shotId === shot.shotId 
                        ? 'border-l-cyber-accent bg-cyber-accent/10 shadow-[0_0_15px_rgba(212,175,55,0.2)]' 
                        : 'border-l-cyber-border hover:border-l-cyber-purple hover:bg-white/5']">
          <div class="flex justify-between items-start mb-2">
            <h3 class="text-lg font-bold font-mono text-white tracking-wider group-hover:text-cyber-accent transition-colors">
              {{ shot.shotId }}
            </h3>
            <span class="px-2 py-0.5 rounded text-[10px] font-mono uppercase tracking-wider border"
                  :class="shot.status === 'completed' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' : 'bg-amber-500/10 text-amber-400 border-amber-500/30'">
              {{ shot.status }}
            </span>
          </div>
          
          <p class="text-sm text-slate-300 line-clamp-2 mb-3 leading-relaxed">
            {{ shot.description }}
          </p>

          <div class="flex items-center gap-4 text-xs font-mono text-slate-500">
            <span class="flex items-center gap-1">
              <Clock :size="12" class="text-blue-400" />
              {{ shot.timeRange }} ({{ shot.duration }}s)
            </span>
            <span class="flex items-center gap-1">
              <Tag :size="12" class="text-cyber-purple" />
              {{ shot.assets?.length || 0 }} ASSETS
            </span>
          </div>
        </div>
      </div>
    </div>

    <!-- Right: Detail View -->
    <div class="w-full lg:w-2/3 xl:w-3/4 h-full absolute inset-0 lg:relative z-20 lg:z-auto bg-cyber-dark lg:bg-transparent transition-transform duration-300"
         :class="showMobileDetail ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'">
      <div v-if="selectedShot" class="h-full glass-panel flex flex-col overflow-hidden animate-in zoom-in-95 duration-300 border-t-2 border-t-cyber-accent rounded-none lg:rounded-xl">
        
        <!-- Mobile Header (Back Button) -->
        <div class="lg:hidden flex items-center p-4 border-b border-cyber-border bg-cyber-panel">
          <button @click="backToList" class="flex items-center gap-2 text-cyber-accent hover:text-white transition-colors">
            <ArrowLeft :size="20" />
            <span class="font-mono text-sm font-bold tracking-wider">BACK TO LIST</span>
          </button>
        </div>
        
        <!-- Detail Information -->
        <div class="p-6 overflow-y-auto flex-1 bg-gradient-to-b from-cyber-panel/50 to-cyber-dark/80 flex flex-col">
          
          <!-- AI Prompt (Moved Up) -->
          <div class="mb-6 order-1">
            <h4 class="text-xs font-mono text-cyber-purple mb-3 flex items-center justify-between">
              <span class="flex items-center gap-2"><Cpu :size="14" /> AI_GENERATION_PROMPT</span>
              <button class="btn-cyber px-2 py-1 text-xs flex items-center gap-1" @click="copyToClipboard(selectedShot.aiPrompt)">
                COPY
              </button>
            </h4>
            <div class="p-4 rounded-lg bg-cyber-purple/5 border border-cyber-purple/30 text-cyber-purple/90 font-mono text-sm leading-relaxed shadow-[inset_0_0_20px_rgba(168,85,247,0.05)] selection:bg-cyber-purple/30">
              {{ selectedShot.aiPrompt }}
            </div>
          </div>

          <!-- Video Preview Area (Weakened) -->
          <div class="relative w-full aspect-[21/9] bg-black/80 border border-cyber-border/50 group overflow-hidden rounded-xl mb-6 order-2">
            <video v-if="selectedShot.videoUrl" :src="selectedShot.videoUrl" controls class="w-full h-full object-contain" @error="handleVideoError"></video>
            <div v-else class="absolute inset-0 flex flex-col items-center justify-center text-slate-600 bg-cyber-dark/80">
              <PlayCircle :size="32" class="opacity-20 mb-2" />
              <p class="font-mono tracking-widest text-xs">NO_VIDEO_SOURCE</p>
            </div>
            
            <!-- Overlay elements -->
            <div class="absolute top-2 left-2 flex items-center gap-2">
              <span class="px-2 py-0.5 bg-black/60 backdrop-blur border border-cyber-border text-cyber-accent font-mono text-[10px] rounded">
                {{ selectedShot.shotId }}
              </span>
            </div>
          </div>

          <!-- Assets Badges -->
          <div class="mb-6 order-3">
            <h4 class="text-xs font-mono text-slate-500 mb-3 flex items-center gap-2">
              <Tag :size="14" /> INVOLVED_ASSETS
            </h4>
            <div class="flex flex-wrap gap-2">
              <span v-for="asset in selectedShot.assets" :key="asset" 
                    class="px-3 py-1.5 rounded-md text-xs font-mono font-bold bg-cyber-dark border border-cyber-border hover:border-cyber-accent hover:text-cyber-accent transition-colors cursor-pointer shadow-[inset_0_1px_3px_rgba(255,255,255,0.05)]">
                {{ asset }}
              </span>
              <span v-if="!selectedShot.assets?.length" class="text-sm text-slate-600 font-mono">NULL</span>
            </div>
          </div>

          <!-- Description -->
          <div class="mb-6 order-4">
            <h4 class="text-xs font-mono text-slate-500 mb-3 flex items-center gap-2">
              <AlignLeft :size="14" /> SCRIPT_DESCRIPTION
            </h4>
            <div class="p-4 rounded-lg bg-cyber-dark/50 border border-cyber-border/50 text-slate-300 leading-relaxed shadow-inner">
              {{ selectedShot.description }}
            </div>
          </div>
        </div>
      </div>
      
      <!-- Empty State (Desktop Only) -->
      <div v-else class="hidden lg:flex h-full glass-panel flex-col items-center justify-center text-slate-500 rounded-xl">
        <Film :size="64" class="opacity-20 mb-4" />
        <p class="font-mono tracking-widest text-sm">SELECT_A_SHOT_TO_PREVIEW</p>
      </div>
    </div>
  </div>
</template>

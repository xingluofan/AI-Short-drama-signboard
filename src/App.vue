<script setup lang="ts">
import { LayoutDashboard, Image as ImageIcon, Film, ChevronDown, FolderOpen, BookOpen } from 'lucide-vue-next';
import { useRoute } from 'vue-router';
import { useProjectData } from './composables/useProjectData';
import { onMounted, ref } from 'vue';

const route = useRoute();
const { projectName, availableProjects, loadData, switchProject } = useProjectData();
const isProjectMenuOpen = ref(false);
const isMobileMenuOpen = ref(false);

onMounted(() => {
  loadData();
});

const handleSwitchProject = async (pName: string) => {
  await switchProject(pName);
  isProjectMenuOpen.value = false;
};
</script>

<template>
  <div class="flex h-screen bg-cyber-dark text-slate-300">
    <!-- Mobile Menu Toggle -->
    <button 
      class="lg:hidden fixed top-4 right-4 z-50 p-2 bg-cyber-panel border border-cyber-border rounded-lg text-cyber-accent"
      @click="isMobileMenuOpen = !isMobileMenuOpen"
    >
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
    </button>

    <!-- Sidebar -->
    <aside 
      class="fixed inset-y-0 left-0 w-64 border-r border-cyber-border/50 bg-cyber-panel/80 backdrop-blur-2xl flex flex-col z-40 shadow-2xl transition-transform duration-300 lg:relative lg:translate-x-0"
      :class="isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'"
    >
      <div class="p-6 border-b border-cyber-border/50 relative">
        <h1 class="text-xl font-bold glow-text text-cyber-accent tracking-wider flex items-center gap-2 mb-4">
          <span class="w-2 h-2 rounded-full bg-cyber-accent animate-pulse shadow-[0_0_10px_rgba(56,189,248,0.8)]"></span>
          短剧制作工作台
        </h1>
        
        <!-- Project Selector -->
        <div class="relative">
          <button 
            @click="isProjectMenuOpen = !isProjectMenuOpen"
            class="w-full flex items-center justify-between bg-cyber-dark/50 hover:bg-cyber-dark/80 border border-cyber-border/80 hover:border-cyber-accent/50 rounded-lg px-3 py-2 text-sm font-mono transition-all duration-300"
          >
            <div class="flex items-center gap-2 truncate">
              <FolderOpen :size="14" class="text-cyber-purple shrink-0" />
              <span class="text-slate-300 truncate">{{ projectName || 'Loading...' }}</span>
            </div>
            <ChevronDown :size="14" class="text-slate-500 shrink-0 transition-transform duration-300" :class="{ 'rotate-180': isProjectMenuOpen }" />
          </button>

          <!-- Dropdown Menu -->
          <div v-if="isProjectMenuOpen" 
               class="absolute top-full left-0 right-0 mt-1 bg-cyber-panel border border-cyber-border rounded-lg shadow-xl overflow-hidden z-50 animate-in fade-in slide-in-from-top-2">
            <div class="max-h-48 overflow-y-auto">
              <button 
                v-for="p in availableProjects" :key="p"
                @click="handleSwitchProject(p)"
                class="w-full text-left px-3 py-2 text-sm font-mono hover:bg-cyber-accent/10 hover:text-cyber-accent transition-colors"
                :class="p === projectName ? 'text-cyber-accent bg-cyber-accent/5 border-l-2 border-cyber-accent' : 'text-slate-400 border-l-2 border-transparent'"
              >
                {{ p }}
              </button>
            </div>
          </div>
        </div>
      </div>
      
      <nav class="flex-1 p-4 flex flex-col gap-2" @click="isMobileMenuOpen = false">
        <router-link to="/dashboard" class="nav-item" :class="{ active: route.path === '/dashboard' }">
          <LayoutDashboard :size="20" />
          <span class="font-medium tracking-wide">控制台</span>
        </router-link>
        
        <router-link to="/assets" class="nav-item" :class="{ active: route.path === '/assets' }">
          <ImageIcon :size="20" />
          <span class="font-medium tracking-wide">资产画廊</span>
        </router-link>
        
        <router-link to="/storyboard" class="nav-item" :class="{ active: route.path === '/storyboard' }">
          <Film :size="20" />
          <span class="font-medium tracking-wide">分镜剧本</span>
        </router-link>

        <router-link to="/manual" class="nav-item mt-auto border-t border-cyber-border/30 pt-4" :class="{ active: route.path === '/manual' }">
          <BookOpen :size="20" />
          <span class="font-medium tracking-wide">使用手册</span>
        </router-link>
      </nav>

      <!-- Sidebar footer graphic -->
      <div class="p-4 border-t border-cyber-border/50 relative overflow-hidden">
        <div class="absolute inset-0 bg-gradient-to-t from-cyber-accent/10 to-transparent -z-10"></div>
        <p class="text-xs text-center text-slate-500 font-mono tracking-widest uppercase">
          SYS_ONLINE // V1.0.0
        </p>
      </div>
    </aside>

    <!-- Main Content -->
    <main class="flex-1 flex flex-col relative overflow-hidden">
      <!-- Top ambient glow -->
      <div class="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-cyber-accent/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div class="flex-1 overflow-y-auto p-4 md:p-8 relative z-10 scroll-smooth">
        <router-view v-slot="{ Component }">
          <transition name="fade" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
      </div>
    </main>
  </div>
</template>

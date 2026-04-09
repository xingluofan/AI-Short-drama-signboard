<script setup lang="ts">
import { ref, computed } from 'vue';
import { useProjectData } from '../composables/useProjectData';
import { Layers, Search } from 'lucide-vue-next';

const { characters, projectName, isLoading } = useProjectData();

const currentFilter = ref('all'); // kept for internal logic
const searchQuery = ref('');
const selectedImage = ref<string | null>(null);

// Flatten assets for gallery
const allAssets = computed(() => {
  const assets: any[] = [];
  characters.value.forEach((c: any) => {
    if (c.base) {
      assets.push({ id: c.base, type: 'character-base', parentId: c.id, name: `${c.name} - 角色卡`, charName: c.name, desc: c.desc, color: c.color });
    }
    if (c.outfits && c.outfits.length) {
      c.outfits.forEach((o: any, index: number) => {
        const id = typeof o === 'string' ? o : o.id;
        const desc = typeof o === 'string' ? `换装${index + 1}` : o.desc;
        assets.push({ id, type: 'character-outfit', parentId: c.id, name: `${c.name} - ${desc}`, desc, charName: c.name });
      });
    }
    if (c.scenes && c.scenes.length) {
      c.scenes.forEach((s: any, index: number) => {
        const id = typeof s === 'string' ? s : s.id;
        const desc = typeof s === 'string' ? `场景${index + 1}` : s.desc;
        assets.push({ id, type: 'scene', parentId: c.id, name: desc, desc, charName: '场景环境' });
      });
    }
  });
  return assets;
});

// Group assets by character/category
const groupedAssets = computed(() => {
  const groups: Record<string, { base?: any, outfits: any[], scenes: any[], name: string, id: string, isSceneGroup: boolean }> = {};
  
  characters.value.forEach((c: any) => {
    groups[c.id] = {
      id: c.id,
      name: c.name,
      outfits: [],
      scenes: [],
      isSceneGroup: c.id === 'scenes_group' || (!c.base && c.scenes && c.scenes.length > 0)
    };
    if (c.base) {
      groups[c.id].base = { 
        id: c.base, 
        name: `${c.name} - 角色卡`, 
        charName: c.name, 
        nameEn: c.nameEn,
        role: c.role,
        desc: c.desc, 
        color: c.color,
        avatar: c.avatar
      };
    }
  });

  filteredAssets.value.forEach(asset => {
    const group = groups[asset.parentId];
    if (!group) return;
    
    if (asset.type === 'character-outfit') {
      group.outfits.push(asset);
    } else if (asset.type === 'scene') {
      group.scenes.push(asset);
    }
  });

  return Object.values(groups).filter(g => g.base || g.outfits.length > 0 || g.scenes.length > 0);
});

const scrollToGroup = (id: string) => {
  const el = document.getElementById(`group-${id}`);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
};

const filteredAssets = computed(() => {
  return allAssets.value.filter(asset => {
    const matchFilter = currentFilter.value === 'all' || asset.type === currentFilter.value;
    const matchSearch = asset.id.toLowerCase().includes(searchQuery.value.toLowerCase()) || 
                        asset.name.toLowerCase().includes(searchQuery.value.toLowerCase());
    return matchFilter && matchSearch;
  });
});

const getImageUrl = (assetId: string) => {
  if (!assetId) return '';
  if (assetId.startsWith('http') || assetId.startsWith('data:image')) {
    return assetId;
  }
  return `/image/${projectName.value}/${assetId}.png`;
};

const handleImageError = (e: Event, type: string) => {
  const target = e.target as HTMLImageElement;
  // Fallback to generated AI placeholder if local asset is missing
  const prompt = encodeURIComponent(type.includes('character') ? 'cyberpunk character portrait, high quality, neon lights, dark background' : 'cyberpunk futuristic city scene, rain, neon signs, highly detailed');
  target.src = `https://coreva-normal.trae.ai/api/ide/v1/text_to_image?prompt=${prompt}&image_size=portrait_4_3`;
};

const handleBaseImageError = (e: Event) => {
  const target = e.target as HTMLImageElement;
  const prompt = encodeURIComponent('cyberpunk character reference sheet, multiple angles, cinematic lighting, 4k');
  target.src = `https://coreva-normal.trae.ai/api/ide/v1/text_to_image?prompt=${prompt}&image_size=landscape_16_9`;
};
</script>

<template>
  <div class="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 min-h-full flex flex-col">
    <!-- Header & Controls -->
    <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-cyber-panel/80 p-4 md:p-6 rounded-xl border border-cyber-border/50 backdrop-blur-md shadow-lg">
      <div>
        <h2 class="text-2xl md:text-3xl font-bold glow-text text-white flex items-center gap-2">
          <Layers :size="24" class="text-cyber-accent" />
          资产画廊
        </h2>
        <p class="text-slate-400 text-xs md:text-sm mt-1 font-mono">ASSET_DATABASE // {{ filteredAssets.length }} FILES</p>
      </div>

      <div class="flex items-center gap-4 w-full md:w-auto">
        <div class="relative flex-1 md:w-64">
          <Search :size="16" class="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input 
            v-model="searchQuery" 
            type="text" 
            placeholder="搜索资产编号..." 
            class="w-full bg-cyber-dark/80 border border-cyber-border rounded-lg py-2 pl-9 pr-4 text-sm text-slate-200 focus:outline-none focus:border-cyber-accent focus:ring-1 focus:ring-cyber-accent/50 transition-all font-mono"
          />
        </div>
      </div>
    </div>

        <!-- Quick Navigation (TOC) -->
    <div v-if="!isLoading && groupedAssets.length > 0" class="flex flex-wrap gap-2 p-4 bg-cyber-panel/80 border border-cyber-border/50 rounded-xl backdrop-blur-md sticky top-0 z-30 shadow-lg mt-4 mb-6">
      <span class="text-xs text-slate-500 font-mono flex items-center mr-2">QUICK_JUMP:</span>
      <button 
        v-for="group in groupedAssets" :key="'nav-'+group.id"
        @click="scrollToGroup(group.id)"
        class="px-3 py-1 bg-cyber-dark/50 border border-cyber-border/50 hover:border-cyber-accent hover:text-cyber-accent text-slate-300 rounded-full text-xs font-medium transition-all duration-300"
      >
        {{ group.name }}
      </button>
    </div>

    <!-- Gallery Content -->
    <div v-if="isLoading" class="flex-1 flex items-center justify-center">
      <div class="w-10 h-10 border-4 border-cyber-border border-t-cyber-accent rounded-full animate-spin"></div>
    </div>
    
    <div v-else-if="groupedAssets.length === 0" class="flex-1 flex flex-col items-center justify-center text-slate-500 border border-dashed border-cyber-border/50 rounded-xl bg-cyber-dark/30">
      <Layers :size="48" class="mb-4 opacity-50" />
      <p class="font-mono">NO_ASSETS_FOUND</p>
    </div>

    <div v-else class="flex-1 flex flex-col gap-12 pb-10">
      <div v-for="group in groupedAssets" :key="group.id" :id="'group-'+group.id" class="space-y-6 scroll-mt-24">
        
        <!-- Group Header -->
        <div class="flex items-center gap-4 border-b border-cyber-border/30 pb-2">
          <h3 class="text-xl font-bold text-white flex items-center gap-2">
            <span class="w-1.5 h-6 bg-cyber-accent rounded-full"></span>
            {{ group.name }}
          </h3>
          <span class="text-xs font-mono text-slate-500 px-2 py-0.5 rounded bg-cyber-dark border border-cyber-border/50">
            {{ group.id.toUpperCase() }}
          </span>
        </div>

        <!-- Base Character Card (Full Width) -->
        <div v-if="group.base" class="group relative rounded-xl overflow-hidden bg-cyber-dark border border-cyber-border/50 hover:border-cyber-purple transition-all duration-300 shadow-lg">
          <div class="flex flex-col md:flex-row h-full">
            <div class="md:w-1/3 relative h-64 md:h-auto">
              <img 
                :src="getImageUrl(group.base.id)" 
                @error="handleBaseImageError"
                class="w-full h-full object-cover" 
                :alt="group.base.name"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-cyber-dark via-transparent to-transparent md:bg-gradient-to-r"></div>
              <div class="absolute top-4 right-4 md:bottom-auto md:top-4">
              </div>
            </div>
            <div class="p-6 md:w-2/3 flex flex-col justify-center bg-gradient-to-br from-cyber-panel/50 to-cyber-dark relative overflow-hidden">
              <!-- Avatar Background Pattern -->
              <div v-if="group.base.avatar" class="absolute -right-10 -bottom-10 text-[180px] font-bold opacity-5 pointer-events-none select-none">
                {{ group.base.avatar }}
              </div>
              
              <div class="flex items-center gap-3 mb-2">
                <h4 class="text-3xl font-bold text-white flex items-center gap-2">
                  {{ group.base.charName }}
                  <span class="px-2 py-0.5 rounded bg-cyber-dark text-slate-400 font-mono text-xs border border-cyber-border ml-2">
                    {{ group.base.id }}
                  </span>
                </h4>
                <span v-if="group.base.nameEn" class="text-slate-500 font-mono text-sm uppercase tracking-wider hidden sm:inline-block">{{ group.base.nameEn }}</span>
              </div>
              
              <div class="flex items-center gap-2 mb-4">
                <span v-if="group.base.role" class="px-2.5 py-0.5 rounded-full text-xs font-medium" :style="{ backgroundColor: `${group.base.color}20`, color: group.base.color, border: `1px solid ${group.base.color}40` }">
                  {{ group.base.role }}
                </span>
              </div>
              
              <p class="text-slate-300 font-medium mb-4 leading-relaxed">{{ group.base.desc || 'No description available' }}</p>
              
              <div class="flex flex-wrap gap-4 mt-auto pt-4 border-t border-cyber-border/30">
                <div class="text-xs flex items-center gap-1">
                  <span class="text-slate-500 font-mono">OUTFITS:</span>
                  <span class="text-slate-200 font-bold">{{ group.outfits.length }}</span>
                </div>
                <div v-if="group.base.color" class="text-xs flex items-center gap-2">
                  <span class="text-slate-500 font-mono">THEME:</span>
                  <span class="w-3 h-3 rounded-full" :style="{ backgroundColor: group.base.color }"></span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Outfits Grid (9:16) -->
        <div v-if="group.outfits.length > 0" class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
          <div v-for="asset in group.outfits" :key="asset.id" 
               @click="selectedImage = getImageUrl(asset.id)"
               class="group relative aspect-[9/16] rounded-xl overflow-hidden bg-cyber-dark border border-cyber-border/50 hover:border-cyber-accent transition-all duration-300 hover:shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:-translate-y-1 cursor-pointer">
            
            <img 
              :src="getImageUrl(asset.id)" 
              @error="e => handleImageError(e, asset.type)"
              class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
              :alt="asset.name"
            />
            
            <div class="absolute inset-0 bg-gradient-to-t from-cyber-dark via-cyber-dark/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>
            
            <div class="absolute bottom-0 left-0 right-0 p-4 translate-y-2 group-hover:translate-y-0 transition-transform">
              <div class="flex items-center justify-between mb-1">
                <h3 class="text-white font-bold tracking-wide">{{ asset.id }}</h3>
                <span class="text-[10px] font-mono text-cyber-accent bg-cyber-accent/10 px-1.5 py-0.5 rounded border border-cyber-accent/30">
                  OUTFIT
                </span>
              </div>
              <p class="text-slate-300 text-xs truncate group-hover:text-white transition-colors">{{ asset.desc }}</p>
            </div>
          </div>
        </div>

        <!-- Scenes Grid (16:9 or Free) -->
        <div v-if="group.scenes.length > 0" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <div v-for="asset in group.scenes" :key="asset.id" 
               @click="selectedImage = getImageUrl(asset.id)"
               class="group relative aspect-video rounded-xl overflow-hidden bg-cyber-dark border border-cyber-border/50 hover:border-cyber-purple transition-all duration-300 hover:shadow-[0_0_20px_rgba(229,228,226,0.3)] hover:-translate-y-1 cursor-pointer">
            
            <img 
              :src="getImageUrl(asset.id)" 
              @error="e => handleImageError(e, asset.type)"
              class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
              :alt="asset.name"
            />
            
            <div class="absolute inset-0 bg-gradient-to-t from-cyber-dark via-transparent to-transparent opacity-80"></div>
            
            <div class="absolute bottom-0 left-0 right-0 p-4">
              <div class="flex items-center justify-between mb-1">
                <h3 class="text-white font-bold tracking-wide text-lg drop-shadow-md">{{ asset.id }}</h3>
                <span class="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/30">
                  SCENE
                </span>
              </div>
              <p class="text-slate-200 text-sm truncate drop-shadow-md">{{ asset.desc }}</p>
            </div>
          </div>
        </div>

      </div>
    </div>

    <!-- Fullscreen Image Modal -->
    <div v-if="selectedImage" class="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4 animate-in fade-in duration-300" @click="selectedImage = null">
      <button class="absolute top-6 right-6 text-slate-400 hover:text-white bg-black/50 rounded-full p-2" @click.stop="selectedImage = null">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
      </button>
      <img :src="selectedImage" class="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl" @click.stop />
    </div>
  </div>
</template>

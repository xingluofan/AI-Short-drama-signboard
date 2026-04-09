import { ref, shallowRef } from 'vue';

// Use explicit imports or Vite's import.meta.glob to load project files
const currentProjectModule = import.meta.glob('../data/current-project.js', { eager: true });
const configModules = import.meta.glob('../data/projects/*/config.js');
const charactersModules = import.meta.glob('../data/projects/*/characters.js');
const storyboardModules = import.meta.glob('../data/projects/*/storyboards/*.js');

// Global state so it's shared across components
const projectName = ref('');
const projectConfig = ref<any>({});
const characters = shallowRef<any[]>([]);
const storyboard = shallowRef<any[]>([]);
const isLoading = ref(true);
const availableProjects = ref<string[]>([]);

export function useProjectData() {
  const loadData = async (targetProject?: string) => {
    isLoading.value = true;
    try {
      // Get list of available projects from the directory structure
      const projectPaths = Object.keys(charactersModules);
      availableProjects.value = projectPaths.map(path => {
        const match = path.match(/projects\/([^\/]+)\/characters\.js/);
        return match ? match[1] : '';
      }).filter(Boolean);

      // 1. Get current project name
      if (targetProject) {
        projectName.value = targetProject;
      } else {
        const curProjExports = currentProjectModule['../data/current-project.js'] as any;
        if (curProjExports) {
          projectName.value = curProjExports.currentProject;
        } else {
          projectName.value = availableProjects.value[0] || 'cyber-drama-01'; // fallback
        }
      }

      // 2. Dynamically load the project's data
      const configPath = `../data/projects/${projectName.value}/config.js`;
      const charPath = `../data/projects/${projectName.value}/characters.js`;
      
      const configLoader = configModules[configPath];
      const charLoader = charactersModules[charPath];

      if (configLoader) {
        const confData = await configLoader() as any;
        projectConfig.value = confData.config || {};
      } else {
        projectConfig.value = {};
      }

      if (charLoader) {
        const charData = await charLoader() as any;
        characters.value = charData.characters || [];
      } else {
        characters.value = [];
      }
      
      // Load all episode files for the current project
      const prefix = `../data/projects/${projectName.value}/storyboards/`;
      const epKeys = Object.keys(storyboardModules).filter(k => k.startsWith(prefix));
      
      const loadedEpisodes = [];
      for (const key of epKeys) {
        const epModule = await storyboardModules[key]() as any;
        if (epModule && epModule.default) {
          loadedEpisodes.push(epModule.default);
        }
      }
      
      // Sort episodes by episode number
      loadedEpisodes.sort((a, b) => (a.episode || 0) - (b.episode || 0));
      storyboard.value = loadedEpisodes;
      
    } catch (err) {
      console.error('Failed to load project data', err);
    } finally {
      isLoading.value = false;
    }
  };

  const switchProject = async (newProjectName: string) => {
    if (newProjectName !== projectName.value) {
      await loadData(newProjectName);
    }
  };

  return {
    projectName,
    projectConfig,
    availableProjects,
    characters,
    storyboard,
    isLoading,
    loadData,
    switchProject
  };
}
// BuildLab — Static JSON Data Loader with In-Memory Cache (MIT License)

export function createDataLoader(basePath = './data') {
  const cache = new Map();

  async function fetchJson(relativeFile) {
    if (cache.has(relativeFile)) {
      return cache.get(relativeFile);
    }
    const url = `${basePath}/${relativeFile}`;
    const response = await fetch(url, { cache: 'no-cache' });
    if (!response.ok) {
      throw new Error(`Could not load ${url} (HTTP ${response.status}).`);
    }
    const data = await response.json();
    cache.set(relativeFile, data);
    return data;
  }

  return {
    fetchJson,
    async loadCoreBundle() {
      const [manifest, odinCatalog, projectsData, extendedData, outlinesData, examplesData] = await Promise.all([
        fetchJson('manifest.json'),
        fetchJson('odin-catalog.json'),
        fetchJson('projects.json'),
        fetchJson('extended.json'),
        fetchJson('stages/outlines.json'),
        fetchJson('examples.json'),
      ]);

      const loadedStages = new Map();
      const stageMeta = (manifest.stages || []).filter((s) => s.ready && s.file);
      const stageResults = await Promise.all(
        stageMeta.map(async (s) => ({ id: s.id, data: await fetchJson(s.file) })),
      );
      for (const entry of stageResults) {
        loadedStages.set(entry.id, entry.data);
      }

      return {
        manifest,
        odinCatalog,
        projects: projectsData.projects || [],
        optionalCourses: projectsData.optionalCourses || [],
        extended: extendedData.tracks || [],
        outlines: outlinesData.stages || [],
        examples: examplesData.byLesson || {},
        loadedStages,
      };
    },
  };
}

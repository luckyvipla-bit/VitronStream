import QuickJS from 'react-native-quickjs';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface Extension {
  getHomePage: () => Promise<any>;
  search: (query: string) => Promise<any>;
  getEpisodes: (animeId: string) => Promise<any>;
  getStream: (episodeId: string) => Promise<any>;
}

class ExtensionEngine {
  private static instance: ExtensionEngine;
  private jsCode: string | null = null;

  private constructor() {}

  static getInstance() {
    if (!ExtensionEngine.instance) {
      ExtensionEngine.instance = new ExtensionEngine();
    }
    return ExtensionEngine.instance;
  }

  async loadExtension(url: string): Promise<boolean> {
    try {
      const response = await fetch(url);
      const code = await response.text();
      this.jsCode = code;
      await AsyncStorage.setItem('extension_code', code);
      await AsyncStorage.setItem('extension_url', url);
      return true;
    } catch (error) {
      console.error('Failed to load extension:', error);
      return false;
    }
  }

  async initialize() {
    const savedCode = await AsyncStorage.getItem('extension_code');
    if (savedCode) {
      this.jsCode = savedCode;
    }
  }

  private async execute(functionName: string, ...args: any[]): Promise<any> {
    if (!this.jsCode) {
      throw new Error('No extension loaded');
    }

    const qjs = new QuickJS();
    try {
      // Inject fetch polyfill if needed or use a bridge
      // For simplicity, we assume the JS code is self-contained or uses global fetch
      // QuickJS in RN might need a bridge for async operations
      
      const script = `
        ${this.jsCode}
        JSON.stringify(${functionName}(${args.map(a => JSON.stringify(a)).join(',')}));
      `;
      
      const result = qjs.eval(script);
      return JSON.parse(result as string);
    } catch (error) {
      console.error(\`Error executing \${functionName}:\`, error);
      throw error;
    } finally {
      // qjs.dispose(); // If available in the RN wrapper
    }
  }

  // Bridge methods
  async getHomePage() { return this.execute('getHomePage'); }
  async search(query: string) { return this.execute('search', query); }
  async getEpisodes(animeId: string) { return this.execute('getEpisodes', animeId); }
  async getStream(episodeId: string) { return this.execute('getStream', episodeId); }
}

export default ExtensionEngine.getInstance();

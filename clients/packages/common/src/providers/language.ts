import { type ILanguageProvider, type StoreProvider, UI_LANGUAGE_KEY } from '@repo/core'

export class LanguageProvider implements ILanguageProvider {
  constructor(private store: StoreProvider) {}

  async getUILanguage(): Promise<string | null> {
    return (await this.store.getStore<string>(UI_LANGUAGE_KEY)) ?? 'tr'
  }

  async getLearnedLanguage(): Promise<string | null> {
    return (await this.store.getStore<string>('learned-language')) ?? 'tr'
  }
}

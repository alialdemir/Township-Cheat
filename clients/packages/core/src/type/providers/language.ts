export interface ILanguageProvider {
  getUILanguage(): Promise<string | null>
  getLearnedLanguage(): Promise<string | null>
}

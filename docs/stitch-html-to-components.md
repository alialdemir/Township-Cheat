
---

## İstemci Altyapı Klasör Yapısı (`clients/`)

LangueEdu `clients` yapısından uyarlanan yeniden kullanılabilir altyapı (domain-specific servis/model kopyalanmadı).

```text
clients/
  apps/
    expo/
      app/_layout.tsx                 # Provider + providerContainer bağlar
      utils/
        provider-container.ts         # Expo storeProvider kabı
        store-service.ts              # expo-secure-store tabanlı StoreProvider
    next/
      app/layout.tsx                  # RuntimeEnvScript + NextTamaguiProvider
      utils/
        provider-container.ts         # Web storeProvider kabı
        runtime-env.tsx               # window.__ENV__ runtime config bridge
        store-service.ts              # localStorage tabanlı StoreProvider
  packages/
    app/
      provider/
        NextTamaguiProvider.tsx       # Next theme + Tamagui + Provider sarmalayıcı
        index.tsx                     # Tamagui + i18n + LeCommonProviders
    common/
      package.json                    # @my/common
      tsconfig.json
      src/
        index.tsx
        providers/
          common.tsx                  # LeCommonProviders (Query + Context + Toast)
          index.tsx
          language.ts                 # ILanguageProvider (store-backed)
          token.ts                    # ITokenProvider (store-backed)
        utils/
          http-adapter.ts             # Axios HttpClient + token refresh/interceptors
          index.ts
          service-container.ts        # DI container (httpClient/serviceBase)
    core/
      package.json                    # @my/core
      tsconfig.json
      src/
        index.tsx
        constants/
          config-global.ts            # BASE_URL/API, CLIENT_ID, SESSION_KEY, UI_LANGUAGE_KEY
          index.ts
        contexts/
          index.ts
          provider-context.ts         # LeProviderContext (platform Provider)
          service-context.ts          # LeServiceContext (DI container)
        hooks/
          index.ts
          use-is-mobile.ts            # Tamagui media + Platform tabanlı
          use-toast-bridge.ts         # toastEmitter -> UI toast köprüsü
          use-toast.ts                # useToastController sarmalayıcı (success/error/warn/info)
        services/
          index.ts
          service-base.ts             # HttpClientProvider + 401 refresh/retry
        type/
          index.tsx
          common/
            index.ts
            result.ts                 # Result / ResultOf
          providers/
            container-service.ts      # IContainerService
            http.ts                   # HttpClientProvider
            index.ts
            language.ts               # ILanguageProvider
            provider.ts               # Provider (storeProvider)
            store.ts                  # StoreProvider
            token.ts                  # ITokenProvider
          user/
            token.ts                  # TokenModel
        utils/
          auth-events.ts              # session-expired event
          compose-providers.tsx       # provider composition helper
          error-message.ts            # API error message normalizer
          index.ts
          navigation.ts               # navigation helpers
          toastEmitter.ts             # imperative toast event bus
    query/
      package.json                    # @my/query
      tsconfig.json
      src/
        index.tsx
        common/
          client.tsx                  # getQueryClient + QueryProviders
          index.ts
    ui/
      src/
        i18n/
          core.ts                     # initI18n/setUILanguage/useUILanguage
          index.tsx
          locale.native.ts            # expo-localization device locale
          locale.ts                   # web navigator locale
          locales/
            en.ts
            index.ts                  # lazy locale loading
            tr.ts
```

### Bağlantı Akışı

- `apps/*/utils/store-service.ts` + `provider-container.ts` platforma özel `StoreProvider` üretir.
- `app/provider/index.tsx` Tamagui + I18next + `LeCommonProviders` kurar.
- `LeCommonProviders` (`packages/common`) `TokenProvider`, `LanguageProvider`, `HttpClient`, `ServiceContainer` oluşturur; `QueryProviders` ve core context’leri compose eder.
- `ServiceBase`/`HttpClient` token ekleme, refresh ve 401 retry davranışını merkezileştirir.
- `@my/ui` i18n’i export eder; `useToastBridge` imperative `toastEmitter` olaylarını UI toast’una bağlar.

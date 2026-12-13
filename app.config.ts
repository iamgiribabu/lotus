import type { ConfigContext, ExpoConfig } from 'expo/config';

export default ({ config }: ConfigContext): ExpoConfig => {
  const prod = process.env.APP_ENV === 'prod';
  return {
    ...config,
    name: prod ? 'Lotus Boutique' : 'Lotus Dev',
    slug: config.slug ?? 'lotus',
    android: { ...config.android, package: prod ? 'com.lotusboutique.app' : 'com.lotusboutique.app.dev' },
  };
};

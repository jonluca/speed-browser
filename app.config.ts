import type { ConfigContext, ExpoConfig } from "expo/config";

const VERSION = "1.0.1";
const errorReportingDsn = process.env.EXPO_PUBLIC_SENTRY_DSN?.trim();
const nativeErrorReportingEnabled =
  Boolean(errorReportingDsn) &&
  (process.env.EAS_BUILD_PROFILE === "production" ||
    (process.env.EXPO_PUBLIC_ERROR_REPORTING_DEBUG === "true" &&
      process.env.EXPO_PUBLIC_ERROR_REPORTING_ENVIRONMENT === "verification"));

const getConfig = ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: "Speed Browser",
  slug: "speed-browser",
  version: VERSION,
  orientation: "portrait",
  icon: "./assets/images/icon.jpg",
  scheme: "speedbrowser",
  userInterfaceStyle: "automatic",
  ios: {
    ...config.ios,
    supportsTablet: false,
    bundleIdentifier: "com.jonluca.speedbrowser",
    appleTeamId: "F35YQQ5672",
    infoPlist: {
      ITSAppUsesNonExemptEncryption: false,
      NSAppTransportSecurity: {
        NSAllowsArbitraryLoadsInWebContent: true,
      },
    },
    privacyManifests: {
      NSPrivacyCollectedDataTypes: [
        {
          NSPrivacyCollectedDataType: "NSPrivacyCollectedDataTypeCrashData",
          NSPrivacyCollectedDataTypeLinked: false,
          NSPrivacyCollectedDataTypeTracking: false,
          NSPrivacyCollectedDataTypePurposes: ["NSPrivacyCollectedDataTypePurposeAppFunctionality"],
        },
      ],
      NSPrivacyAccessedAPITypes: [
        {
          NSPrivacyAccessedAPIType: "NSPrivacyAccessedAPICategoryUserDefaults",
          NSPrivacyAccessedAPITypeReasons: ["CA92.1"],
        },
        {
          NSPrivacyAccessedAPIType: "NSPrivacyAccessedAPICategorySystemBootTime",
          NSPrivacyAccessedAPITypeReasons: ["35F9.1"],
        },
        {
          NSPrivacyAccessedAPIType: "NSPrivacyAccessedAPICategoryFileTimestamp",
          NSPrivacyAccessedAPITypeReasons: ["C617.1"],
        },
      ],
    },
  },
  android: {
    package: "com.jonluca.speedbrowser",
    predictiveBackGestureEnabled: false,
  },
  plugins: [
    ...(config.plugins ?? []),
    [
      "@sentry/react-native/expo",
      {
        url: process.env.SENTRY_URL || "https://http--watchtrader-errors--7rqh4vysrzq7.y8cdxt7gqw.code.run/",
        organization: process.env.SENTRY_ORG || "jonluca-apps",
        project: process.env.SENTRY_PROJECT || "speed-browser",
        // The native SDK must start before the JS bundle to catch startup crashes.
        useNativeInit: nativeErrorReportingEnabled,
        disableAutoUpload: !nativeErrorReportingEnabled || process.env.SENTRY_UPLOAD_DISABLED === "true",
        options: {
          dsn: errorReportingDsn || "",
          enabled: nativeErrorReportingEnabled,
          environment: process.env.EXPO_PUBLIC_ERROR_REPORTING_ENVIRONMENT || "production",
          sendDefaultPii: false,
          maxBreadcrumbs: 0,
          tracesSampleRate: 0,
          enableAutoBreadcrumbTracking: false,
          sendClientReports: false,
          enableLogs: false,
          enableAutoSessionTracking: false,
          enableAutoPerformanceTracing: false,
          enableAppStartTracking: false,
          enableNativeFramesTracking: false,
          enableStallTracking: false,
          enableUserInteractionTracing: false,
          enableCaptureFailedRequests: false,
          attachScreenshot: false,
          attachViewHierarchy: false,
          reportAccessibilityIdentifier: false,
          replaysSessionSampleRate: 0,
          replaysOnErrorSampleRate: 0,
        },
      },
    ],
    [
      "expo-build-properties",
      {
        ios: {
          deploymentTarget: "16.4",
        },
      },
    ],
    "expo-router",
    "expo-sqlite",
    [
      "expo-splash-screen",
      {
        image: "./assets/images/splash.png",
        imageWidth: 160,
        resizeMode: "contain",
        backgroundColor: "#F2F2F7",
        dark: {
          image: "./assets/images/splash.png",
          backgroundColor: "#000000",
        },
      },
    ],
  ],
  experiments: {
    typedRoutes: true,
    reactCompiler: true,
  },
  extra: {
    errorReportingEnabled: nativeErrorReportingEnabled,
    ...config.extra,
    eas: {
      projectId: "96001efc-45a2-4466-bf5c-8b581020d805",
    },
  },
  owner: "jonluca",
});

export default getConfig;

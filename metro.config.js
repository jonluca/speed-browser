const { getSentryExpoConfig } = require("@sentry/react-native/metro");
const path = require("path");

const projectRoot = __dirname;
const config = getSentryExpoConfig(projectRoot);

config.resolver.nodeModulesPaths = [...config.resolver.nodeModulesPaths, path.join(projectRoot, "node_modules")];

module.exports = config;

// Expo's default Metro config, plus one rule: the Khatwa trial font files are git-ignored (D82), so a
// checkout without them (CI) resolves them to an empty module and the app uses the system font.
const fs = require('node:fs');
const path = require('node:path');
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);
const resolve = config.resolver.resolveRequest;
config.resolver.resolveRequest = (context, name, platform) => {
  if (/AllRoundGothic-\w+\.otf$/.test(name)) {
    const file = path.resolve(path.dirname(context.originModulePath), name);
    if (!fs.existsSync(file)) return { type: 'empty' };
  }
  return (resolve ?? context.resolveRequest)(context, name, platform);
};
module.exports = config;

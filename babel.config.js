module.exports = function(api) {
  api.cache(true);
  return {
    // babel-preset-expo (SDK 54+) agrega automaticamente el plugin de
    // react-native-worklets/reanimated 4, por eso ya no se declara aqui.
    presets: ['babel-preset-expo'],
  };
};

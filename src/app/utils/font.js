import pixel from './pixel';

export const INTER = {
  100: 'Inter_100Thin',
  200: 'Inter_200ExtraLight',
  300: 'Inter_300Light',
  400: 'Inter_400Regular',
  500: 'Inter_500Medium',
  600: 'Inter_600SemiBold',
  700: 'Inter_700Bold',
  800: 'Inter_800ExtraBold',
  900: 'Inter_900Black',
};
export const SORA = {
  100: 'Sora-Thin',
  200: 'Sora-ExtraLight',
  300: 'Sora-Light',
  400: 'Sora-Regular',
  500: 'Sora-Medium',
  600: 'Sora-SemiBold',
  700: 'Sora-Bold',
  800: 'Sora-ExtraBold',
};
function font(font, size, color = '#003970') {
  return {
    fontFamily: SORA[font],
    fontSize: pixel(size),
    color,
    fontWeight: font.toString(),
  };
}

export function sora(font, size, color = '#003970') {
  return {
    fontFamily: SORA[font],
    fontSize: pixel(size),
    color,
    fontWeight: font.toString(),
  };
}

export default font;

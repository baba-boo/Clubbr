import { useMemo } from 'react';
import { useWindowDimensions } from 'react-native';
import { breakpoints, type BreakpointName } from './tokens';

/**
 * Returns the active breakpoint name from window width (design spec widths).
 */
export function useBreakpoint(): BreakpointName {
  const { width } = useWindowDimensions();

  return useMemo(() => {
    if (width >= breakpoints.largeDesktop) return 'largeDesktop';
    if (width >= breakpoints.desktop) return 'desktop';
    if (width >= breakpoints.tablet) return 'tablet';
    if (width >= breakpoints.mobile) return 'mobile';
    if (width >= breakpoints.mobileSmall) return 'mobileSmall';
    return 'mobileSmall';
  }, [width]);
}

// The React source is compiled with its own JSX types, outside tweb's Solid program.
declare module 'liquid-glass' {
  import type {ComponentType} from 'react';

  export const GlassLayer: ComponentType<{
    material?: 'clear' | 'tinted',
    tint?: number,
    blur?: number,
    except?: string,
    swell?: boolean,
    pull?: boolean,
    optics?: {
      bendMode?: 'bezel' | 'radial',
      rimShine?: number,
      light?: number,
      saturation?: number
    }
  }>;
}

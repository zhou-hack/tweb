import {createElement} from 'react';
import {createPortal} from 'react-dom';
import {createRoot as createReactRoot} from 'react-dom/client';
import {GlassLayer} from 'liquid-glass';
import {createEffect, createRoot, onCleanup} from 'solid-js';
import type {GlassSurface} from '@components/liquidGlass';
import liteMode from '@helpers/liteMode';
import {appSettings} from '@stores/appSettings';
import appChatBackground from '@components/chat/bubbles/chatBackground';

export function renderGlass(host: HTMLElement, surface: GlassSurface) {
  return createRoot((dispose) => {
    // A portal leaves the editor, translated labels and native event handlers owned by tweb.
    const root = createReactRoot(document.createDocumentFragment());
    host.dataset.glassHost = '';
    const measure = () => host.dispatchEvent(new Event('glass-measure'));
    const unsubscribe = appChatBackground.onActiveGradientRendererChange(measure);
    appChatBackground.element.addEventListener('transitionend', measure);
    const button = surface === 'button' || surface === 'tinted';
    createEffect(() => {
      const layer = createElement(GlassLayer, {
        material: surface === 'tinted' ? 'tinted' : 'clear',
        tint: appSettings.increaseContrast ? 1 : surface === 'card' ? 0.66 : 0.79,
        blur: button ? 3 : 5,
        optics: button ? undefined : {bendMode: 'bezel', rimShine: 0.65, light: 0.32, saturation: 1.2},
        // Sample only the wallpaper, never the message history, login fields or floating menus.
        except: 'body > :not([data-glass-wallpaper])',
        swell: button && liteMode.isAvailable('motion'),
        pull: false
      });
      root.render(createPortal(layer, host));
    });
    onCleanup(() => {
      unsubscribe();
      appChatBackground.element.removeEventListener('transitionend', measure);
      root.unmount();
      delete host.dataset.glassHost;
    });
    return dispose;
  });
}

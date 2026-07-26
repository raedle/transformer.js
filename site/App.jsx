import { Theme } from '@astryxdesign/core';
// Pre-built by `npm run build:theme` from site/theme.js. Editing theme.js requires
// re-running that command; the generated files are checked in so a clean clone
// builds without the CLI.
import { calibrationManualTheme } from './calibration-manual.js';
import { Header, byRoute, useColorMode, useRoute } from './chrome.jsx';
import { Overview } from './Overview.jsx';

import { Lab } from './pages/Lab.jsx';
import { Gestures } from './pages/Gestures.jsx';
import { Controls } from './pages/Controls.jsx';
import { CustomRenderer } from './pages/CustomRenderer.jsx';
import { Constellation } from './pages/Constellation.jsx';
import { StickerWorkshop } from './pages/StickerWorkshop.jsx';
import { DomFocusAtlas } from './pages/DomFocusAtlas.jsx';
import { CanvasFocusAtlas } from './pages/CanvasFocusAtlas.jsx';
import { ReactComponents } from './pages/ReactComponents.jsx';
import { ReactHooks } from './pages/ReactHooks.jsx';
import { ReactScene } from './pages/ReactScene.jsx';
import { ReactFocusAtlas } from './pages/ReactFocusAtlas.jsx';
import { SemanticMediaFocus } from './pages/SemanticMediaFocus.jsx';
import { SemanticSignalGarden } from './pages/SemanticSignalGarden.jsx';

import './demos/demos.css';
import './pages/pages.css';

const COMPONENTS = {
    Lab, Gestures, Controls, CustomRenderer, Constellation, StickerWorkshop,
    DomFocusAtlas, CanvasFocusAtlas, ReactComponents, ReactHooks, ReactScene,
    ReactFocusAtlas, SemanticMediaFocus, SemanticSignalGarden
};

export function App() {
    const route = useRoute();
    const [mode, cycleMode] = useColorMode();
    const page = byRoute(route);
    const Page = page && COMPONENTS[page.file];

    return (
        <Theme theme={calibrationManualTheme} mode={mode}>
            {/*
              * Astryx's Theme wrapper sets `color-scheme: light dark` on itself, which
              * overrides anything set on <html>. Since every token is a CSS light-dark()
              * pair, an explicit mode has to be re-asserted INSIDE the wrapper.
              */}
            <div className="cm-root"
                style={{ colorScheme: mode === 'system' ? 'light dark' : mode }}>
                <Header route={route} mode={mode} onCycleMode={cycleMode} />
                {Page ? <Page key={page.route} page={page} /> : <Overview />}
            </div>
        </Theme>
    );
}

import { Theme } from '@astryxdesign/core';
// Pre-built by `astryx theme build site/theme.js`. Editing theme.js requires
// re-running that command; the generated files are checked in so a clean clone
// builds without the CLI.
import { calibrationManualTheme } from './calibration-manual.js';
import { DEMOS, Header, useColorMode, useRoute } from './chrome.jsx';
import { Overview } from './Overview.jsx';

import { Atlas } from './demos/Atlas.jsx';
import { Plate } from './demos/Plate.jsx';
import { Schematic } from './demos/Schematic.jsx';
import { Specimens } from './demos/Specimens.jsx';
import { Orrery } from './demos/Orrery.jsx';
import { Caliper } from './demos/Caliper.jsx';

import './demos/demos.css';

const PAGES = { atlas: Atlas, plate: Plate, schematic: Schematic, specimens: Specimens, orrery: Orrery, caliper: Caliper };

export function App() {
    const route = useRoute();
    const [mode, cycleMode] = useColorMode();
    const demo = DEMOS.find((d) => d.slug === route);
    const Page = demo && PAGES[demo.slug];

    return (
        <Theme theme={calibrationManualTheme} mode={mode}>
            {/*
              * Astryx's Theme wrapper sets `color-scheme: light dark` on itself, which
              * overrides anything set on <html>. Since every token is a CSS light-dark()
              * pair, that means an explicit mode has to be re-asserted INSIDE the wrapper
              * or the content keeps following the OS while the page background follows
              * the toggle.
              */}
            <div className="cm-root"
                style={{ colorScheme: mode === 'system' ? 'light dark' : mode }}>
                <Header route={route} mode={mode} onCycleMode={cycleMode} />
                {Page ? <Page key={demo.slug} demo={demo} /> : <Overview />}
            </div>
        </Theme>
    );
}

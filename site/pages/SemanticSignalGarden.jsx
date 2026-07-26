import { useRef } from 'react';
import { Band, DemoShell } from '../chrome.jsx';

/** STUB — replaced by the page build. */
export function SemanticSignalGarden({ page }) {
    const stageRef = useRef(null);
    return (
        <DemoShell page={page} stageRef={stageRef} instruments={false}
            rail={<section><h4>Status</h4><p className="cm-note">Page under construction.</p></section>}
            docs={<Band label={page.index} title={page.title}><p>{page.blurb}</p></Band>} />
    );
}

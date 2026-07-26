import { useMemo, useState } from 'react';
import hljs from 'highlight.js/lib/core';
import javascript from 'highlight.js/lib/languages/javascript';
import xml from 'highlight.js/lib/languages/xml';
import bash from 'highlight.js/lib/languages/bash';
import css from 'highlight.js/lib/languages/css';

hljs.registerLanguage('javascript', javascript);
hljs.registerLanguage('xml', xml);
hljs.registerLanguage('bash', bash);
hljs.registerLanguage('css', css);

export function highlight(code, lang = 'javascript') {
    try {
        return hljs.highlight(code, { language: lang }).value;
    } catch {
        return code.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }
}

export function langFor(name) {
    if (/\.css$/.test(name)) return 'css';
    if (/\.(html|svg)$/.test(name)) return 'xml';
    if (/\.(sh|bash)$/.test(name)) return 'bash';
    return 'javascript';
}

/** A titled, copyable code plate. */
export function CodeBox({ code, lang = 'javascript', label }) {
    const [copied, setCopied] = useState(false);
    const html = useMemo(() => highlight(code, lang), [code, lang]);

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(code);
            setCopied(true);
            setTimeout(() => setCopied(false), 1400);
        } catch {
            // Clipboard blocked; the code is on screen either way.
        }
    };

    return (
        <figure className="cm-codebox">
            <figcaption>
                <span className="lang">{label || lang}</span>
                <button onClick={copy}>{copied ? 'copied' : 'copy'}</button>
            </figcaption>
            <pre><code dangerouslySetInnerHTML={{ __html: html }} /></pre>
        </figure>
    );
}

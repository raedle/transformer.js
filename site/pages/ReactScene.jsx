import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { TransformSceneProvider, Transformable } from '../../src/react.js';
import { Band, DemoShell, Readout, ifChanged, useTicker } from '../chrome.jsx';

import ownSource from './ReactScene.jsx?raw';
import './cluster-c.css';

/**
 * 11 · React Scene.
 *
 * One TransformSceneProvider, one managed TransformScene, and a user-editable
 * tree of nested Transformables joined to it through context. Each Transformable
 * provides itself as `parent` to whatever renders inside it, so React children
 * mounting and unmounting IS scene membership changing — parents register before
 * children because a child's binding is gated on `ready`.
 *
 * The rail proves the bookkeeping: scene.size tracks the React node count live,
 * and the selected node's managed chain comes from getTransformHierarchy(),
 * which in a scene follows the declared parent links instead of walking the DOM.
 */

const KINDS = ['frame', 'panel', 'chip', 'tag'];
const SIZES = { frame: [300, 210], panel: [190, 132], chip: [110, 74], tag: [62, 42] };
const ROOT_POS = [
    { left: '10%', top: '14%' },
    { left: '52%', top: '44%' },
    { left: '38%', top: '10%' },
    { left: '14%', top: '58%' }
];

/* Pure tree helpers over {id, kind, children} nodes. */
const countTree = (nodes) => nodes.reduce((n, node) => n + 1 + countTree(node.children), 0);
const depthOf = (nodes, id, depth = 0) => {
    for (const node of nodes) {
        if (node.id === id) return depth;
        const d = depthOf(node.children, id, depth + 1);
        if (d !== -1) return d;
    }
    return -1;
};
const mapTree = (nodes, fn) => nodes.map(fn).filter(Boolean);
const withChild = (nodes, parentId, child) => mapTree(nodes, (node) => (
    node.id === parentId
        ? { ...node, children: [...node.children, child] }
        : { ...node, children: withChild(node.children, parentId, child) }
));
const without = (nodes, id) => mapTree(nodes, (node) => (
    node.id === id ? null : { ...node, children: without(node.children, id) }
));

function Node({ node, index, depth, selected, onTransformer }) {
    const [width, height] = SIZES[node.kind];
    const position = depth === 0
        ? ROOT_POS[index % ROOT_POS.length]
        : { left: 18 + index * 40, top: 32 + index * 26 };

    return (
        <Transformable
            className="rsc-node"
            data-kind={node.kind}
            data-node={node.id}
            data-label={`${node.kind}·${node.id}`}
            data-selected={selected === node.id}
            options={{ pan: true, pinch: true, rotate: true }}
            onTransformer={(t) => onTransformer(node.id, t)}
            style={{ ...position, width, height }}>
            <i className="rsc-tab">{node.kind} #{node.id}</i>
            {node.children.map((child, i) => (
                <Node key={child.id} node={child} index={i} depth={depth + 1}
                    selected={selected} onTransformer={onTransformer} />
            ))}
        </Transformable>
    );
}

export function ReactScene({ page }) {
    const stageRef = useRef(null);
    const [stageEl, setStageEl] = useState(null);

    const idSeq = useRef(5);
    const [tree, setTree] = useState([
        {
            id: 1, kind: 'frame', children: [
                { id: 2, kind: 'panel', children: [{ id: 3, kind: 'chip', children: [] }] }
            ]
        },
        { id: 4, kind: 'frame', children: [{ id: 5, kind: 'panel', children: [] }] }
    ]);
    const [selected, setSelected] = useState(3);
    const [scene, setScene] = useState(null);
    const transformers = useRef(new Map());
    const [live, setLive] = useState({});

    useEffect(() => { setStageEl(stageRef.current); }, []);

    const onNodeTransformer = (id, transformer) => {
        transformers.current.set(id, transformer);
    };

    const selectedDepth = selected === null ? -1 : depthOf(tree, selected);

    const addChild = () => {
        if (selected === null || selectedDepth === -1 || selectedDepth >= 3) return;
        const child = { id: ++idSeq.current, kind: KINDS[selectedDepth + 1], children: [] };
        setTree((prev) => withChild(prev, selected, child));
    };
    const addFrame = () => {
        const frame = { id: ++idSeq.current, kind: 'frame', children: [] };
        setTree((prev) => [...prev, frame]);
        setSelected(frame.id);
    };
    const removeSelected = () => {
        if (selected === null) return;
        setTree((prev) => without(prev, selected));
        setSelected(null);
    };

    // Innermost node under the pointer wins the selection; capture phase so a
    // drag that never bubbles a click still selects.
    const onLayerPointerDown = (event) => {
        const hit = event.target.closest('.rsc-node');
        if (hit) setSelected(Number(hit.dataset.node));
    };

    useTicker(() => {
        const t = selected === null ? null : transformers.current.get(selected);
        let chain = '—';
        if (t && !t._destroyed && t.element && t.element.isConnected && t._scene) {
            chain = t.getTransformHierarchy()
                .map((entry) => entry.transformer.element.dataset.label)
                .join(' › ');
        }
        setLive(ifChanged({
            size: scene && !scene._destroyed ? scene.size : 0,
            reactNodes: countTree(tree),
            layoutValid: scene && !scene._destroyed ? String(scene.layoutValid) : '—',
            chain
        }));
    });

    const layer = (
        <div className="rx-layer" onPointerDownCapture={onLayerPointerDown}>
            <TransformSceneProvider onScene={setScene}>
                {tree.map((node, i) => (
                    <Node key={node.id} node={node} index={i} depth={0}
                        selected={selected} onTransformer={onNodeTransformer} />
                ))}
            </TransformSceneProvider>
        </div>
    );

    return (
        <>
            <DemoShell
                page={page}
                stageRef={stageRef}
                source={{ 'ReactScene.jsx': ownSource }}
                rail={
                    <>
                        <section>
                            <h4>Managed hierarchy</h4>
                            <p className="cm-note">
                                Click a node to select it, drag to move it — a parent
                                carries its subtree, children stay individually draggable.
                                Nesting runs frame › panel › chip › tag, four levels.
                            </p>
                            <div className="cm-controls">
                                <button className="cm-btn" onClick={addChild}
                                    disabled={selected === null || selectedDepth >= 3}>
                                    add child
                                </button>
                                <button className="cm-btn" onClick={addFrame}>add frame</button>
                                <button className="cm-btn" onClick={removeSelected}
                                    disabled={selected === null}>
                                    remove
                                </button>
                            </div>
                        </section>
                        <section>
                            <h4>Scene ledger</h4>
                            <Readout rows={[
                                ['scene.size', live.size ?? '—', true],
                                ['react nodes', live.reactNodes ?? '—'],
                                ['layout valid', live.layoutValid ?? '—'],
                                ['selected', selected === null ? '—' : `#${selected} (depth ${selectedDepth})`]
                            ]} />
                        </section>
                        <section>
                            <h4>Managed chain</h4>
                            <p className="rsc-chain">
                                {live.chain && live.chain !== '—'
                                    ? live.chain.split(' › ').map((part, i) => (
                                        <span key={i}>{i > 0 && ' › '}<b>{part}</b></span>
                                    ))
                                    : 'select a node'}
                            </p>
                            <p className="cm-note">
                                getTransformHierarchy() on the selected member — in a scene
                                this follows declared parent links, no DOM walk.
                            </p>
                        </section>
                        <section>
                            <h4>Layout contract</h4>
                            <div className="cm-controls">
                                <button className="cm-btn"
                                    onClick={() => scene && scene.refreshLayout()}>
                                    refreshLayout()
                                </button>
                                <button className="cm-btn"
                                    onClick={() => scene && scene.invalidateLayout()}>
                                    invalidateLayout()
                                </button>
                            </div>
                            <p className="cm-note" style={{ marginTop: 8 }}>
                                A scene measures layout at registration and on refresh, never
                                per conversion. After outside layout changes (resize, reflow,
                                reparenting) it must be told: refresh measures now, invalidate
                                defers one measure to the next conversion that needs it.
                            </p>
                        </section>
                    </>
                }
                docs={
                    <Band label="11 / React Scene" title="Mounting is membership" accent={page.accent}>
                        <p>
                            By default the transform hierarchy is the DOM: every coordinate
                            conversion walks parent elements to find ancestors. A managed{' '}
                            <code>TransformScene</code> replaces the walk with declared
                            parent links — and <code>TransformSceneProvider</code> maps that
                            declaration onto the one structure React already maintains.
                            Each <code>&lt;Transformable&gt;</code> provides itself as{' '}
                            <code>parent</code> to everything rendered inside it, so
                            mounting a child registers it under its enclosing transformable
                            and unmounting removes it. The <i>add child</i> and{' '}
                            <i>remove</i> buttons are ordinary React state updates; watch{' '}
                            <code>scene.size</code> track the node count as the tree edits.
                        </p>
                        <p>
                            Ordering is the subtle part: a scene requires parents to be
                            members before their children register, but React resolves
                            bindings asynchronously. The context carries a{' '}
                            <code>ready</code> flag alongside the parent transformer, and a
                            child's <code>useInteract</code> simply waits for it — so an
                            arbitrarily deep chain registers top-down no matter how the
                            effects interleave. The managed-chain readout shows the result:
                            the selected node's <code>getTransformHierarchy()</code> follows
                            the declared links root-first, which is also why dragging a
                            frame carries its subtree while the innermost node under the
                            pointer still wins its own gesture.
                        </p>
                        <p>
                            The trade a scene makes is ceremony for guarantees: no
                            conversion ever walks the DOM or reads geometry, because layout
                            is measured once per member at registration. In exchange it must
                            be told when the outside world moves —{' '}
                            <code>refreshLayout()</code> re-measures root-first now,{' '}
                            <code>invalidateLayout()</code> marks the measurements stale so
                            the next conversion that needs them pays once. Under
                            StrictMode's development double-mount the provider's first scene
                            is destroyed with the first effect pass; it detects that and
                            issues a replacement, and every member rebinds against it —
                            which is why <code>scene.size</code> is correct after the
                            deliberate remount. One caveat is visible only in development:
                            StrictMode also double-invokes the effects of members added{' '}
                            <i>later</i>, and both passes currently register with the scene,
                            so the ledger can run ahead of the node count in dev. The
                            production build registers each member exactly once.
                        </p>
                    </Band>
                }
            />
            {stageEl && createPortal(layer, stageEl)}
        </>
    );
}

'use client';

import { useEffect, useState } from 'react';
import type { CharacterJson } from 'hanzi-writer';

export default function HanziStrokes({ character, size = 40 }: { character: string; size?: number }) {
  const [strokes, setStrokes] = useState<string[] | null>(null);

  useEffect(() => {
    let cancelled = false;

    // 按需在浏览器加载笔画数据，避免服务端渲染依赖浏览器环境。
    import('hanzi-writer').then(({ default: HanziWriter }) => HanziWriter.loadCharacterData(character))
      .then((data) => { if (!cancelled && data) setStrokes(data.strokes); })
      .catch(() => { if (!cancelled) setStrokes([]); });

    return () => { cancelled = true; };
  }, [character]);

  if (strokes === null) return <span className="stroke-status" aria-label={`${character}笔顺加载中`}>加载中</span>;
  if (!strokes.length) return <span className="stroke-status">笔顺暂不可用</span>;

  return <div className="hanzi-strokes" aria-label={`${character}笔顺，共${strokes.length}画`}>
    {strokes.map((_, index) => <svg key={index} width={size} height={size} viewBox="0 0 1024 1024" role="img" aria-label={`第${index + 1}笔`}>
      <g transform="scale(1, -1) translate(0, -900)">
        {strokes.map((path, pathIndex) => <path key={pathIndex} d={path} fill={pathIndex > index ? '#f0f0f0' : pathIndex === index ? '#ef4444' : '#283c35'} />)}
      </g>
    </svg>)}
  </div>;
}

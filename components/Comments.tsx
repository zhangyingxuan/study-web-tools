'use client';

import { useEffect, useRef } from 'react';
import 'artalk/Artalk.css';

export default function Comments() {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let disposed = false;
    let instance: { destroy: () => void } | undefined;

    // 仅在浏览器加载 Artalk，并在组件卸载时销毁实例，避免重复挂载。
    import('artalk').then(({ default: Artalk }) => {
      if (disposed || !container.current) return;
      instance = Artalk.init({
        el: container.current,
        server: '/artalk',
        site: process.env.NEXT_PUBLIC_ARTALK_SITE || '小鹿练习室',
        pageKey: '/',
        pageTitle: '小鹿练习室',
      });
    });

    return () => {
      disposed = true;
      instance?.destroy();
    };
  }, []);

  return <div ref={container} />;
}

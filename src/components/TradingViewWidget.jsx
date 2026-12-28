import React, { useEffect, useRef } from 'react';

// Pass a config defined outside the component: a new object reloads the widget.
export default function TradingViewWidget({ type, config, language, height }) {
  const hostRef = useRef(null);

  useEffect(() => {
    const container = document.createElement('div');
    container.className = 'tradingview-widget-container';
    container.style.height = '100%';

    const widget = document.createElement('div');
    widget.className = 'tradingview-widget-container__widget';

    const script = document.createElement('script');
    script.src = `https://s3.tradingview.com/external-embedding/embed-widget-${type}.js`;
    script.async = true;
    script.textContent = JSON.stringify({
      ...config,
      locale: language === 'en' ? 'en' : 'zh_CN'
    });

    container.append(widget, script);
    hostRef.current.append(container);

    return () => container.remove();
  }, [type, config, language]);

  return <div ref={hostRef} className="w-full overflow-hidden" style={{ height }} />;
}

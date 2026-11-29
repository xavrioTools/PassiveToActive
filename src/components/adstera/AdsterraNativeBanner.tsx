import { useEffect, useRef } from 'react';

const NATIVE_CONTAINER_ID = 'container-eaf09fd8d1a5c18faa11a8f9cf376a3a';
const NATIVE_SCRIPT_SRC = 'https://bauval.org/21/eaf09fd8d1a5c18faa11a8f9cf376a3a';

const AdsterraNativeBanner = () => {
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    // Duplicate script ya extra nodes se bachne ke liye wrapper clean karein
    wrapper.innerHTML = '';

    const adContainer = document.createElement('div');
    adContainer.id = NATIVE_CONTAINER_ID;
    wrapper.appendChild(adContainer);

    const script = document.createElement('script');
    script.async = true;
    script.fetchPriority = 'high';
    script.setAttribute('data-cfasync', 'false');
    script.src = NATIVE_SCRIPT_SRC;

    wrapper.appendChild(script);

    return () => {
      wrapper.innerHTML = '';
    };
  }, []);

  return (
    <div className="w-full max-w-full my-4 overflow-x-hidden flex justify-center items-center">
      <div ref={wrapperRef} className="w-full max-w-full" />
    </div>
  );
};

export default AdsterraNativeBanner;
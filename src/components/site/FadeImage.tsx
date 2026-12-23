import { useEffect, useRef, useState } from "react";
import type { ComponentProps, SyntheticEvent } from "react";

type FadeImageProps = ComponentProps<"img">;
type ImageLoadState = {
  source: string | undefined;
  retryAttempted: boolean;
  failed: boolean;
};

const FALLBACK_IMAGE = "/images/white-image-placeholder.svg";

function withRetryParameter(source: string) {
  const hashIndex = source.indexOf("#");
  const pathAndQuery = hashIndex === -1 ? source : source.slice(0, hashIndex);
  const hash = hashIndex === -1 ? "" : source.slice(hashIndex);

  return `${pathAndQuery}${pathAndQuery.includes("?") ? "&" : "?"}image_retry=1${hash}`;
}

export function FadeImage({ src, className = "", onLoad, onError, ...props }: FadeImageProps) {
  const imageRef = useRef<HTMLImageElement>(null);
  const [loadedSource, setLoadedSource] = useState<string | undefined>();
  const [loadState, setLoadState] = useState<ImageLoadState>({
    source: undefined,
    retryAttempted: false,
    failed: false,
  });
  const currentLoadState =
    loadState.source === src ? loadState : { source: src, retryAttempted: false, failed: false };
  const displayedSource = currentLoadState.failed
    ? FALLBACK_IMAGE
    : currentLoadState.retryAttempted && src
      ? withRetryParameter(src)
      : src;
  const loaded = Boolean(src) && loadedSource === src;

  useEffect(() => {
    setLoadState({ source: src, retryAttempted: false, failed: false });
    setLoadedSource(undefined);

    const image = imageRef.current;
    if (src && image?.complete && image.naturalWidth > 0) {
      setLoadedSource(src);
    }
  }, [src]);

  const handleLoad = (event: SyntheticEvent<HTMLImageElement>) => {
    if (src) setLoadedSource(src);
    onLoad?.(event);
  };

  const handleError = (event: SyntheticEvent<HTMLImageElement>) => {
    if (displayedSource !== FALLBACK_IMAGE && src) {
      setLoadState((current) => {
        const state =
          current.source === src ? current : { source: src, retryAttempted: false, failed: false };

        return state.retryAttempted
          ? { ...state, failed: true }
          : { ...state, retryAttempted: true };
      });
    }
    onError?.(event);
  };

  return (
    <img
      {...props}
      ref={imageRef}
      src={displayedSource}
      onLoad={handleLoad}
      onError={handleError}
      data-image-loaded={loaded}
      className={`${className} image-fade${loaded ? " image-fade-loaded" : ""}`.trim()}
    />
  );
}

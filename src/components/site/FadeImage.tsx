import { useEffect, useRef, useState } from "react";
import type { ComponentProps, SyntheticEvent } from "react";

type FadeImageProps = ComponentProps<"img">;

export function FadeImage({ src, className = "", onLoad, onError, ...props }: FadeImageProps) {
  const imageRef = useRef<HTMLImageElement>(null);
  const [loadedSource, setLoadedSource] = useState<string | undefined>();
  const loaded = Boolean(src) && loadedSource === src;

  useEffect(() => {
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
    if (src) setLoadedSource(src);
    onError?.(event);
  };

  return (
    <img
      {...props}
      ref={imageRef}
      src={src}
      onLoad={handleLoad}
      onError={handleError}
      data-image-loaded={loaded}
      className={`${className} image-fade${loaded ? " image-fade-loaded" : ""}`.trim()}
    />
  );
}

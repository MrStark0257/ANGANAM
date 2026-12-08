import React, { useEffect, useState } from 'react';

interface ProgressiveImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
}

export const ProgressiveImage: React.FC<ProgressiveImageProps> = ({
  src,
  alt,
  className = '',
  ...rest
}) => {
  const [decodedSrc, setDecodedSrc] = useState(src);
  const [isReady, setIsReady] = useState(true);

  useEffect(() => {
    let active = true;
    const loader = new Image();
    loader.src = src;

    const finish = () => {
      if (!active) return;
      setDecodedSrc(src);
      setIsReady(true);
    };

    if (typeof loader.decode === 'function') {
      loader
        .decode()
        .then(finish)
        .catch(finish);
    } else {
      loader.onload = finish;
      loader.onerror = finish;
    }

    return () => {
      active = false;
    };
  }, [src]);

  return (
    <img
      src={decodedSrc}
      alt={alt}
      className={`${className} transition-opacity duration-300 ${isReady ? 'opacity-100' : 'opacity-80'}`}
      {...rest}
    />
  );
};

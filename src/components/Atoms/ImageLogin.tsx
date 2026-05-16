import React from 'react';

interface ImageLoginProps {
    imageUrl: string;
  }
  const ImageLogin: React.FC<ImageLoginProps> = ({ imageUrl })=> {
  return (
    <div className="h-screen flex items-center justify-center">
      <img src={imageUrl} alt="Full screen" className="h-full" />
    </div>
  );
};

export default ImageLogin;
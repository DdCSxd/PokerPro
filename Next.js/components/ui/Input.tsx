// Input primitive — wrapper para inputs estilizados
import React from 'react';

export const Input = (props: React.InputHTMLAttributes<HTMLInputElement>) => {
  return <input {...props} />;
};

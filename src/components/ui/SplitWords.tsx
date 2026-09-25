import React, { Children, isValidElement, type ReactNode } from 'react';

export const SplitWords = ({ children }: { children: ReactNode }) => {
  return Children.map(children, (child, index) => {
    if (typeof child === 'string') {
      const tokens = child.split(/(\s+)/);
      return tokens.map((token, i) => {
        if (token.trim() === '') return token;
        return <span key={`${index}-${i}`} className="split-word inline-block">{token}</span>;
      });
    }
    if (isValidElement(child)) {
      if (child.type === 'br') return child; // Do not wrap <br/> elements to preserve line breaks
      return <span key={index} className="split-word inline-block">{child}</span>;
    }
    return child;
  });
};

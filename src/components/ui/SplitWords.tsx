import React, { Children, isValidElement, type ReactNode } from 'react';

export const SplitWords = ({ children }: { children: ReactNode }) => {
  return Children.map(children, (child, index) => {
    if (typeof child === 'string') {
      const tokens = child.split(/(\s+)/);
      return tokens.map((token, i) => {
        if (token.trim() === '') return token;
        return <span key={`${index}-${i}`} className="scrub-word opacity-20 inline-block">{token}</span>;
      });
    }
    if (isValidElement(child)) {
      return <span key={index} className="scrub-word opacity-20 inline-block">{child}</span>;
    }
    return child;
  });
};

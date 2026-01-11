import { useState, useEffect } from 'react';
import { BaseNode } from './BaseNode';

export const TextNode = ({ data }) => {
  const [text, setText] = useState('');
  const [vars, setVars] = useState([]);

  useEffect(() => {
    const matches = [...text.matchAll(/{{\s*(\w+)\s*}}/g)];
    setVars([...new Set(matches.map((m) => m[1]))]);
  }, [text]);

  return (
    <BaseNode title="Text" inputs={vars} outputs={['out']}>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{ width: '100%', minHeight: '60px' }}
      />
    </BaseNode>
  );
};

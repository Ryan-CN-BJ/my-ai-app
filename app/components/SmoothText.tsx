// components/SmoothText.tsx
import  { useState, useEffect } from 'react';

export default function SmoothText({ text }: { text: string }) {
  const [displayedText, setDisplayedText] = useState('');

  useEffect(() => {
    // 如果当前显示的字数少于实际接收到的字数，说明需要继续“蹦字”
    if (text.length > displayedText.length) {
      const nextCharIndex = displayedText.length;
      
      const timeout = setTimeout(() => {
        // 每次只多显示 1 个字符
        setDisplayedText(text.slice(0, nextCharIndex + 1));
      }, 25); // 👈 25ms 是最符合人类视觉舒适度的逐字弹出速度

      return () => clearTimeout(timeout);
    }
  }, [text, displayedText]);

  return <span className="whitespace-pre-wrap">{displayedText}</span>;
}
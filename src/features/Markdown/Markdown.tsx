import { FC, useMemo } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import s from './Markdown.module.scss'

interface MarkdownProps {
  content: string
  className?: string
}

export const Markdown: FC<MarkdownProps> = ({ content, className }) => {
  const processedContent = useMemo(() => {
    // Заменяем дефисы на маркеры списка
    return content
      .replace(/–/g, '-') // Заменяем длинное тире на дефис
      .replace(/\r\n/g, '\n') // Нормализуем переносы строк
      .replace(/\n\s*-\s*/g, '\n- ') // Нормализуем форматирование списков
  }, [content])

  return (
    <div className={`${s.markdown} ${className || ''}`}>
      <ReactMarkdown remarkPlugins={[remarkGfm]}>
        {processedContent}
      </ReactMarkdown>
    </div>
  )
}

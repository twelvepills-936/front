import { FC } from 'react'
import { Markdown } from '@/features/Markdown/Markdown'
import { Container } from '@/shared/ui/Container/Container'
import s from './MDDescriptionBlock.module.scss'

type MDDescriptionBlockProps = {
  content: string
  title: string
}

export const MDDescriptionBlock: FC<MDDescriptionBlockProps> = (props) => {
  const { content, title } = props

  return (
    <div className={s.wrapper}>
      <Container>
        <h3 className={s.title}>{title}</h3>
      </Container>
      <div className={s.markdown_wrapper}>
        <Markdown content={content} />
      </div>
    </div>
  )
}

import type { Article, Room } from '../content/types'
export interface LayoutProps { room: Room; items: Article[]; open: (articleId: string) => void }

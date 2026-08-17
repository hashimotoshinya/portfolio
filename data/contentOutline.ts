import type { ContentSection } from '../types/content'

export const contentOutline: ContentSection[] = [
  {
    id: 'header',
    title: 'Header',
    description: 'サイト内の主要な場所へ移動するための共通領域です。',
    slots: [
      { id: 'site-name', label: '氏名またはロゴ', guidance: '表示する表記を決めて追加します。' },
      { id: 'navigation', label: 'ナビゲーション', guidance: '各セクションへのリンクを追加します。' },
    ],
  },
  {
    id: 'hero',
    title: 'Hero',
    description: '最初に氏名、職種、強みを伝える領域です。',
    slots: [
      { id: 'main-copy', label: 'メインコピー', guidance: '伝えたい人物像を一文で追加します。' },
      { id: 'sub-copy', label: '補足文', guidance: '主な技術や取り組みを短く追加します。' },
      { id: 'hero-actions', label: '導線ボタン', guidance: 'WorksとGitHubへのリンクを追加します。' },
    ],
  },
  {
    id: 'about',
    title: 'About',
    description: 'プロフィールと自己紹介を伝える領域です。',
    slots: [
      { id: 'profile-image', label: 'プロフィール画像', guidance: '公開許可を確認した画像とaltを追加します。' },
      { id: 'introduction', label: '自己紹介文', guidance: '経歴と現在の取り組みを整理して追加します。' },
    ],
  },
  {
    id: 'strengths',
    title: 'Strengths',
    description: '技術以外も含めた強みを示す領域です。',
    slots: [
      { id: 'strength-cards', label: '強みのカード', guidance: '強みごとの見出しと根拠となる説明を追加します。' },
    ],
  },
  {
    id: 'skills',
    title: 'Skills',
    description: '技術の使用経験を区分と具体例で示す領域です。',
    slots: [
      { id: 'skill-categories', label: '技術カテゴリ', guidance: 'カテゴリごとの技術と使用経験を追加します。' },
      { id: 'skill-details', label: '実装内容', guidance: '関連制作物と実装内容を追加します。' },
    ],
  },
  {
    id: 'works',
    title: 'Works',
    description: '制作実績を区分と担当内容で伝える領域です。',
    slots: [
      { id: 'work-image', label: '制作実績の画像', guidance: '公開可能な画像とaltを追加します。' },
      { id: 'work-summary', label: '概要と担当内容', guidance: '何を作り、何を担当したかを追加します。' },
      { id: 'work-details', label: '技術・工夫・テスト', guidance: '設計判断と品質担保の内容を追加します。' },
    ],
  },
  {
    id: 'career',
    title: 'Career',
    description: '技術者としての強みにつながる経験を伝える領域です。',
    slots: [
      { id: 'career-flow', label: '経験の流れ', guidance: '各経験が現在の強みへつながる説明を追加します。' },
    ],
  },
  {
    id: 'github',
    title: 'GitHub',
    description: '公開可能なリポジトリとGitHubプロフィールを案内する領域です。',
    slots: [
      { id: 'github-profile', label: 'GitHubプロフィール', guidance: 'プロフィールへのリンクを追加します。' },
      { id: 'repositories', label: '主要リポジトリ', guidance: '公開可能なリポジトリと説明を追加します。' },
    ],
  },
  {
    id: 'contact',
    title: 'Contact',
    description: '連絡方法を案内する領域です。',
    slots: [
      { id: 'contact-message', label: '案内文', guidance: '連絡を歓迎するメッセージを追加します。' },
      { id: 'contact-method', label: '連絡方法', guidance: '公開方針を決めた連絡先だけを追加します。' },
    ],
  },
  {
    id: 'footer',
    title: 'Footer',
    description: 'サイト末尾の共通領域です。',
    slots: [
      { id: 'footer-links', label: 'GitHubリンクとコピーライト', guidance: '公開時に必要な情報を追加します。' },
    ],
  },
]

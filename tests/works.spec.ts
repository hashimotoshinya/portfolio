import { describe, expect, it } from 'vitest'
import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { works } from '../data/works'

describe('制作実績の下書きデータ', () => {
  it('日付を持たず、区分を持つ', () => {
    expect(works).toHaveLength(9)
    expect(works.every((work) => work.classification.length > 0)).toBe(true)
    expect(works.every((work) => !('startDate' in work) && !('endDate' in work))).toBe(true)
  })

  it('公開する画像には説明文を設定し、ローカルの画像ファイルを参照している', () => {
    for (const work of works.filter((work) => work.isPublic)) {
      expect(work.image).toMatch(/^\/images\/works\/.+\.png$/)
      expect(work.imageAlt?.trim()).toBeTruthy()
      expect(existsSync(resolve(process.cwd(), 'public', work.image!.replace(/^\//, '')))).toBe(true)
    }
  })

  it('外部リンクは公開を許可したGitHub URLだけに限定している', () => {
    for (const work of works) {
      if (work.githubUrl) {
        expect(work.githubUrl).toMatch(/^https:\/\/github\.com\/hashimotoshinya\//)
      }
      expect(work.demoUrl).toBeUndefined()
    }
  })

  it('店舗管理アプリには確認済みのGitHubリンクと訪問管理の掲載情報を設定する', () => {
    const storeManagementApp = works.find((work) => work.id === 'store-management-app')

    expect(storeManagementApp).toMatchObject({
      classification: '個人開発',
      status: '完成',
      teamSize: 1,
      githubUrl: 'https://github.com/hashimotoshinya/store-management',
    })
    expect(storeManagementApp?.features).toContain('店舗ごとの訪問予定の登録・更新・削除')
    expect(storeManagementApp?.features).toContain(
      '店舗に緯度・経度を登録するとGoogleマップを開き、訪問先までの経路確認に利用できる導線',
    )
    expect(storeManagementApp?.technologies).toContain('Laravel Sanctum')
    expect(storeManagementApp?.tests).toHaveLength(3)
    expect(storeManagementApp?.image).toBe('/images/works/store-management-today.png')
    expect(storeManagementApp?.imageAlt).toContain('カフェ青空')
  })

  it('飲食店予約アプリには確認済みの掲載情報を設定する', () => {
    const reservationApp = works.find((work) => work.id === 'restaurant-reservation-app')

    expect(reservationApp).toMatchObject({
      classification: 'スクール模擬案件',
      status: '完成',
      teamSize: 1,
      githubUrl: 'https://github.com/hashimotoshinya/reservation-rese',
    })
    expect(reservationApp?.summary).toBeTruthy()
    expect(reservationApp?.features).toContain('お気に入り登録・解除')
    expect(reservationApp?.technologies).toContain('Laravel 8')
    expect(reservationApp?.tests).toHaveLength(4)
  })

  it('フォーム営業自動送信ツールは非公開リポジトリへのリンクを表示しない', () => {
    const outreachTool = works.find((work) => work.id === 'form-outreach-extension')

    expect(outreachTool).toMatchObject({
      classification: '受託開発',
      status: '完成',
      teamSize: 1,
    })
    expect(outreachTool?.githubUrl).toBeUndefined()
    expect(outreachTool?.demoUrl).toBeUndefined()
    expect(outreachTool?.image).toBe('/images/works/form-outreach-extension-cover.png')
    expect(outreachTool?.imageNote).toBe('公開可能な画面画像は掲載していません')
    expect(outreachTool?.features).toContain('送信前確認と、入力内容を確認するための検証モード')
    expect(outreachTool?.technologies).toContain('Manifest V3')
    expect(outreachTool?.tests).toHaveLength(3)
  })

  it('SNSアプリには確認済みのGitHubリンクと認証・APIの掲載情報を設定する', () => {
    const snsApp = works.find((work) => work.id === 'sns-app')

    expect(snsApp).toMatchObject({
      classification: 'スクール模擬案件',
      status: '完成',
      teamSize: 1,
      githubUrl: 'https://github.com/hashimotoshinya/share-app',
    })
    expect(snsApp?.features).toContain('Firebase IDトークンをLaravel APIで検証する認証連携')
    expect(snsApp?.technologies).toContain('Firebase Authentication')
    expect(snsApp?.tests).toHaveLength(4)
    expect(snsApp?.image).toBe('/images/works/sns-app-timeline.png')
    expect(snsApp?.imageAlt).toContain('SNSアプリのホーム画面')
  })

  it('フリマアプリには確認済みのGitHubリンクと取引機能の掲載情報を設定する', () => {
    const fleaMarketApp = works.find((work) => work.id === 'flea-market-app')

    expect(fleaMarketApp).toMatchObject({
      classification: 'スクール模擬案件',
      status: '完成',
      teamSize: 1,
      githubUrl: 'https://github.com/hashimotoshinya/coachtech-freemarket',
    })
    expect(fleaMarketApp?.features).toContain('商品ごとの取引チャット、メッセージの投稿・編集・削除')
    expect(fleaMarketApp?.technologies).toContain('Stripe')
    expect(fleaMarketApp?.tests).toHaveLength(4)
  })

  it('勤怠管理アプリには確認済みのGitHubリンクと掲載情報を設定する', () => {
    const attendanceApp = works.find((work) => work.id === 'attendance-management-app')

    expect(attendanceApp).toMatchObject({
      classification: 'スクール模擬案件',
      status: '完成',
      teamSize: 1,
      githubUrl: 'https://github.com/hashimotoshinya/attendance-management-system',
    })
    expect(attendanceApp?.features).toContain('勤怠情報の修正申請と、申請状況の一覧表示')
    expect(attendanceApp?.technologies).toContain('Laravel Fortify')
    expect(attendanceApp?.tests).toHaveLength(4)
  })

  it('体重管理・目標設定アプリには確認済みのGitHubリンクと掲載情報を設定する', () => {
    const weightManagementApp = works.find((work) => work.id === 'weight-management-app')

    expect(weightManagementApp).toMatchObject({
      classification: 'スクール模擬案件',
      status: '完成',
      teamSize: 1,
    })
    expect(weightManagementApp?.githubUrl).toBe(
      'https://github.com/hashimotoshinya/confirmation-test-pigly-form',
    )
    expect(weightManagementApp?.features).toContain('開始日・終了日を指定した体重記録の検索')
    expect(weightManagementApp?.technologies).toContain('Laravel Fortify')
    expect(weightManagementApp?.tests).toEqual([])
  })

  it('フルーツ販売管理アプリには確認済みのGitHubリンクと掲載情報を設定する', () => {
    const fruitSalesApp = works.find((work) => work.id === 'fruit-sales-management-app')

    expect(fruitSalesApp).toMatchObject({
      classification: 'スクール模擬案件',
      status: '完成',
      teamSize: 1,
    })
    expect(fruitSalesApp?.githubUrl).toBe(
      'https://github.com/hashimotoshinya/confirmation-test2',
    )
    expect(fruitSalesApp?.features).toContain('価格の昇順・降順ソート')
    expect(fruitSalesApp?.technologies).toContain('phpMyAdmin')
    expect(fruitSalesApp?.tests).toEqual([])
  })

  it('お問い合わせ管理システムには確認済みのGitHubリンクと掲載情報を設定する', () => {
    const contactManagementApp = works.find((work) => work.id === 'contact-management-app')

    expect(contactManagementApp).toMatchObject({
      classification: 'スクール模擬案件',
      status: '完成',
      teamSize: 1,
      githubUrl: 'https://github.com/hashimotoshinya/confirm-test',
    })
    expect(contactManagementApp?.features).toContain('入力内容を確認してから送信する確認画面と、送信完了画面')
    expect(contactManagementApp?.technologies).toContain('Laravel Fortify')
    expect(contactManagementApp?.tests).toEqual([
      'Feature Testで、お問い合わせフォームの表示が成功することを確認',
    ])
    expect(contactManagementApp?.image).toBe('/images/works/contact-management-admin.png')
    expect(contactManagementApp?.imageAlt).toContain('問い合わせ一覧')
  })
})

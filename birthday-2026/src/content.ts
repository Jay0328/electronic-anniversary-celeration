// ✏️ 要改的內容都在這個檔案
// 包包照片：COACH BROOKLYN 28 單肩手袋（CU068 B4MPL）官網商品照
import bagImage from './assets/bag.jpg'
// 背面照（a5）：轉到包包背面時用；沒有的話背面會用正面照模糊過的顏色
import bagBackImage from './assets/bag-back.jpg'

export const content = {
  bagImage,
  bagBackImage: bagBackImage as string | null,
  /** 商品照是淺灰底，開著會自動去背；換成已去背的 PNG 時可以關掉 */
  bagRemoveBackground: true,
  /** 娃娃機用真實物理模擬（false = 用原本寫好的劇本動畫） */
  clawPhysics: true,
  intro: {
    est: 'EST. 1995',
    title: 'ANGIE',
    age: '31',
  },
  /** 娃娃機和拆禮物時出現的所有文案（出現時機見每行註解）；娃娃機操作過程不顯示文字，只有抓到時才有 */
  script: {
    /** 成功夾到、禮盒掉進出獎口 */
    win: '抓到了！！！🎉',
    /** 成功後蓋住畫面的大字（約 2 秒後進入拆禮物） */
    winOverlay: { kicker: 'CONGRATULATIONS', title: '抓到了', sub: '來拆禮物吧' },
    /** 拆禮物畫面：一開始（點了會把緞帶整條抽掉） */
    untieHint: '輕點，拉開緞帶',
    /** 緞帶抽掉之後 */
    openHint: '輕點，打開禮盒',
    /** 包包升起來約 1 秒後（點了包包會倒下來，看到內袋裡的信） */
    peekHint: '滑動轉轉包包，輕點看看裡面',
    /** 信攤開後，卡片下方的按鈕（點了回到包包） */
    closeCard: '再看一次包包',
  },
  card: {
    to: '親愛的寶寶',
    // 一個字串 = 一段，\n = 段落內換行
    body: [
      '希望你過去這一年都過的十分開心，今年也會超級開心 XD\n就算有任何不高興的事情，我也都會在你身邊陪著你\n我會當你一輩子最好的朋友及家人',
      '雖然現在有 AI，但是當設計創意總監還是花了我不少時間 ˊ__>ˋ\n希望這個奇怪的小遊戲可以讓你滿意\n不過你跟我說你想去現場看看的時候我是有點尷尬\n因為頭已經洗下去了🥴',
      '生日快樂~',
    ],
    from: '永遠愛你的大貓 ❤️',
  },
}

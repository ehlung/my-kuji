import type { KujiSettings } from '../domain/kuji'

/** 저장된 설정이 없는 기기에서 처음 보이는 상품. 순서대로 A상, B상, C상이 된다. */
export const defaultSettings: KujiSettings = {
  name: '송년쿠지',
  prizes: [
    { name: '블루투스 스피커', description: '오늘의 주인공', count: 1, photo: '' },
    { name: '영화 관람권 2장', description: '같이 갈 사람 구해요', count: 2, photo: '' },
    { name: '겨울 수면양말', description: '발끝까지 따뜻하게', count: 8, photo: '' },
    { name: '핸드크림', description: '건조한 겨울 필수품', count: 14, photo: '' },
    { name: '미니 초콜릿', description: '당 충전 한 입', count: 13, photo: '' },
    { name: '츄잉캔디', description: '그래도 달콤해요', count: 10, photo: '' },
  ],
}

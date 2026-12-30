// 두 대학 비교의 주제와, 지역별 대학 탭의 정시 그림이 더할 줄. 숫자와 글은 여기에 적지 않는다(화면이 자료/변경점/<대학>.js 의 줄을 가져옴).
// 자료의 항목·세부 이름을 고치거나 대학을 더하면  node "작업 도구/비교분류_확인.js"  로 확인한다.
// 조건으로 찾기 분류는 선생님이 필요 없다고 하셔서 뺐다(2026-12-24). 예전 내용은 git 3a86ca4 의 이 파일에 있다.
등록비교({
  // 비교 화면의 주제. [주제, 그 주제에 넣을 항목 이름들]. 학교폭력 줄은 대학 화면에서만 보여 주므로 주제에 넣지 않는다(선생님 2026-12-24).
  주제: [
    ['전형 신설·폐지', ['전형 신설·폐지']],
    ['모집 인원', ['모집 인원', '모집 인원(정원 내)', '모집 인원(원문 총계, 정원 외 계약학과 포함)']],
    ['의약학 계열', ['의약학 계열', '지역의사선발(의예)']],
    ['수능 최저', ['수능 최저']],
    ['내신 반영', ['내신 반영']],
    ['면접·서류', ['면접·서류', '면접 비율', '전형 방법(면접 없음)', '실기/실적 반영 비율', '실기 반영 비율', '논술 반영 비율', '논술']],
    ['정시', ['정시']],
    ['권장 과목', ['권장 과목']],
    ['그 밖에', ['그 밖에']],
  ],
  // 지역별 대학·주요 대학 탭에서 대학이 나오는 차례(선생님 2026-12-29 "흔히 아는 대학 인지도 순"). 공식 순위가 아니라 입시 글의 흔한 줄 세우기(서연고 서성한 …)와 정시 합격선 순서를 참고한 것.
  // 대학을 더하면 여기에도 id를 넣는다(없으면 그 지역 맨 뒤). 지역 묶음 차례는 index.html 의 지역묶음과 같게
  대학순서: [
    // 서울
    'snu', 'yonsei', 'korea', 'sogang', 'skku', 'hanyang', 'ewha', 'cau', 'khu', 'hufs', 'uos', 'konkuk', 'dongguk', 'hongik', 'kma', 'karts', 'sookmyung', 'kookmin', 'ssu', 'sejong', 'seoultech', 'sungshin', 'kw', 'mju', 'smu', 'swu', 'dongduk', 'duksung', 'hansung', 'skuniv', 'syu', 'knsu', 'skhu', 'kangseo', 'chugye', 'snue', 'chongshin', 'puts', 'mtu', 'bible', 'hytu', 'scu',
    // 경기·인천
    'ajou', 'inha', 'hanyang-erica', 'kau', 'dankook', 'gachon', 'catholic', 'inu', 'kyonggi', 'tukorea', 'cha', 'hknu', 'suwon', 'kangnam', 'yongin', 'daejin', 'hanshin', 'shinhan', 'sungkyul', 'anyang', 'hansei', 'ptu', 'uhs', 'hsmu', 'ginue', 'stu', 'acts', 'calvin', 'luther', 'sjs', 'iccu', 'suwoncatholic', 'sangha',
    // 광주·전남·전북
    'gist', 'kentech', 'jnu', 'jbnu', 'chosun', 'wonkwang', 'scnu', 'mokpo', 'kunsan', 'jj', 'mmu', 'woosuk', 'dsu', 'honam', 'gwangju', 'kwu', 'nambu', 'howon', 'songwon', 'cdu', 'sehan', 'jesus', 'mcu', 'yewon', 'gnue', 'jnue', 'hanil', 'htus', 'kwangshin', 'gjcatholic', 'youngsansh',
    // 부산·울산·경남·제주
    'unist', 'pnu', 'navy', 'pknu', 'donga', 'gnu', 'kmou', 'changwon', 'inje', 'ulsan', 'jejunu', 'deu', 'ks', 'kosin', 'kyungnam', 'dongseo', 'tu', 'bufs', 'cup', 'silla', 'ysu', 'changshin', 'kaya', 'jeju-intl', 'bnue', 'cue', 'bpu',
    // 대구·경북
    'postech', 'dgist', 'knu', 'yu', 'kmu', 'dcu', 'daegu', 'kumoh', 'handong', 'gknu', 'dongguk-wise', 'dhu', 'kiu', 'ikw', 'dyu', 'uu', 'gimcheon', 'sgju', 'dgau', 'dnue', 'daeshin', 'ytus',
    // 충청·대전·세종·강원
    'kaist', 'police', 'afa', 'kafna', 'cnu', 'korea-sejong', 'yonsei-mirae', 'cbnu', 'kangwon', 'koreatech', 'hallym', 'sch', 'kku', 'kongju', 'hanbat', 'konyang', 'hannam', 'dju', 'eulji', 'hoseo', 'bu', 'sunmoon', 'cju', 'ut', 'nsu', 'wsu', 'mokwon', 'pcu', 'sangji', 'cku', 'semyung', 'hanseo', 'joongbu', 'chungwoon', 'kornu', 'seowon', 'halla', 'kduniv', 'kdu', 'u1', 'jwu', 'ggu', 'kkot', 'knue', 'gjue', 'cje', 'cnue', 'kbtus', 'dtu', 'dcatholic',
  ],
  묶음순서: { '이공계 특성화': ['kaist', 'postech', 'unist', 'gist', 'dgist', 'kentech'], '사관학교·경찰대': ['kma', 'navy', 'afa', 'kafna', 'police'] },
  // 지역별 대학 탭의 '정시 모집 인원 변화' 그림이 더하는 줄(모집 인원 항목의 세부 이름). 적지 않은 대학은 '정시' 줄을 쓴다.
  // '가군 206 · 나군 47'처럼 글로 적힌 줄은 화면이 군별 수를 더한다. 정시덧 = 그림 아래에 붙이는 설명.
  정시줄: {
    '2028': {
      gachon: ['정시(정원 내)'], cau: ['정시 정원 내'], hufs: ['정시(수능 일반전형)'], hongik: ['서울 정시', '세종 정시'], cbnu: ['정시(정원 외 포함)'], cku: ['정시 정원 내'],
      'korea-sejong': ['정시 일반', '정시 지역인재'], sangji: ['수능일반(정시)'], yu: ['정시 모두'], cha: ['정시(수능 일반)'], hallym: ['정시 모두'], skhu: ['정시(수능 일반학생)'],
      sungkyul: ['정시 수능 위주', '정시 실기/실적'], suwon: ['정시 수능일반전형1', '정시 수능일반전형2', '정시 실기우수자'], hsmu: ['정시(다군)'],
      dongguk: ['정시 수능(일반)'], kangwon: ['춘천 정시'], kmu: ['정시 수능 일반'], dhu: ['정시 수능'],
    },
  },
  정시덧: { '2028': { kangwon: '강원대는 춘천캠퍼스', hongik: '홍익대는 서울·세종을 더한 수', cbnu: '충북대는 정원 외 포함', dongguk: '동국대는 수능 일반전형', korea: '고려대는 정원 외 312명 포함', sogang: '서강대는 정원 외 10명 포함', sangji: '상지대는 수능일반 전형',
      konkuk: '건국대는 대학 시행계획 숫자(대교협 자료집은 1,307명)', dju: '대전대는 대학 시행계획 숫자(대교협 자료집은 68명)', songwon: '송원대는 대학 시행계획 숫자(대교협 자료집은 10명)' } },
});

// Created: 2026-05-22 15:49:11
const questions = [
  // ───────────── 한국사 (KH-001 ~ KH-010) ─────────────
  {
    id: 'KH-001',
    category: '한국사',
    difficulty: '하',
    question: '조선을 건국한 왕은?',
    options: ['왕건', '이성계', '이방원', '세종'],
    correctAnswer: 1,
    explanation:
      '이성계는 1392년 고려를 무너뜨리고 조선을 건국했습니다. 조선의 초대 왕으로 태조 이성계라 불립니다.',
  },
  {
    id: 'KH-002',
    category: '한국사',
    difficulty: '하',
    question: '훈민정음을 창제한 조선의 왕은?',
    options: ['태종', '성종', '세종', '연산군'],
    correctAnswer: 2,
    explanation:
      '세종대왕은 1443년 훈민정음을 창제하고 1446년 반포했습니다. 한자를 모르는 백성도 쉽게 글을 읽고 쓸 수 있도록 만든 문자입니다.',
  },
  {
    id: 'KH-003',
    category: '한국사',
    difficulty: '하',
    question: '우리나라 최초의 고대 국가는?',
    options: ['신라', '백제', '고구려', '고조선'],
    correctAnswer: 3,
    explanation:
      '고조선은 기원전 2333년 단군왕검이 건국한 우리나라 최초의 고대 국가입니다. 아사달을 수도로 삼았습니다.',
  },
  {
    id: 'KH-004',
    category: '한국사',
    difficulty: '중',
    question: '임진왜란이 발발한 연도는?',
    options: ['1432년', '1592년', '1636년', '1728년'],
    correctAnswer: 1,
    explanation:
      '1592년 일본의 도요토미 히데요시가 조선을 침략하면서 임진왜란이 시작되었습니다. 이순신 장군의 활약으로 일본 수군을 막아냈습니다.',
  },
  {
    id: 'KH-005',
    category: '한국사',
    difficulty: '중',
    question: '3·1 운동이 일어난 연도는?',
    options: ['1910년', '1915년', '1919년', '1945년'],
    correctAnswer: 2,
    explanation:
      '1919년 3월 1일 독립선언서 낭독을 시작으로 전국에서 일제 식민 지배에 반대하는 독립 만세 운동이 전개되었습니다.',
  },
  {
    id: 'KH-006',
    category: '한국사',
    difficulty: '중',
    question: '대한제국이 일본에 강제 병합된 조약은?',
    options: ['강화도 조약', '을사늑약', '한일병합조약', '포츠머스 조약'],
    correctAnswer: 2,
    explanation:
      '1910년 8월 22일 체결된 한일병합조약으로 대한제국은 일본에 강제 병합되었습니다. 이후 35년간 일본의 식민 통치를 받게 되었습니다.',
  },
  {
    id: 'KH-007',
    category: '한국사',
    difficulty: '중',
    question: '대한민국 임시정부가 처음 수립된 도시는?',
    options: ['베이징', '충칭', '도쿄', '상하이'],
    correctAnswer: 3,
    explanation:
      '1919년 4월 11일 중국 상하이에서 대한민국 임시정부가 수립되었습니다. 이후 일본의 압박으로 여러 도시를 거쳐 충칭으로 이전했습니다.',
  },
  {
    id: 'KH-008',
    category: '한국사',
    difficulty: '중',
    question: '6·25 전쟁이 발발한 연도는?',
    options: ['1945년', '1948년', '1950년', '1953년'],
    correctAnswer: 2,
    explanation:
      '1950년 6월 25일 북한의 기습 남침으로 6·25 전쟁이 발발했습니다. 유엔군이 참전하여 3년간 전투를 벌였으며 1953년 정전협정이 체결되었습니다.',
  },
  {
    id: 'KH-009',
    category: '한국사',
    difficulty: '상',
    question: '고려를 건국한 왕은?',
    options: ['궁예', '왕건', '견훤', '공민왕'],
    correctAnswer: 1,
    explanation:
      '왕건은 918년 고려를 건국하고 936년 후삼국을 통일했습니다. 고려 태조 왕건은 북진정책을 펼쳐 고구려의 옛 영토 회복을 목표로 했습니다.',
  },
  {
    id: 'KH-010',
    category: '한국사',
    difficulty: '상',
    question: '조선 후기 실학자로 『목민심서』를 저술한 인물은?',
    options: ['이황', '이이', '박지원', '정약용'],
    correctAnswer: 3,
    explanation:
      '정약용(다산)은 조선 후기 대표적 실학자로, 관리의 도리를 기록한 『목민심서』를 비롯해 『경세유표』, 『흠흠신서』 등 방대한 저술을 남겼습니다.',
  },

  // ───────────── 과학 (SC-001 ~ SC-010) ─────────────
  {
    id: 'SC-001',
    category: '과학',
    difficulty: '하',
    question: '물의 화학식은?',
    options: ['CO₂', 'NaCl', 'O₂', 'H₂O'],
    correctAnswer: 3,
    explanation:
      '물은 수소 원자 2개와 산소 원자 1개가 결합한 분자로 화학식은 H₂O입니다. 생명체 유지에 필수적인 물질입니다.',
  },
  {
    id: 'SC-002',
    category: '과학',
    difficulty: '하',
    question: '인체에서 혈액을 순환시키는 기관은?',
    options: ['폐', '심장', '간', '신장'],
    correctAnswer: 1,
    explanation:
      '심장은 근육으로 이루어진 기관으로 규칙적인 수축·이완을 통해 혈액을 온몸으로 순환시킵니다.',
  },
  {
    id: 'SC-003',
    category: '과학',
    difficulty: '하',
    question: '빛의 속도에 가장 가까운 값은?',
    options: ['3만 km/s', '300만 km/s', '30만 km/s', '3,000만 km/s'],
    correctAnswer: 2,
    explanation:
      '빛의 속도는 진공에서 약 299,792,458 m/s, 즉 약 30만 km/s입니다. 아인슈타인의 특수상대성이론에서 빛의 속도는 우주 최대 속도입니다.',
  },
  {
    id: 'SC-004',
    category: '과학',
    difficulty: '중',
    question: '원자 번호 1번인 원소는?',
    options: ['헬륨', '산소', '수소', '탄소'],
    correctAnswer: 2,
    explanation:
      '수소(H)는 원자 번호 1번으로 주기율표의 첫 번째 원소입니다. 우주에서 가장 풍부하게 존재하는 원소이며 원자량은 1입니다.',
  },
  {
    id: 'SC-005',
    category: '과학',
    difficulty: '중',
    question: 'DNA의 이중나선 구조를 처음 밝힌 과학자는?',
    options: ['다윈과 멘델', '플레밍과 체인', '퀴리와 아인슈타인', '왓슨과 크릭'],
    correctAnswer: 3,
    explanation:
      '1953년 제임스 왓슨과 프랜시스 크릭이 DNA의 이중나선 구조를 밝혀 1962년 노벨 생리의학상을 수상했습니다. 이 발견으로 현대 분자생물학이 발전했습니다.',
  },
  {
    id: 'SC-006',
    category: '과학',
    difficulty: '중',
    question: "뉴턴의 운동 법칙 중 '작용·반작용의 법칙'은 몇 번째 법칙인가?",
    options: ['제1법칙', '제2법칙', '제3법칙', '제4법칙'],
    correctAnswer: 2,
    explanation:
      "뉴턴의 운동 제3법칙은 '모든 작용에는 크기가 같고 방향이 반대인 반작용이 있다'는 법칙입니다. 제1법칙은 관성, 제2법칙은 가속도입니다.",
  },
  {
    id: 'SC-007',
    category: '과학',
    difficulty: '중',
    question: '인슐린을 분비하는 신체 기관은?',
    options: ['간', '신장', '췌장', '갑상선'],
    correctAnswer: 2,
    explanation:
      '췌장의 랑게르한스섬 베타세포에서 인슐린이 분비되어 혈당을 낮춥니다. 인슐린이 부족하거나 기능이 떨어지면 당뇨병이 발생합니다.',
  },
  {
    id: 'SC-008',
    category: '과학',
    difficulty: '중',
    question: '지구에서 태양까지의 평균 거리는?',
    options: ['약 1억 km', '약 1억 5천만 km', '약 3억 km', '약 5억 km'],
    correctAnswer: 1,
    explanation:
      '지구~태양 평균 거리는 약 1억 5천만 km(1 천문단위, AU)입니다. 이 거리를 빛이 이동하는 데 약 8분 20초가 걸립니다.',
  },
  {
    id: 'SC-009',
    category: '과학',
    difficulty: '상',
    question: '단백질 합성이 이루어지는 세포 소기관은?',
    options: ['미토콘드리아', '골지체', '리보솜', '소포체'],
    correctAnswer: 2,
    explanation:
      '리보솜은 mRNA의 유전정보를 번역하여 단백질을 합성하는 세포 소기관입니다. 세포질에 자유롭게 존재하거나 소포체에 부착되어 있습니다.',
  },
  {
    id: 'SC-010',
    category: '과학',
    difficulty: '상',
    question: '빛이 진공에서 1년 동안 이동한 거리를 나타내는 단위는?',
    options: ['파섹', '천문단위(AU)', '킬로파섹', '광년'],
    correctAnswer: 3,
    explanation:
      '광년(light-year)은 빛이 진공에서 1년간 이동하는 거리로 약 9조 4,600억 km입니다. 별과 은하 간 거리를 나타낼 때 사용합니다.',
  },

  // ───────────── 지리 (GE-001 ~ GE-010) ─────────────
  {
    id: 'GE-001',
    category: '지리',
    difficulty: '하',
    question: '세계에서 가장 높은 산은?',
    options: ['K2', '킬리만자로', '에베레스트', '몽블랑'],
    correctAnswer: 2,
    explanation:
      '에베레스트 산은 히말라야 산맥에 위치하며 해발 8,848m로 세계에서 가장 높습니다. 1953년 힐러리와 텐징 노르가이가 최초로 정상에 올랐습니다.',
  },
  {
    id: 'GE-002',
    category: '지리',
    difficulty: '하',
    question: '세계에서 가장 긴 강은?',
    options: ['아마존강', '양쯔강', '미시시피강', '나일강'],
    correctAnswer: 3,
    explanation:
      '나일강은 아프리카 북동부를 흐르는 강으로 길이 약 6,650km로 세계에서 가장 깁니다. 이집트 문명의 발상지이기도 합니다.',
  },
  {
    id: 'GE-003',
    category: '지리',
    difficulty: '하',
    question: '세계에서 가장 넓은 나라는?',
    options: ['미국', '러시아', '중국', '캐나다'],
    correctAnswer: 1,
    explanation:
      '러시아는 면적 약 1,710만 km²로 세계에서 가장 넓은 나라입니다. 유럽과 아시아에 걸쳐 있으며 전 세계 육지 면적의 약 11%를 차지합니다.',
  },
  {
    id: 'GE-004',
    category: '지리',
    difficulty: '중',
    question: '유럽과 아시아의 경계를 이루는 산맥은?',
    options: ['알프스 산맥', '우랄 산맥', '코카서스 산맥', '히말라야 산맥'],
    correctAnswer: 1,
    explanation:
      '우랄 산맥은 러시아를 남북으로 가로지르며 유럽과 아시아의 경계를 이룹니다. 길이 약 2,500km이며 유럽의 동쪽 끝으로 여겨집니다.',
  },
  {
    id: 'GE-005',
    category: '지리',
    difficulty: '중',
    question: '세계에서 가장 깊은 호수는?',
    options: ['카스피해', '슈피리어 호', '탕가니카 호', '바이칼 호'],
    correctAnswer: 3,
    explanation:
      '시베리아의 바이칼 호는 최대 수심 1,642m로 세계에서 가장 깊은 호수입니다. 지구 담수의 약 20%를 담고 있으며 유네스코 세계유산입니다.',
  },
  {
    id: 'GE-006',
    category: '지리',
    difficulty: '중',
    question: '아프리카에서 가장 넓은 나라는?',
    options: ['나이지리아', '수단', '알제리', '콩고 민주공화국'],
    correctAnswer: 2,
    explanation:
      '알제리는 면적 약 238만 km²로 아프리카에서 가장 넓은 나라입니다. 2011년 남수단 독립 이후 수단을 제치고 1위가 되었습니다.',
  },
  {
    id: 'GE-007',
    category: '지리',
    difficulty: '중',
    question: '세계에서 가장 작은 나라는?',
    options: ['모나코', '바티칸 시국', '산마리노', '리히텐슈타인'],
    correctAnswer: 1,
    explanation:
      '바티칸 시국은 면적 약 0.44km²로 세계에서 가장 작은 나라입니다. 이탈리아 로마 안에 위치하며 가톨릭교회의 본부가 있습니다.',
  },
  {
    id: 'GE-008',
    category: '지리',
    difficulty: '중',
    question: '남아메리카에서 유량이 가장 많은 강은?',
    options: ['파라나강', '오리노코강', '아마존강', '상프란시스쿠강'],
    correctAnswer: 2,
    explanation:
      '아마존강은 길이 약 6,400km로 남아메리카에서 가장 길고 유량이 세계 최대인 강입니다. 세계 열대우림의 절반 이상이 이 강 유역에 분포합니다.',
  },
  {
    id: 'GE-009',
    category: '지리',
    difficulty: '상',
    question: '세계에서 가장 긴 산맥은?',
    options: ['히말라야 산맥', '로키 산맥', '알프스 산맥', '안데스 산맥'],
    correctAnswer: 3,
    explanation:
      '안데스 산맥은 남아메리카 대륙의 서쪽 해안을 따라 약 7,000km 이상 이어지는 세계에서 가장 긴 산맥입니다.',
  },
  {
    id: 'GE-010',
    category: '지리',
    difficulty: '상',
    question: '세계에서 면적이 가장 넓은 사막은?',
    options: ['사하라 사막', '아라비아 사막', '고비 사막', '남극 사막'],
    correctAnswer: 3,
    explanation:
      '남극 사막은 면적 약 1,420만 km²로 세계에서 가장 넓은 사막입니다. 연평균 강수량이 200mm 미만인 극지 사막으로 분류됩니다.',
  },

  // ───────────── 일반상식 (GK-001 ~ GK-010) ─────────────
  {
    id: 'GK-001',
    category: '일반상식',
    difficulty: '하',
    question: '하계 올림픽은 몇 년마다 개최되는가?',
    options: ['2년', '3년', '4년', '5년'],
    correctAnswer: 2,
    explanation:
      '하계 올림픽은 4년마다 개최됩니다. 1896년 아테네에서 제1회 근대 올림픽이 열린 이후 이 전통이 이어지고 있습니다.',
  },
  {
    id: 'GK-002',
    category: '일반상식',
    difficulty: '하',
    question: "「모나리자」를 그린 화가는?",
    options: ['미켈란젤로', '레오나르도 다 빈치', '라파엘로', '렘브란트'],
    correctAnswer: 1,
    explanation:
      '모나리자는 이탈리아 화가 레오나르도 다 빈치가 1503~1519년경에 그린 초상화입니다. 현재 프랑스 파리 루브르 박물관에 소장되어 있습니다.',
  },
  {
    id: 'GK-003',
    category: '일반상식',
    difficulty: '하',
    question: '태양계에서 가장 큰 행성은?',
    options: ['토성', '천왕성', '목성', '해왕성'],
    correctAnswer: 2,
    explanation:
      '목성은 태양계에서 가장 큰 행성으로 지구 부피의 약 1,321배입니다. 79개 이상의 위성을 가지고 있으며 대적반이라는 거대한 폭풍이 수백 년간 지속됩니다.',
  },
  {
    id: 'GK-004',
    category: '일반상식',
    difficulty: '중',
    question: '노벨상을 수여하는 분야는 모두 몇 가지인가?',
    options: ['4가지', '5가지', '7가지', '6가지'],
    correctAnswer: 3,
    explanation:
      '노벨상은 물리학·화학·생리의학·문학·평화·경제학 등 6개 분야에서 수여됩니다. 경제학상은 1969년에 추가되었으며 스웨덴 중앙은행이 제정했습니다.',
  },
  {
    id: 'GK-005',
    category: '일반상식',
    difficulty: '중',
    question: '세계 최초의 금속활자 인쇄본으로 공인된 책은?',
    options: ['구텐베르크 성경', '팔만대장경', '삼국사기', '직지심체요절'],
    correctAnswer: 3,
    explanation:
      '『직지심체요절』은 1377년 고려에서 금속활자로 인쇄된 세계 최초의 금속활자 인쇄본입니다. 구텐베르크 성경(1455년)보다 78년 앞서 제작되었습니다.',
  },
  {
    id: 'GK-006',
    category: '일반상식',
    difficulty: '중',
    question: 'UN(국제연합)이 설립된 연도는?',
    options: ['1919년', '1939년', '1945년', '1948년'],
    correctAnswer: 2,
    explanation:
      'UN은 제2차 세계대전이 끝난 1945년 10월 24일 설립되었습니다. 현재 193개 회원국이 있으며 세계 평화와 안전 유지를 목적으로 합니다.',
  },
  {
    id: 'GK-007',
    category: '일반상식',
    difficulty: '중',
    question: '프랑스 혁명이 발생한 연도는?',
    options: ['1776년', '1789년', '1804년', '1848년'],
    correctAnswer: 1,
    explanation:
      '1789년 7월 14일 파리 시민들이 바스티유 감옥을 습격하면서 프랑스 혁명이 시작되었습니다. 자유·평등·박애를 기치로 한 시민 혁명입니다.',
  },
  {
    id: 'GK-008',
    category: '일반상식',
    difficulty: '중',
    question: '제1회 근대 올림픽이 개최된 도시는?',
    options: ['런던', '파리', '아테네', '스톡홀름'],
    correctAnswer: 2,
    explanation:
      '제1회 근대 올림픽은 1896년 그리스 아테네에서 개최되었습니다. 쿠베르탱의 주도로 고대 올림픽의 전통을 되살렸으며 14개국 241명의 선수가 참가했습니다.',
  },
  {
    id: 'GK-009',
    category: '일반상식',
    difficulty: '상',
    question: '인터넷의 전신인 미국의 군사 네트워크 이름은?',
    options: ['인터넷(Internet)', '이더넷(Ethernet)', '아파넷(ARPANET)', '유즈넷(USENET)'],
    correctAnswer: 2,
    explanation:
      'ARPANET은 1969년 미국 국방부 고등연구계획국(ARPA)이 개발한 패킷 교환 네트워크입니다. 현재 인터넷의 전신으로 UCLA 등 대학을 최초로 연결했습니다.',
  },
  {
    id: 'GK-010',
    category: '일반상식',
    difficulty: '상',
    question: '특수상대성이론과 일반상대성이론을 발표한 과학자는?',
    options: ['아이작 뉴턴', '닐스 보어', '막스 플랑크', '알베르트 아인슈타인'],
    correctAnswer: 3,
    explanation:
      '아인슈타인은 1905년 특수상대성이론, 1915년 일반상대성이론을 발표했습니다. 유명한 방정식 E=mc²는 에너지와 질량의 관계를 나타냅니다.',
  },

  // ───────────── 한국사 추가 (KH-011 ~ KH-020) ─────────────
  {
    id: 'KH-011',
    category: '한국사',
    difficulty: '하',
    question: '광복절(8·15)은 무엇을 기념하는 날인가?',
    options: ['대한민국 건국', '일제강점기로부터의 독립', '3·1 운동 기념', '6·25 전쟁 종전'],
    correctAnswer: 1,
    explanation:
      '1945년 8월 15일 일본의 패전으로 우리나라가 일제 식민 통치에서 해방된 날입니다. 대한민국은 이 날을 광복절로 지정하여 매년 기념합니다.',
  },
  {
    id: 'KH-012',
    category: '한국사',
    difficulty: '하',
    question: '이성계가 고려를 무너뜨리기 전 요동 정벌을 포기하고 회군한 곳은?',
    options: ['강화도', '울릉도', '위화도', '제주도'],
    correctAnswer: 2,
    explanation:
      '1388년 이성계는 요동 정벌 명령을 받고 출발했으나 압록강 하류의 위화도에서 군대를 돌렸습니다(위화도 회군). 이를 계기로 권력을 장악하고 1392년 조선을 건국했습니다.',
  },
  {
    id: 'KH-013',
    category: '한국사',
    difficulty: '하',
    question: "삼국 시대의 '삼국'에 해당하지 않는 나라는?",
    options: ['고구려', '백제', '신라', '고려'],
    correctAnswer: 3,
    explanation:
      '삼국 시대는 고구려·백제·신라가 공존하던 시기입니다. 고려는 918년 왕건이 건국한 나라로, 신라 멸망 후 936년 후삼국을 통일했습니다.',
  },
  {
    id: 'KH-014',
    category: '한국사',
    difficulty: '중',
    question: '고구려를 건국한 왕은?',
    options: ['온조', '박혁거세', '주몽(동명성왕)', '왕건'],
    correctAnswer: 2,
    explanation:
      '주몽(동명성왕)은 기원전 37년 고구려를 건국했습니다. 온조는 백제, 박혁거세는 신라, 왕건은 고려의 건국자입니다.',
  },
  {
    id: 'KH-015',
    category: '한국사',
    difficulty: '중',
    question: '동학농민운동이 발생한 연도는?',
    options: ['1862년', '1876년', '1894년', '1910년'],
    correctAnswer: 2,
    explanation:
      '1894년 전라도 고부에서 전봉준의 주도로 동학농민운동이 일어났습니다. 탐관오리 척결과 외세 배척을 주요 목표로 삼았으며, 이 해는 갑오개혁도 단행되었습니다.',
  },
  {
    id: 'KH-016',
    category: '한국사',
    difficulty: '중',
    question: '을미사변(1895년)에서 일본인들에게 시해된 인물은?',
    options: ['흥선대원군', '고종', '명성황후', '순종'],
    correctAnswer: 2,
    explanation:
      '1895년 일본 공사 미우라 고로가 주도한 을미사변으로 조선의 왕비 명성황후가 경복궁에서 시해되었습니다. 이 사건은 국제적 비난을 받았습니다.',
  },
  {
    id: 'KH-017',
    category: '한국사',
    difficulty: '중',
    question: '백제의 마지막 수도는?',
    options: ['한성', '웅진(공주)', '사비(부여)', '금성(경주)'],
    correctAnswer: 2,
    explanation:
      '백제는 한성(서울) → 웅진(공주) → 사비(부여) 순으로 수도를 옮겼습니다. 660년 나당 연합군에 의해 사비(부여)가 함락되며 백제는 멸망했습니다.',
  },
  {
    id: 'KH-018',
    category: '한국사',
    difficulty: '중',
    question: '조선 정조가 설치한 국왕 직속 친위 부대는?',
    options: ['훈련도감', '장용영', '금위영', '어영청'],
    correctAnswer: 1,
    explanation:
      '장용영(壯勇營)은 정조가 1793년 설치한 국왕 직속 친위 군영입니다. 왕권 강화를 위해 창설되었으며, 정조 사후 1802년 폐지되었습니다.',
  },
  {
    id: 'KH-019',
    category: '한국사',
    difficulty: '상',
    question: '갑오개혁이 단행된 연도는?',
    options: ['1876년', '1884년', '1894년', '1905년'],
    correctAnswer: 2,
    explanation:
      '갑오개혁(1894년)은 조선이 신분제 폐지, 과거제 폐지, 재정 일원화 등 근대적 제도를 도입한 개혁입니다. 동학농민운동 진압 과정에서 일본의 영향 아래 추진되었습니다.',
  },
  {
    id: 'KH-020',
    category: '한국사',
    difficulty: '상',
    question: '당파 간 균형을 강조한 탕평책을 가장 적극적으로 시행한 조선의 왕은?',
    options: ['선조', '인조', '영조', '철종'],
    correctAnswer: 2,
    explanation:
      '영조(재위 1724~1776)는 탕평책을 강력히 추진하여 당파 간 대립을 완화하고 왕권을 안정시켰습니다. 아들 사도세자를 뒤주에 가두어 죽인 사건으로도 잘 알려져 있습니다.',
  },

  // ───────────── 과학 추가 (SC-011 ~ SC-020) ─────────────
  {
    id: 'SC-011',
    category: '과학',
    difficulty: '하',
    question: '지구에서 가장 가까운 천체는?',
    options: ['화성', '금성', '달', '태양'],
    correctAnswer: 2,
    explanation:
      '달은 지구의 위성으로, 지구에서 평균 약 38만 4,400km 떨어져 있습니다. 다음으로 가까운 행성인 금성도 최근접 시 약 3,800만 km 이상 떨어져 있습니다.',
  },
  {
    id: 'SC-012',
    category: '과학',
    difficulty: '하',
    question: '인체에서 산소를 운반하는 혈액 세포는?',
    options: ['백혈구', '혈소판', '적혈구', '호중구'],
    correctAnswer: 2,
    explanation:
      '적혈구는 헤모글로빈을 함유하여 폐에서 산소를 받아 온몸의 조직에 공급합니다. 백혈구는 면역, 혈소판은 지혈에 관여합니다.',
  },
  {
    id: 'SC-013',
    category: '과학',
    difficulty: '하',
    question: '전류의 세기를 나타내는 SI 단위는?',
    options: ['볼트(V)', '암페어(A)', '옴(Ω)', '와트(W)'],
    correctAnswer: 1,
    explanation:
      '암페어(A)는 전류의 세기를 나타내는 SI 기본 단위입니다. 볼트는 전압, 옴은 저항, 와트는 전력의 단위입니다.',
  },
  {
    id: 'SC-014',
    category: '과학',
    difficulty: '중',
    question: '원소 주기율표를 처음 체계적으로 정리한 과학자는?',
    options: ['라부아지에', '보어', '멘델레예프', '돌턴'],
    correctAnswer: 2,
    explanation:
      '드미트리 멘델레예프는 1869년 원소를 원자량 순서로 배열한 주기율표를 발표했습니다. 당시 알려지지 않은 원소의 존재까지 예측하여 이후 발견으로 검증되었습니다.',
  },
  {
    id: 'SC-015',
    category: '과학',
    difficulty: '중',
    question: '지구 대기 중 가장 많은 비율을 차지하는 기체는?',
    options: ['산소', '이산화탄소', '질소', '아르곤'],
    correctAnswer: 2,
    explanation:
      '지구 대기의 약 78%는 질소(N₂)입니다. 산소는 약 21%, 아르곤은 약 0.9%를 차지하며, 이산화탄소는 약 0.04%에 불과합니다.',
  },
  {
    id: 'SC-016',
    category: '과학',
    difficulty: '중',
    question: '유전의 법칙(우성·열성 분리)을 발견한 과학자는?',
    options: ['다윈', '라마르크', '멘델', '모건'],
    correctAnswer: 2,
    explanation:
      '그레고어 멘델은 완두콩 교배 실험으로 유전의 분리 법칙과 독립의 법칙을 발견했습니다. 그의 연구는 사후에 재평가되어 현대 유전학의 기초가 되었습니다.',
  },
  {
    id: 'SC-017',
    category: '과학',
    difficulty: '중',
    question: '태양계 8개 행성 중 가장 작은 행성은?',
    options: ['화성', '수성', '금성', '해왕성'],
    correctAnswer: 1,
    explanation:
      '수성(Mercury)은 지름 약 4,879km로 태양계에서 가장 작은 행성입니다. 명왕성은 2006년 국제천문연맹 결정으로 행성에서 제외되어 왜소행성으로 분류됩니다.',
  },
  {
    id: 'SC-018',
    category: '과학',
    difficulty: '중',
    question: '빛의 3원색이 아닌 것은?',
    options: ['빨강', '초록', '파랑', '노랑'],
    correctAnswer: 3,
    explanation:
      '빛의 3원색은 빨강(R)·초록(G)·파랑(B)입니다. 이 세 색을 모두 합하면 흰색이 됩니다. 노랑은 색료(물감)의 3원색 중 하나입니다.',
  },
  {
    id: 'SC-019',
    category: '과학',
    difficulty: '상',
    question: '기온 20°C 공기 중 소리의 속도에 가장 가까운 값은?',
    options: ['약 100 m/s', '약 340 m/s', '약 1,000 m/s', '약 3,000 m/s'],
    correctAnswer: 1,
    explanation:
      '20°C 공기 중 음속은 약 343 m/s(약 1,235 km/h)입니다. 온도가 높을수록 음속은 빨라지며, 물속에서는 약 1,500 m/s로 훨씬 빠릅니다.',
  },
  {
    id: 'SC-020',
    category: '과학',
    difficulty: '상',
    question: '태양계에서 고리(ring)를 가진 행성의 수는?',
    options: ['1개', '2개', '3개', '4개'],
    correctAnswer: 3,
    explanation:
      '목성·토성·천왕성·해왕성 4개 행성이 모두 고리를 갖습니다. 토성의 고리가 가장 뚜렷하지만, 나머지 3개 행성도 얇은 고리가 관측됩니다.',
  },

  // ───────────── 지리 추가 (GE-011 ~ GE-020) ─────────────
  {
    id: 'GE-011',
    category: '지리',
    difficulty: '하',
    question: '대한민국에서 가장 높은 산은?',
    options: ['설악산', '지리산', '한라산', '소백산'],
    correctAnswer: 2,
    explanation:
      '한라산은 제주도에 위치한 화산으로 해발 1,947m입니다. 대한민국(남한) 최고봉이며 유네스코 세계자연유산으로 지정되어 있습니다.',
  },
  {
    id: 'GE-012',
    category: '지리',
    difficulty: '하',
    question: '2023년 기준 세계에서 인구가 가장 많은 나라는?',
    options: ['중국', '인도', '미국', '인도네시아'],
    correctAnswer: 1,
    explanation:
      '인도는 2023년 중국을 추월하여 세계에서 가장 인구가 많은 나라가 되었습니다. 인구 약 14억 명으로 중국(약 14억 명)을 근소하게 앞섰습니다.',
  },
  {
    id: 'GE-013',
    category: '지리',
    difficulty: '하',
    question: '유럽에서 가장 긴 강은?',
    options: ['라인강', '다뉴브강', '볼가강', '템스강'],
    correctAnswer: 2,
    explanation:
      '볼가강은 러시아 서부를 흘러 카스피해로 합류하는 강으로 길이 약 3,688km로 유럽에서 가장 깁니다.',
  },
  {
    id: 'GE-014',
    category: '지리',
    difficulty: '중',
    question: '일본의 최고봉은?',
    options: ['기리시마산', '다테야마', '온타케산', '후지산'],
    correctAnswer: 3,
    explanation:
      '후지산(富士山)은 해발 3,776m로 일본의 최고봉입니다. 시즈오카·야마나시 현에 걸쳐 있으며 유네스코 세계문화유산으로 등재되어 있습니다.',
  },
  {
    id: 'GE-015',
    category: '지리',
    difficulty: '중',
    question: '세계에서 가장 깊은 해구는?',
    options: ['통가 해구', '마리아나 해구', '필리핀 해구', '케르마데크 해구'],
    correctAnswer: 1,
    explanation:
      '마리아나 해구의 챌린저 딥은 수심 약 11,034m로 세계에서 가장 깊은 곳입니다. 태평양 서부 마리아나 제도 인근에 위치하며, 에베레스트 산보다 깊습니다.',
  },
  {
    id: 'GE-016',
    category: '지리',
    difficulty: '중',
    question: '세계 4대 문명 발상지가 아닌 강 유역은?',
    options: ['티그리스·유프라테스강', '인더스강', '황하', '아마존강'],
    correctAnswer: 3,
    explanation:
      '4대 문명은 메소포타미아(티그리스·유프라테스강), 이집트(나일강), 인더스(인더스강), 황하 문명입니다. 아마존강 유역은 4대 문명에 포함되지 않습니다.',
  },
  {
    id: 'GE-017',
    category: '지리',
    difficulty: '중',
    question: '브라질의 수도는?',
    options: ['리우데자네이루', '상파울루', '브라질리아', '살바도르'],
    correctAnswer: 2,
    explanation:
      '브라질의 수도는 브라질리아입니다. 1960년 리우데자네이루에서 이전하여 내륙부에 계획도시로 건설되었습니다. 상파울루는 최대 도시입니다.',
  },
  {
    id: 'GE-018',
    category: '지리',
    difficulty: '중',
    question: '오세아니아에서 가장 넓은 나라는?',
    options: ['뉴질랜드', '파푸아뉴기니', '오스트레일리아(호주)', '피지'],
    correctAnswer: 2,
    explanation:
      '오스트레일리아(호주)는 면적 약 769만 km²로 오세아니아에서 가장 넓은 나라입니다. 세계에서 6번째로 큰 나라이기도 합니다.',
  },
  {
    id: 'GE-019',
    category: '지리',
    difficulty: '상',
    question: '세계에서 두 번째로 큰 대양은?',
    options: ['인도양', '대서양', '북극해', '남극해'],
    correctAnswer: 1,
    explanation:
      '태평양이 가장 크고(약 1억 6,500만 km²), 대서양이 두 번째(약 1억 600만 km²)입니다. 인도양이 세 번째, 남극해와 북극해가 그 뒤를 잇습니다.',
  },
  {
    id: 'GE-020',
    category: '지리',
    difficulty: '상',
    question: '다음 중 바다와 접하는 나라는?',
    options: ['스위스', '볼리비아', '오스트리아', '덴마크'],
    correctAnswer: 3,
    explanation:
      '덴마크는 북해와 발트해에 면한 나라입니다. 스위스·오스트리아는 유럽의 내륙국이고, 볼리비아도 남아메리카의 내륙국입니다.',
  },

  // ───────────── 일반상식 추가 (GK-011 ~ GK-020) ─────────────
  {
    id: 'GK-011',
    category: '일반상식',
    difficulty: '하',
    question: '올림픽 오륜기에 사용된 색은 몇 가지인가?',
    options: ['3가지', '4가지', '5가지', '6가지'],
    correctAnswer: 2,
    explanation:
      '오륜기는 파랑·노랑·검정·초록·빨강 5가지 색 고리로 이루어져 있습니다. 이 5가지 색에 흰 바탕을 더하면 세계 모든 국기의 색을 나타낼 수 있습니다.',
  },
  {
    id: 'GK-012',
    category: '일반상식',
    difficulty: '하',
    question: '지구의 자전 주기는?',
    options: ['약 12시간', '약 24시간', '약 30일', '약 365일'],
    correctAnswer: 1,
    explanation:
      '지구는 약 24시간(정확히는 23시간 56분 4초)에 한 번 자전합니다. 약 365.25일이 걸리는 공전과 구분됩니다.',
  },
  {
    id: 'GK-013',
    category: '일반상식',
    difficulty: '하',
    question: '국제연합(UN)의 공식 언어는 몇 가지인가?',
    options: ['3가지', '4가지', '5가지', '6가지'],
    correctAnswer: 3,
    explanation:
      'UN 공식 언어는 아랍어·중국어·영어·프랑스어·러시아어·스페인어 6가지입니다. 실무 언어는 영어와 프랑스어 2가지입니다.',
  },
  {
    id: 'GK-014',
    category: '일반상식',
    difficulty: '중',
    question: '빛의 3원색(RGB)을 모두 합치면 어떤 색이 되는가?',
    options: ['검은색', '회색', '흰색', '노란색'],
    correctAnswer: 2,
    explanation:
      '빛의 3원색인 빨강·초록·파랑을 동일한 강도로 합치면 백색광(흰색)이 됩니다. 반면 색료의 3원색(시안·마젠타·노랑)을 합치면 검은색에 가깝습니다.',
  },
  {
    id: 'GK-015',
    category: '일반상식',
    difficulty: '중',
    question: '타이타닉 호가 빙산에 충돌하여 침몰한 연도는?',
    options: ['1908년', '1912년', '1916년', '1918년'],
    correctAnswer: 1,
    explanation:
      '1912년 4월 14~15일 밤 타이타닉 호는 북대서양에서 빙산과 충돌하여 침몰했습니다. 약 1,500명이 사망한 대형 해양 사고입니다.',
  },
  {
    id: 'GK-016',
    category: '일반상식',
    difficulty: '중',
    question: '고대 세계 7대 불가사의 중 오늘날까지 남아있는 것은?',
    options: ['바빌론의 공중정원', '이집트의 피라미드', '에페소스의 아르테미스 신전', '올림피아의 제우스 상'],
    correctAnswer: 1,
    explanation:
      '기자의 대피라미드(이집트의 피라미드)만이 7대 불가사의 중 유일하게 현존합니다. 나머지는 자연재해, 화재, 전쟁 등으로 모두 소실되었습니다.',
  },
  {
    id: 'GK-017',
    category: '일반상식',
    difficulty: '중',
    question: '세계 최초로 유인 우주선을 발사한 나라는?',
    options: ['미국', '소련(러시아)', '중국', '독일'],
    correctAnswer: 1,
    explanation:
      '1961년 4월 12일 소련의 유리 가가린이 보스토크 1호를 타고 인류 최초의 우주비행에 성공했습니다. 미국의 유인 우주비행(앨런 셰퍼드)은 한 달 후인 1961년 5월에 이루어졌습니다.',
  },
  {
    id: 'GK-018',
    category: '일반상식',
    difficulty: '중',
    question: "인터넷 도메인 '.org'는 무엇을 뜻하는가?",
    options: ['조직·단체(organization)', '오리지널(original)', '온라인(online)', '오피스(office)'],
    correctAnswer: 0,
    explanation:
      "'.org'는 비영리 조직(organization)을 위해 만들어진 최상위 도메인입니다. 현재는 누구나 등록할 수 있지만, 비영리 단체나 오픈소스 프로젝트에서 주로 사용됩니다.",
  },
  {
    id: 'GK-019',
    category: '일반상식',
    difficulty: '상',
    question: '노벨 평화상을 받은 최초의 한국인은?',
    options: ['이승만', '박정희', '김대중', '노무현'],
    correctAnswer: 2,
    explanation:
      '김대중 전 대통령은 2000년 노벨 평화상을 수상했습니다. 남북 화해와 민주주의 발전에 기여한 공로를 인정받았으며, 같은 해 남북 정상회담도 성사시켰습니다.',
  },
  {
    id: 'GK-020',
    category: '일반상식',
    difficulty: '상',
    question: '세계에서 가장 오래된 성문 헌법을 가진 나라는?',
    options: ['영국', '프랑스', '미국', '스웨덴'],
    correctAnswer: 2,
    explanation:
      '미국 헌법은 1787년 필라델피아 회의에서 제정되어 1789년 발효된 세계 최초의 근대적 성문 헌법입니다. 영국은 불문헌법 체제를 유지합니다.',
  },
];

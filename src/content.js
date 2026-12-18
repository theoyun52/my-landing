const content = {
  brand: '하우머치',
  navigationLabel: '주요 메뉴',
  backToTopLabel: '맨 위로 이동',
  navigation: [
    { label: '서비스 소개', href: '#top' },
    { label: '이런 고민이 있나요?', href: '#problem' },
    { label: '이용 방법', href: '#solution' },
    { label: '자주 묻는 질문', href: '#faq' },
    { label: '기대할 수 있는 도움', href: '#benefits' },
    { label: '출시 소식', href: '#updates' },
  ],
  hero: {
    eyebrow: '식자재 가격 예측 서비스',
    title: '식자재값은 예측하고,\n수익은 지키세요',
    description: '가격 흐름을 먼저 읽고, 원가와 매입 계획을 세우세요.',
    action: '서비스 알아보기',
    actionHref: '#waitlist',
    visualLabel: '식자재 가격 흐름을 살펴보는 대시보드 예시',
    chartLabel: '가격 흐름 미리 보기',
    chartCaption: '변화를 살피고, 다음을 준비하세요',
    ingredients: ['토마토', '양파', '쌀'],
  },
  problem: {
    id: 'problem',
    eyebrow: '매일의 고민',
    title: '식자재 가격이 오를 때마다\n수익이 흔들리시나요?',
    description:
      '가격 변동을 미리 살피기 어려울수록 원가 관리와 운영 판단이 더 부담스러워집니다.',
    items: [
      '원가에 영향이 얼마나 되는지 알기 어려움',
      '매입 시점과 운영 계획을 세우기 어려움',
      '매출이 늘어도 순수익이 줄어드는 고민',
    ],
  },
  solution: {
    id: 'solution',
    eyebrow: '하우머치 이용 방법',
    title: '식자재 가격을 미리 살피고\n운영 판단에 활용하세요',
    description:
      '예측된 가격 변동을 확인하고 원가와 매입 계획을 검토할 수 있습니다.',
    items: [
      {
        title: '가격 변동 예측',
        description: '식자재 가격의 흐름을 미리 확인합니다.',
      },
      {
        title: '계획 검토',
        description: '예상 원가를 바탕으로 매입 계획을 살펴봅니다.',
      },
      {
        title: '운영에 활용',
        description: '필요한 정보를 운영 판단에 참고합니다.',
      },
    ],
  },
  faq: {
    id: 'faq',
    eyebrow: '자주 묻는 질문',
    title: '하우머치가 궁금하신가요?',
    items: [
      {
        question: '하우머치는 어떤 서비스인가요?',
        answer:
          '식자재 가격 변동을 예측해 원가와 매입 계획을 살펴보도록 돕는 서비스입니다.',
      },
      {
        question: '가격 예측 정보는 어떻게 활용할 수 있나요?',
        answer:
          '예측된 가격 흐름을 참고해 식자재 매입 시점과 원가 계획을 검토할 수 있습니다.',
      },
      {
        question: '하우머치는 언제 이용할 수 있나요?',
        answer:
          '현재 서비스를 준비 중이며, 출시 일정과 이용 방법은 추후 안내할 예정입니다.',
      },
    ],
  },
  benefits: {
    id: 'benefits',
    eyebrow: '기대할 수 있는 도움',
    title: '원가는 꼼꼼하게,\n수익은 더 똑똑하게',
    description:
      '식자재 가격 변화에 대비할 수 있는 정보를 원가 관리에 활용하세요.',
    items: [
      '원가 변화 파악',
      '식자재 매입 계획 검토',
      '순수익 관리에 참고할 정보 확인',
    ],
  },
  updates: {
    id: 'updates',
    eyebrow: '곧 만나요',
    title: '식자재 가격 변화에\n한발 먼저 대응하세요',
    description:
      '하우머치는 요식업 사장님의 더 나은 운영 판단을 돕기 위해 준비하고 있습니다.',
    action: '서비스 방식 살펴보기',
    actionHref: '#solution',
  },
  waitlist: {
    id: 'waitlist',
    eyebrow: '하우머치 사전 등록',
    title: '출시 소식을 가장 먼저 만나보세요',
    description:
      '이메일을 등록하고 하우머치의 새로운 소식을 받아보세요.',
    emailLabel: '이메일 주소',
    placeholder: '이메일 주소를 입력하세요',
    button: '등록하기',
    error: '올바른 이메일 주소를 입력해 주세요.',
    duplicate: '이미 등록된 이메일 주소입니다.',
    done: '대기자 등록이 완료되었습니다.',
    storageError: '등록 정보를 저장하지 못했습니다. 다시 시도해 주세요.',
    count: '이 브라우저에서 등록된 대기자: {count}명',
  },
  footer: '요식업 사장님의 현명한 운영을 돕는 하우머치',
}

export default content

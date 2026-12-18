export interface ParticleQuestion {
  /** 문항 고유 번호 */
  id: number;
  /** A 화자의 대사 */
  dialogueA: string;
  /** A 화자 대사의 영어 번역 */
  dialogueAEn: string;
  /** B 화자의 대사 (빈칸 위치는 반드시 __ 로 표시) */
  dialogueB: string;
  /** B 화자 대사의 영어 번역 */
  dialogueBEn: string;
  /** 선택지 4개 (배열 순서대로 화면에 표시) */
  options: [string, string, string, string];
  /** 정답 배열 (1개 이상 입력 가능 — 여러 개면 모두 정답 처리) */
  answers: string[];
  /** 각 보기가 이 대화 맥락에서 만드는 뜻 (한국어) */
  meanings: Record<string, string>;
  /** 각 보기가 이 대화 맥락에서 만드는 뜻 (영어) */
  meaningsEn: Record<string, string>;
  /** 복수 정답일 때 뉘앙스 차이를 한눈에 요약해 주는 안내 (선택 사항) */
  multiAnswerNote?: string;
  /** 복수 정답 뉘앙스 차이 요약의 영어 번역 (선택 사항) */
  multiAnswerNoteEn?: string;
}

/**
 * ============================================================================
 * [문제 데이터 모음]
 * 새 문제를 추가하려면 아래 QUESTIONS 배열의 맨 아래에
 * 같은 형식의 객체({ ... })를 복사해서 붙여 넣으세요.
 *
 * - dialogueB 안의 빈칸 위치에는 반드시 `__` (언더바 2개)를 넣어 주세요.
 * - answers 배열에 2개 이상 적으면 모두 정답으로 인정됩니다.
 * - meanings / meaningsEn 객체에는 options에 적은 4개 보기의 뜻을 모두 적어 주세요.
 * ============================================================================
 */
export const QUESTIONS: ParticleQuestion[] = [
  {
    id: 1,
    dialogueA: '이번 주말에 바빠?',
    dialogueAEn: 'Are you busy this weekend?',
    dialogueB: '토요일__ 바쁜데 일요일은 괜찮아.',
    dialogueBEn: "I'm busy on Saturday, but Sunday is fine.",
    options: ['은', '도', '만', '이'],
    answers: ['은'],
    meanings: {
      은: '토요일과 일요일을 대조',
      도: '토요일도 바쁘다(다른 날처럼)',
      만: '오직 토요일만 바쁘다',
      이: '대조 없이 토요일을 새 정보로 말함',
    },
    meaningsEn: {
      은: 'Contrasts Saturday with Sunday',
      도: 'Busy on Saturday as well (like other days)',
      만: 'Busy only on Saturday',
      이: 'Introduces Saturday as new info without contrast',
    },
  },
  {
    id: 2,
    dialogueA: '나 어제 그 영화 봤어.',
    dialogueAEn: 'I watched that movie yesterday.',
    dialogueB: '정말? 나__ 봤는데!',
    dialogueBEn: 'Really? I watched it too!',
    options: ['도', '는', '만', '가'],
    answers: ['도'],
    meanings: {
      도: '너처럼 나도 봤다(첨가)',
      는: '너와 달리 나는 봤다(대조, 어색)',
      만: '나 혼자 봤다',
      가: '본 사람이 나라는 새 정보',
    },
    meaningsEn: {
      도: 'I watched it too, just like you (addition)',
      는: 'Unlike you, I watched it (contrast, unnatural here)',
      만: 'Only I watched it',
      가: 'Marks "I" as new info for who watched it',
    },
  },
  {
    id: 3,
    dialogueA: '다 먹었어?',
    dialogueAEn: 'Did you finish eating everything?',
    dialogueB: '아니, 밥__ 먹었어. 반찬은 그대로야.',
    dialogueBEn: 'No, I only ate the rice. The side dishes are untouched.',
    options: ['만', '도', '은', '을'],
    answers: ['만'],
    meanings: {
      만: '밥 하나로 한정',
      도: '다른 것도 먹었다는 뜻이 돼 맥락과 충돌',
      은: "밥과 반찬 대조(가능하지만 '만'보다 약함)",
      을: '한정 의미 없음',
    },
    meaningsEn: {
      만: 'Limits the action exclusively to rice',
      도: 'Implies eating other things too, clashing with the context',
      은: "Contrasts rice with side dishes (possible, but weaker than '만')",
      을: 'Carries no limiting meaning',
    },
  },
  {
    id: 4,
    dialogueA: '누가 창문을 깼어요?',
    dialogueAEn: 'Who broke the window?',
    dialogueB: '민수__ 깼어요.',
    dialogueBEn: 'Minsu broke it.',
    options: ['가', '는', '도', '만'],
    answers: ['가'],
    meanings: {
      가: '질문의 답(새 정보)을 표시',
      는: '다른 사람과 대조하는 느낌',
      도: '다른 사람도 깼다',
      만: '민수 혼자 깼다',
    },
    meaningsEn: {
      가: 'Marks the direct answer to the question (new info)',
      는: 'Adds a nuance of contrasting Minsu with others',
      도: 'Implies someone else broke it too',
      만: 'Means only Minsu broke it',
    },
  },
  {
    id: 5,
    dialogueA: '시험 어땠어?',
    dialogueAEn: 'How was the exam?',
    dialogueB: '너무 어려웠어. 쉬운 문제__ 틀렸어.',
    dialogueBEn: 'It was so hard. I even got the easy questions wrong.',
    options: ['까지', '조차', '도', '만'],
    answers: ['까지', '조차', '도'],
    meanings: {
      까지: '예상 범위를 넘어섬',
      조차: '최소한의 것마저(부정적 느낌 강함)',
      도: '쉬운 문제도',
      만: '쉬운 문제만 틀렸다는 뜻이 돼 맥락과 충돌',
    },
    meaningsEn: {
      까지: 'Goes beyond what was expected',
      조차: 'Even the bare minimum (strong negative feeling)',
      도: 'Easy questions as well (neutral addition)',
      만: 'Means only easy questions were wrong, clashing with the context',
    },
    multiAnswerNote:
      "'도 → 까지 → 조차' 순으로 갈수록 '설마 이것까지 틀릴 줄이야' 하는 놀라움과 부정적 강조가 강해집니다.",
    multiAnswerNoteEn:
      "Moving from '도 → 까지 → 조차' strengthens the surprise and negative emphasis ('I can't believe I even missed this').",
  },
  {
    id: 6,
    dialogueA: '커피 마실래?',
    dialogueAEn: 'Do you want some coffee?',
    dialogueB: '아니, 나는 물__ 마실게.',
    dialogueBEn: "No, I'll just have water instead.",
    options: ['이나', '만', '도', '은'],
    answers: ['이나'],
    meanings: {
      이나: '최선은 아니지만 그걸로 하겠다',
      만: '물 외에는 안 마심',
      도: '물까지 마시겠다',
      은: '커피와 대조',
    },
    meaningsEn: {
      이나: "Not the top choice, but I'll settle for water",
      만: "Won't drink anything other than water",
      도: 'Will drink water in addition to something else',
      은: 'Contrasts water with coffee',
    },
  },
];

const field = document.querySelector('#cmd')

function search() {
  const key = field.value.toLowerCase().replace(/\s+/g, '')
  const downForward = /^(?:3|↘|아래앞|d\/?f)\+?(?:rp|2|오른손)$/
  const found = downForward.test(key) ? 'd/f+2 · 오른쪽 아래 + 오른손'
    : ['6ap','→ap','f+1+2'].includes(key) ? 'f+1+2 · 앞 방향 + 양손'
    : key === '1+2' || key === 'ap' ? '1+2 · 양손 동시에'
    : key === '1,2' ? '1,2 · 왼손 다음 오른손'
    : '예제에 없는 입력입니다. 위 버튼을 눌러보세요.'
  document.querySelector('#match').textContent = found
}

for (const button of document.querySelectorAll('#tk8 details button')) {
  button.onclick = () => { field.value = button.textContent; search() }
}
field.oninput = search
search()

function bindChoices(selector, render) {
  const buttons = document.querySelectorAll(selector + ' button')
  function select(index) {
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)))
    render(index)
  }
  buttons.forEach((button, i) => button.onclick = () => select(i))
  select(0)
}
bindChoices('#roles', index => {
  document.querySelector('#request').textContent = index
    ? '팀 7 · 기타 파트 합류 신청'
    : '모임 7 · 밴드 동아리 가입 신청'
})
bindChoices('#timing', index => {
  document.querySelector('#round').textContent = index ? '재경기 · 영상 재생 중에 호스트 이탈' : '첫 경기 · 영상 재생 전에 호스트 이탈'
  const steps = ['경기 종료', '영상 시작', '영상 완료', '로비 복귀']
  steps.splice(index ? 2 : 1, 0, '호스트 이탈')
  document.querySelector('#flow').replaceChildren(...steps.map(text => {
    const item = document.createElement('li')
    item.textContent = text
    if (text === '호스트 이탈') item.className = 'accent'
    return item
  }))
})

function compare(id, examples, initial) {
  bindChoices('#' + id, index => {
    const [heading, explanation] = examples[index]
    const note = document.createElement('span')
    note.textContent = explanation
    document.getElementById(id + 'Result').replaceChildren(heading, note)
  })
  if (initial) document.querySelectorAll('#' + id + ' button')[initial].click()
}
compare('classify', [
  ['일반 8개 · 자세 분류 없음', '필수 분류를 찾지 못해 앱이 시작 단계에서 멈춰요.'],
  ['일반 8개 · 자세 0개', '앱은 열려도 자세를 선택하면 기술 목록이 비어 있어요.'],
  ['일반 0개 · 자세 8개', '앱이 열리고 해당 자세에서 기술 8개를 모두 찾을 수 있어요.']
])
compare('signup', [
  ['가입 시작', '계정을 만들고 프로필 입력으로 넘어가요.'],
  ['본인 확인 → 프로필 이어 쓰기', '계정이 이미 있으니 남은 프로필부터 마저 작성해요.'],
  ['로그인 → 홈', '이미 프로필이 있으니 바로 공연 일정을 볼 수 있어요.']
], 1)

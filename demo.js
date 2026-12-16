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

for (const button of document.querySelectorAll('#tk8 button')) {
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
  const steps = ['경기 종료', '영상 시작', '영상 완료', '로비 복귀']
  steps.splice(index ? 2 : 1, 0, '호스트 이탈')
  document.querySelector('#flow').replaceChildren(...steps.map(text => {
    const item = document.createElement('li')
    item.textContent = text
    if (text === '호스트 이탈') item.className = 'accent'
    return item
  }))
})

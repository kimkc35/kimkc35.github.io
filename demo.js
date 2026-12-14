const field = document.querySelector('#cmd')
const minutes = document.querySelector('#minutes')
function search() {
  const key = field.value.toLowerCase().replace(/\s+/g, '')
  const downForward = /^(?:3|↘|아래앞|d\/?f)\+?(?:rp|2|오른손)$/
  const found = downForward.test(key) ? 'd/f+2 · 오른쪽 아래 + 오른손'
    : key === '1+2' ? '1+2 · 양손 동시에'
    : key === '1,2' ? '1,2 · 왼손 다음 오른손'
    : '예제에 없는 입력입니다. 위 버튼을 눌러보세요.'
  document.querySelector('#match').textContent = found
}
function wake() {
  const time = '07:' + minutes.value.padStart(2, '0')
  document.querySelector('#late').textContent = time + (minutes.valueAsNumber > 5 ? ' · 지각' : ' · 허용 시간 이내')
}
for (const button of document.querySelectorAll('.chips button')) {
  button.onclick = () => { field.value = button.textContent; search() }
}
field.oninput = search
minutes.oninput = wake
search()
wake()
const events = document.querySelector('#events')
const shows = ['봄 정기 공연', '여름 합동 공연']
let active = 0
function list() {
  events.innerHTML = '<div class="chips"><button>내 팀</button><button>전체 모임</button></div><p></p><button>상세 보기 →</button>'
  const buttons = events.querySelectorAll('button')
  for(let i=0;i<2;i++){
    buttons[i].setAttribute('aria-pressed',String(i===active))
    buttons[i].onclick=()=>{active=i;list();events.querySelectorAll('button')[i].focus()}
  }
  events.querySelector('p').textContent = shows[active]
  buttons[2].onclick=()=>{
    events.innerHTML='<p></p><button>← 목록으로</button>'
    events.querySelector('p').textContent=shows[active]+(active?' · 8월 9일 오후 5시':' · 4월 4일 오후 6시')
    events.querySelector('button').onclick=()=>{list();events.querySelectorAll('button')[2].focus()}
    events.querySelector('button').focus()
  }
}
list()

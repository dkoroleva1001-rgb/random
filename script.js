const list1 = ["Олеся", "Даша", "АленаД", "АленаП", "Настя", "Дядя Лёша", "Тётя Оля", "СергейД", "Вадим"];
const list2 = ["Лёшка", "Аня", "Вика", "Маша", "Витя", "Миша"];

const input = document.getElementById('nameInput');
const btn = document.getElementById('showBtn');
const errorEl = document.getElementById('error');
const resultEl = document.getElementById('result');

// normalize for comparison: lowercase and remove spaces
function normalize(name){
  return name ? name.toString().trim().toLowerCase().replace(/\s+/g,'') : '';
}

function validate(){
  const val = input.value;
  const norm = normalize(val);
  if(!norm){
    errorEl.textContent = '';
    btn.disabled = true;
    return;
  }
  // check duplication against list1
  const dup = list1.some(n=>normalize(n) === norm);
  if(dup){
    errorEl.textContent = 'Это имя есть в списке 1 — введите другое имя.';
    btn.disabled = true;
    return;
  }
  errorEl.textContent = '';
  btn.disabled = false;
}

input.addEventListener('input', validate);

// pick random element
function pick(arr){
  return arr[Math.floor(Math.random()*arr.length)];
}

let used = false;
btn.addEventListener('click', ()=>{
  if(used) return;
  const name = input.value;
  if(!name || normalize(name)==='') return;

  // ensure the picked item from list1 is not equal (normalized) to the input
  let a = pick(list1);
  let attempts = 0;
  while(normalize(a) === normalize(name) && attempts < 10){
    a = pick(list1);
    attempts++;
  }
  const b = pick(list2);

  resultEl.innerHTML = `<strong>Результат:</strong> <div class="names">${a} — ${b}</div>`;

  // lock UI for one-time result
  used = true;
  btn.disabled = true;
  input.disabled = true;
});

// Snowflake generator
function makeSnowflake(){
  const el = document.createElement('div');
  el.className = 'snowflake';
  el.textContent = '❄';
  const size = Math.random() * 18 + 10; // 10 - 28px
  el.style.fontSize = size + 'px';
  el.style.left = Math.random() * 100 + 'vw';
  el.style.opacity = 0.6 + Math.random()*0.4;
  const duration = 6 + Math.random()*8; // 6-14s
  el.style.animation = `fall ${duration}s linear forwards`;
  // slight horizontal drift using transform translateX animated via JS
  el.style.transform = `translateY(-10vh)`;

  document.body.appendChild(el);

  // remove after animation
  setTimeout(()=>el.remove(), (duration+0.5)*1000);
}

// spawn multiple snowflakes at random intervals
function startSnow(count){
  for(let i=0;i<count;i++){
    setTimeout(makeSnowflake, Math.random()*3000);
  }
  // keep creating occasional snowflakes
  setInterval(()=>{
    // create 1-3 snowflakes each interval
    const c = 1 + Math.floor(Math.random()*3);
    for(let i=0;i<c;i++) makeSnowflake();
  }, 1500);
}

// initialize
validate();
startSnow(25);

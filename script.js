const EMOJIS = [
	'🍎','🍌','🍇','🍓','🍉','🍒'
];

const grid = document.getElementById('grid');
const movesEl = document.getElementById('moves');
const timerEl = document.getElementById('timer');
const restartBtn = document.getElementById('restart');

let cards = [];
let flipped = [];
let lockBoard = false;
let moves = 0;
let matchedPairs = 0;
let timer = null;
let seconds = 0;

function shuffle(array){
	for(let i = array.length -1; i>0; i--){
		const j = Math.floor(Math.random()*(i+1));
		[array[i], array[j]] = [array[j], array[i]];
	}
}

function buildBoard(){
	grid.innerHTML = '';
	const pairValues = EMOJIS.concat(EMOJIS);
	shuffle(pairValues);
	pairValues.forEach((val, idx) =>{
		const card = document.createElement('div');
		card.className = 'card';
		card.dataset.value = val;
		card.innerHTML = `
			<div class="card__inner">
				<div class="card__face card__front"></div>
				<div class="card__face card__back">${val}</div>
			</div>`;
		card.addEventListener('click', onCardClick);
		grid.appendChild(card);
	});
	cards = Array.from(document.querySelectorAll('.card'));
	moves = 0; matchedPairs = 0; seconds = 0;
	movesEl.textContent = `Moves: ${moves}`;
	timerEl.textContent = `Time: 0s`;
	stopTimer();
}

function startTimer(){
	if(timer) return;
	timer = setInterval(()=>{ seconds++; timerEl.textContent = `Time: ${seconds}s`; },1000);
}

function stopTimer(){
	if(timer) { clearInterval(timer); timer = null; }
}

function onCardClick(e){
	const card = e.currentTarget;
	if(lockBoard || card.classList.contains('flipped') || card.classList.contains('matched')) return;
	if(moves === 0 && seconds === 0) startTimer();
	card.classList.add('flipped');
	flipped.push(card);
	if(flipped.length === 2){
		moves++; movesEl.textContent = `Moves: ${moves}`;
		checkMatch();
	}
}

function checkMatch(){
	const [a,b] = flipped;
	const match = a.dataset.value === b.dataset.value;
	if(match){
		a.classList.add('matched'); b.classList.add('matched');
		matchedPairs++;
		flipped = [];
		if(matchedPairs === EMOJIS.length) onWin();
	} else {
		lockBoard = true;
		setTimeout(()=>{
			a.classList.remove('flipped'); b.classList.remove('flipped');
			flipped = [];
			lockBoard = false;
		},700);
	}
}

function onWin(){
	stopTimer();
	setTimeout(()=>{
		alert(`You win! Moves: ${moves}, Time: ${seconds}s`);
	},200);
}

function restart(){
	stopTimer();
	buildBoard();
}

restartBtn.addEventListener('click', restart);
window.addEventListener('load', buildBoard);


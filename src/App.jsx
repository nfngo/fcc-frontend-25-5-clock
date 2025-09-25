import { useEffect, useRef, useState } from 'react';
import Controller from './components/Controller';

import alarm from './assets/alarm-2.mp3';

const App = () => {
	const [breakLength, setBreakLength] = useState(5);
	const [sessionLength, setSessionLength] = useState(25);
	const [timerRunning, setTimerRunning] = useState(false);
	const [timer, setTimer] = useState(1500);
	const [currentTimer, setCurrentTimer] = useState('Session');
	const audioRef = useRef(null);

	const timerLabelColors = {
		Break: 'text-red-500',
		Session: 'text-green-500',
	};

	const handleReset = () => {
		setBreakLength(5);
		setSessionLength(25);
		setTimerRunning(false);
		setTimer(1500);
		setCurrentTimer('Session');
		audioRef.current.load();
	};

	const handleStartStop = () => {
		setTimerRunning((prev) => !prev);
	};

	useEffect(() => {
		if (timerRunning && timer > 0) {
			const timerInterval = setInterval(() => {
				setTimer((prev) => prev - 1);
			}, 1000);
			return () => clearInterval(timerInterval);
		} else if (timer === 0) {
			audioRef.current.play();
			audioRef.current.currentTime = 0;
			if (currentTimer === 'Session') {
				setCurrentTimer('Break');
				setTimer(breakLength * 60);
			}
			if (currentTimer === 'Break') {
				setCurrentTimer('Session');
				setTimer(sessionLength * 60);
			}
		}
	}, [timerRunning, currentTimer, timer, breakLength, sessionLength]);

	const formatTime = (time) => {
		const minutes = time / 60;
		const seconds = time % 60;

		const result = `${
			minutes > 9 ? Math.floor(minutes) : '0' + Math.floor(minutes)
		}:${seconds > 9 ? seconds : '0' + seconds}`;
		return result;
	};

	return (
		<main className='flex w-screen h-screen flex-col justify-center items-center gap-y-10 bg-linear-to-bl from-blue-950 to-sky-900 text-gray-200'>
			<section className='p-4'>
				<h1 className='text-5xl'>25 + 5 Clock</h1>
			</section>
			<section className='flex justify-between items-center w-1/2'>
				<Controller
					title='Break Length'
					length={breakLength}
					setLength={setBreakLength}
					section='break'
					timer={timer}
					setTimer={setTimer}
					timerRunning={timerRunning}
				/>
				<Controller
					title='Session Length'
					length={sessionLength}
					setLength={setSessionLength}
					section='session'
					timer={timer}
					setTimer={setTimer}
					timerRunning={timerRunning}
				/>
			</section>
			<section className='flex flex-col justify-center items-center gap-4 py-8 px-16 border-4 border-sky-800 rounded-4xl shadow-2xl'>
				<h2
					id='timer-label'
					className={`text-3xl ${timerLabelColors[currentTimer]}`}
				>
					{currentTimer}
				</h2>
				<p id='time-left' className='text-6xl'>
					{formatTime(timer)}
				</p>
				<audio ref={audioRef} id='beep' src={alarm} type='audio/mpeg'></audio>
			</section>
			<section className='flex justify-center items-center gap-4'>
				<button
					id='start_stop'
					className={`p-2 cursor-pointer ${
						timerRunning ? 'text-red-800' : 'text-green-800'
					}`}
					onClick={() => handleStartStop()}
				>
					<svg
						xmlns='http://www.w3.org/2000/svg'
						fill='none'
						viewBox='0 0 24 24'
						strokeWidth={1.5}
						stroke='currentColor'
						className='size-10'
					>
						<path
							strokeLinecap='round'
							strokeLinejoin='round'
							d='M21 7.5V18M15 7.5V18M3 16.811V8.69c0-.864.933-1.406 1.683-.977l7.108 4.061a1.125 1.125 0 0 1 0 1.954l-7.108 4.061A1.125 1.125 0 0 1 3 16.811Z'
						/>
					</svg>
				</button>
				<button
					id='reset'
					className='p-2 cursor-pointer text-amber-500'
					onClick={() => handleReset()}
				>
					<svg
						xmlns='http://www.w3.org/2000/svg'
						viewBox='0 0 24 24'
						fill='currentColor'
						className='size-8'
					>
						<path
							fillRule='evenodd'
							d='M4.755 10.059a7.5 7.5 0 0 1 12.548-3.364l1.903 1.903h-3.183a.75.75 0 1 0 0 1.5h4.992a.75.75 0 0 0 .75-.75V4.356a.75.75 0 0 0-1.5 0v3.18l-1.9-1.9A9 9 0 0 0 3.306 9.67a.75.75 0 1 0 1.45.388Zm15.408 3.352a.75.75 0 0 0-.919.53 7.5 7.5 0 0 1-12.548 3.364l-1.902-1.903h3.183a.75.75 0 0 0 0-1.5H2.984a.75.75 0 0 0-.75.75v4.992a.75.75 0 0 0 1.5 0v-3.18l1.9 1.9a9 9 0 0 0 15.059-4.035.75.75 0 0 0-.53-.918Z'
							clipRule='evenodd'
						/>
					</svg>
				</button>
			</section>
		</main>
	);
};

export default App;

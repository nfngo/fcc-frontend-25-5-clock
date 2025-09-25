const Controller = ({
	title,
	section,
	length,
	setLength,
	timerRunning,
	setTimer,
}) => {
	const handleIncrement = (instruction) => {
		if (instruction === 'increment' && !timerRunning && length < 60) {
			setLength((prev) => prev + 1);
			if (section === 'session') setTimer((length + 1) * 60);
		} else if (instruction === 'decrement' && !timerRunning && length > 1) {
			setLength((prev) => prev - 1);
			if (section === 'session') setTimer((length - 1) * 60);
		}
	};

	return (
		<article className='flex flex-col justify-center items-center gap-2'>
			<h2 id={`${section}-label`} className='text-3xl'>
				{title}
			</h2>
			<div className='flex justify-center items-center gap-x-4 text-3xl'>
				<button
					id={`${section}-increment`}
					className='cursor-pointer'
					onClick={() => handleIncrement('increment')}
				>
					<svg
						xmlns='http://www.w3.org/2000/svg'
						viewBox='0 0 24 24'
						fill='currentColor'
						className='size-6'
					>
						<path
							fillRule='evenodd'
							d='M11.47 2.47a.75.75 0 0 1 1.06 0l7.5 7.5a.75.75 0 1 1-1.06 1.06l-6.22-6.22V21a.75.75 0 0 1-1.5 0V4.81l-6.22 6.22a.75.75 0 1 1-1.06-1.06l7.5-7.5Z'
							clipRule='evenodd'
						/>
					</svg>
				</button>
				<p id={`${section}-length`}>{length}</p>
				<button
					id={`${section}-decrement`}
					className='cursor-pointer'
					onClick={() => handleIncrement('decrement')}
				>
					<svg
						xmlns='http://www.w3.org/2000/svg'
						viewBox='0 0 24 24'
						fill='currentColor'
						className='size-6'
					>
						<path
							fillRule='evenodd'
							d='M12 2.25a.75.75 0 0 1 .75.75v16.19l6.22-6.22a.75.75 0 1 1 1.06 1.06l-7.5 7.5a.75.75 0 0 1-1.06 0l-7.5-7.5a.75.75 0 1 1 1.06-1.06l6.22 6.22V3a.75.75 0 0 1 .75-.75Z'
							clipRule='evenodd'
						/>
					</svg>
				</button>
			</div>
		</article>
	);
};

export default Controller;

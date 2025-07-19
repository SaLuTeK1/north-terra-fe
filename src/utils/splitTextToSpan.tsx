export const splitTextToSpans = (text: string) => {
	return text.split('').map((char, index) => (
		<span
			key={index}
			style={{ display: 'inline-block', whiteSpace: 'pre' }}
		>
			{char}
		</span>
	))
}

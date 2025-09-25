import { useState, useCallback } from 'react';

export const useMultiToggle = <T extends string | number>(initial: T[] = []) => {
	const [openIds, setOpenIds] = useState<Set<T>>(new Set(initial));

	const isActive = useCallback((id: T) => openIds.has(id), [openIds]);

	const toggle = useCallback((id: T) => {
		setOpenIds(prev => {
			const next = new Set(prev);
			// eslint-disable-next-line @typescript-eslint/no-unused-expressions
			next.has(id) ? next.delete(id) : next.add(id);
			return next;
		});
	}, []);

	const open = useCallback((id: T) => {
		setOpenIds(prev => new Set(prev).add(id));
	}, []);

	const close = useCallback((id: T) => {
		setOpenIds(prev => {
			const next = new Set(prev);
			next.delete(id);
			return next;
		});
	}, []);

	const reset = useCallback(() => setOpenIds(new Set()), []);

	return { openIds, isActive, toggle, open, close, reset };
};

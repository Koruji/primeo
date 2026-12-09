import type { Simulation } from '~/types/api'
import { ApiError } from '~/types/auth'

/**
 * Anonymous simulation waiting to be attached to an account
 * (POST /simulations/{id}/claim, right after login or registration).
 */
const KEY = 'primeo:pending-simulation'

interface PendingSimulation {
	id: number
	claimToken: string
}

export function savePendingSimulation(simulation: Simulation) {
	if (!simulation.claimToken) return
	try {
		localStorage.setItem(KEY, JSON.stringify({ id: simulation.id, claimToken: simulation.claimToken } satisfies PendingSimulation))
	}
	catch {}
}

function readPendingSimulation(): PendingSimulation | null {
	try {
		const value = JSON.parse(localStorage.getItem(KEY) ?? 'null')
		return typeof value?.id === 'number' && typeof value?.claimToken === 'string' ? value : null
	}
	catch {
		return null
	}
}

function clearPendingSimulation() {
	try {
		localStorage.removeItem(KEY)
	}
	catch {}
}

/**
 * Attaches the pending anonymous simulation to the logged-in user, if any.
 * Never throws: a failed claim must not block login.
 */
export async function claimPendingSimulation() {
	if (import.meta.server) return
	const pending = readPendingSimulation()
	if (!pending) return
	try {
		await apiFetch<Simulation>(`/simulations/${pending.id}/claim`, { method: 'POST', body: { claimToken: pending.claimToken } })
		clearPendingSimulation()
	}
	catch (e) {
		// 404 / 409: expired, already claimed or unknown: nothing left to do
		if (e instanceof ApiError && (e.code === 'not_found' || e.code === 'conflict')) clearPendingSimulation()
	}
}

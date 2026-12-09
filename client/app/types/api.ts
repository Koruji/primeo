/**
 * Types mirroring the API contract (../../openapi.yaml, components.schemas).
 * Keep in sync with the contract when it changes.
 */

export type Role = 'ADMIN' | 'MERCHANT' | 'RENOVATION_PRO'

/** Roles allowed for public registration */
export type RegistrableRole = Exclude<Role, 'ADMIN'>

export interface CompanyInput {
	name: string
	siret?: string | null
	businessType: string
	department: string
	occupancyStatus: string
}

export interface Company extends CompanyInput {
	id: number
	createdAt: string
}

export interface BuildingInput {
	buildingAge: number
	roofAreaM2: number
	heatedAreaM2: number
	roofType: string
	roofOrientation: string
	roofObstacles?: string | null
	isClassifiedOrAbf: boolean
	monthlyElectricityBillEur: number
	annualConsumptionKwh: number
	heatingEnergy: string
	hotWaterInstallationType: string
	buildingType: string
	energyWorksDone: boolean
	interestedInStorage: boolean
	projectBudgeted: boolean
	quotesReceived: boolean
	desiredStartDelay: string
	mainGoal: string
	otherEnergyProjects?: string | null
}

export interface User {
	id: number
	email: string
	firstName: string
	lastName: string
	phone?: string | null
	profilImgUrl?: string | null
	role: Role
	company?: Company | null
	createdAt: string
}

export interface LoginRequest {
	email: string
	password: string
}

export interface RegisterRequest {
	email: string
	password: string
	firstName: string
	lastName: string
	phone?: string
	profilImgUrl?: string | null
	role: RegistrableRole
	gdprAccepted: boolean
	company?: CompanyInput
	building?: BuildingInput
}

export interface RefreshRequest {
	refreshToken: string
}

export interface AuthResponse {
	accessToken: string
	refreshToken: string
	/** Access token lifetime, in seconds */
	expiresIn: number
	user: User
}

export interface UserPage {
	content: User[]
	page: number
	size: number
	totalElements: number
	totalPages: number
}

export interface ApiErrorBody {
	status: number
	message: string
	errors?: { field?: string, message?: string }[]
}

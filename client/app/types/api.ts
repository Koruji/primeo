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

/* ---------- Simulations ---------- */

export type BusinessType = 'BAKERY' | 'RESTAURANT' | 'FOOD_STORE' | 'RETAIL' | 'PHARMACY' | 'GARAGE' | 'OFFICE_SERVICES' | 'HOTEL' | 'GYM' | 'OTHER'
export type BuildingType = 'COMMERCIAL' | 'TERTIARY' | 'MIXED' | 'OTHER'
export type HeatingEnergy = 'ELECTRICITY' | 'GAS' | 'FUEL_OIL' | 'WOOD'
export type OccupancyStatus = 'OWNER' | 'TENANT'
export type ClimateZone = 'H1' | 'H2' | 'H3'
export type TertiaryDecreeStatus = 'SUBJECT' | 'BORDERLINE' | 'NOT_SUBJECT'

export interface SimulationRequest {
	/** Metropolitan department code ('01'…'95', '2A', '2B') */
	department: string
	businessType: BusinessType
	buildingType: BuildingType
	roofAreaM2: number
	/** Defaults to the roof area on the server */
	heatedAreaM2?: number | null
	/** null = unknown */
	annualConsumptionKwh?: number | null
	heatingEnergy: HeatingEnergy
	hotWaterIncluded: boolean
	occupancyStatus: OccupancyStatus
}

export interface CeeResult {
	eligible: boolean
	operationCode: string
	kwhCumac: number
	premiumEur: number
}

export interface SolarResult {
	peakPowerKwc: number
	annualProductionKwh: number
	selfConsumptionRate: number
	installationCostEur: number
	selfConsumptionBonusEur: number
	annualSavingsEur: number
	paybackYears: number | null
	co2AvoidedKg25Years: number
}

export interface RateTableRef {
	id: number
	code: string
	/** ISO date */
	effectiveDate: string
}

export interface Simulation {
	id: number
	userId?: number | null
	/** Only for an anonymous simulation, in the creation response */
	claimToken?: string | null
	createdAt: string
	input: SimulationRequest
	climateZone: ClimateZone
	cee: CeeResult
	solar: SolarResult
	tertiaryDecree: { status: TertiaryDecreeStatus }
	rateTable: RateTableRef
	engineVersion: string
}

export interface SimulationPage {
	content: Simulation[]
	page: number
	size: number
	totalElements: number
	totalPages: number
}

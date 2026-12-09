import type { BuildingType, BusinessType, HeatingEnergy, OccupancyStatus, TertiaryDecreeStatus } from '~/types/api'

export interface SelectOption<T extends string = string> {
	value: T
	label: string
}

/** Simulator choices: values follow the API contract, labels are the French UI copy */
export const BUSINESS_TYPES: SelectOption<BusinessType>[] = [
	{ value: 'BAKERY', label: 'Boulangerie / pâtisserie' },
	{ value: 'RESTAURANT', label: 'Restaurant / café' },
	{ value: 'FOOD_STORE', label: 'Commerce alimentaire' },
	{ value: 'RETAIL', label: 'Commerce de détail' },
	{ value: 'PHARMACY', label: 'Pharmacie' },
	{ value: 'GARAGE', label: 'Garage' },
	{ value: 'OFFICE_SERVICES', label: 'Bureaux et services' },
	{ value: 'HOTEL', label: 'Hôtel' },
	{ value: 'GYM', label: 'Salle de sport' },
	{ value: 'OTHER', label: 'Autre activité' },
]

export const BUILDING_TYPES: SelectOption<BuildingType>[] = [
	{ value: 'COMMERCIAL', label: 'Local commercial' },
	{ value: 'TERTIARY', label: 'Bureaux' },
	{ value: 'MIXED', label: 'Mixte (commerce et bureaux ou logement)' },
	{ value: 'OTHER', label: 'Autre (atelier, entrepôt…)' },
]

export const HEATING_ENERGIES: SelectOption<HeatingEnergy>[] = [
	{ value: 'ELECTRICITY', label: 'Électricité (radiateurs, pompe à chaleur)' },
	{ value: 'GAS', label: 'Gaz' },
	{ value: 'FUEL_OIL', label: 'Fioul' },
	{ value: 'WOOD', label: 'Bois' },
]

export const OCCUPANCY_STATUSES: SelectOption<OccupancyStatus>[] = [
	{ value: 'OWNER', label: 'Propriétaire' },
	{ value: 'TENANT', label: 'Locataire' },
]

/** Draft wording, to be proofread by the founder */
export const TERTIARY_DECREE_MESSAGES: Record<TertiaryDecreeStatus, { title: string, text: string }> = {
	SUBJECT: {
		title: 'Votre local est concerné par le Décret tertiaire',
		text: 'À partir de 1 000 m², vous devez réduire la consommation d’énergie du bâtiment : -40 % en 2030, -50 % en 2040 et -60 % en 2050, par rapport à une année de référence.',
	},
	BORDERLINE: {
		title: 'Vous êtes peut-être concerné par le Décret tertiaire',
		text: 'Votre local fait entre 700 et 999 m². Si plusieurs bâtiments situés sur le même terrain dépassent ensemble 1 000 m², l’obligation s’applique.',
	},
	NOT_SUBJECT: {
		title: 'Vous n’êtes pas concerné par le Décret tertiaire',
		text: 'L’obligation de réduire la consommation d’énergie vise les bâtiments tertiaires de 1 000 m² et plus.',
	},
}

/** Metropolitan departments (the climate zones H1, H2, H3 only cover mainland France and Corsica) */
export const DEPARTMENTS: SelectOption[] = ([
	['01', 'Ain'], ['02', 'Aisne'], ['03', 'Allier'], ['04', 'Alpes-de-Haute-Provence'], ['05', 'Hautes-Alpes'],
	['06', 'Alpes-Maritimes'], ['07', 'Ardèche'], ['08', 'Ardennes'], ['09', 'Ariège'], ['10', 'Aube'],
	['11', 'Aude'], ['12', 'Aveyron'], ['13', 'Bouches-du-Rhône'], ['14', 'Calvados'], ['15', 'Cantal'],
	['16', 'Charente'], ['17', 'Charente-Maritime'], ['18', 'Cher'], ['19', 'Corrèze'], ['2A', 'Corse-du-Sud'],
	['2B', 'Haute-Corse'], ['21', 'Côte-d’Or'], ['22', 'Côtes-d’Armor'], ['23', 'Creuse'], ['24', 'Dordogne'],
	['25', 'Doubs'], ['26', 'Drôme'], ['27', 'Eure'], ['28', 'Eure-et-Loir'], ['29', 'Finistère'],
	['30', 'Gard'], ['31', 'Haute-Garonne'], ['32', 'Gers'], ['33', 'Gironde'], ['34', 'Hérault'],
	['35', 'Ille-et-Vilaine'], ['36', 'Indre'], ['37', 'Indre-et-Loire'], ['38', 'Isère'], ['39', 'Jura'],
	['40', 'Landes'], ['41', 'Loir-et-Cher'], ['42', 'Loire'], ['43', 'Haute-Loire'], ['44', 'Loire-Atlantique'],
	['45', 'Loiret'], ['46', 'Lot'], ['47', 'Lot-et-Garonne'], ['48', 'Lozère'], ['49', 'Maine-et-Loire'],
	['50', 'Manche'], ['51', 'Marne'], ['52', 'Haute-Marne'], ['53', 'Mayenne'], ['54', 'Meurthe-et-Moselle'],
	['55', 'Meuse'], ['56', 'Morbihan'], ['57', 'Moselle'], ['58', 'Nièvre'], ['59', 'Nord'],
	['60', 'Oise'], ['61', 'Orne'], ['62', 'Pas-de-Calais'], ['63', 'Puy-de-Dôme'], ['64', 'Pyrénées-Atlantiques'],
	['65', 'Hautes-Pyrénées'], ['66', 'Pyrénées-Orientales'], ['67', 'Bas-Rhin'], ['68', 'Haut-Rhin'], ['69', 'Rhône'],
	['70', 'Haute-Saône'], ['71', 'Saône-et-Loire'], ['72', 'Sarthe'], ['73', 'Savoie'], ['74', 'Haute-Savoie'],
	['75', 'Paris'], ['76', 'Seine-Maritime'], ['77', 'Seine-et-Marne'], ['78', 'Yvelines'], ['79', 'Deux-Sèvres'],
	['80', 'Somme'], ['81', 'Tarn'], ['82', 'Tarn-et-Garonne'], ['83', 'Var'], ['84', 'Vaucluse'],
	['85', 'Vendée'], ['86', 'Vienne'], ['87', 'Haute-Vienne'], ['88', 'Vosges'], ['89', 'Yonne'],
	['90', 'Territoire de Belfort'], ['91', 'Essonne'], ['92', 'Hauts-de-Seine'], ['93', 'Seine-Saint-Denis'],
	['94', 'Val-de-Marne'], ['95', 'Val-d’Oise'],
] as const).map(([value, name]) => ({ value, label: `${value} — ${name}` }))

export function departmentName(code: string) {
	return DEPARTMENTS.find(d => d.value === code)?.label.split(' — ')[1] ?? code
}

export function optionLabel<T extends string>(options: SelectOption<T>[], value: T) {
	return options.find(o => o.value === value)?.label ?? value
}

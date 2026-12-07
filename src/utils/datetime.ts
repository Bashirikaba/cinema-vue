export const CINEMA_TZ = 'Europe/Samara'
export const CINEMA_OFFSET = '+04:00'

/** Получить текущую дата в формате YYYY-MM-DD
 * @returns Строкова дата в формате YYYY-MM-DD
 */
export function todayIso(): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: CINEMA_TZ }).format(new Date())
}

/** Добавить дни к дате
 * @param iso Дата в формате YYYY-MM-DD
 * @param days Количество дней, которое нужно добавить
 * @returns Строкова дата в формате YYYY-MM-DD
 */
export function addDaysISO(iso: string, days: number): string {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(Date.UTC(y!, m! - 1, d! + days)).toISOString().slice(0, 10)
}

/** Получить начало и конец текущего дня в формате YYYY-MM-DD
 * @param iso Дата в формате YYYY-MM-DD
 * @returns Строковые начало и конец дня в формате YYYY-MM-DDTHH:mm:ss+Z
*/
export function dayRange(iso: string) {
  return {
    from: `${iso}T00:00:00${CINEMA_OFFSET}`,
    to:   `${iso}T23:59:59${CINEMA_OFFSET}`,
  }
}

/** Получить название дня недели 
 * @param iso Дата в формате YYYY-MM-DD
 * @returns Короткое название дня недели
 */ 
export function weekdayRu(iso: string) {
  const [y, m, d] = iso.split('-').map(Number)
  const date = new Date(Date.UTC(y!, m! - 1, d))
  return new Intl.DateTimeFormat('ru-RU', { weekday: 'short', timeZone: 'UTC' }).format(date)
}

/** Получить день и месяц
 * @param iso Дата в формате YYYY-MM-DD
 * @returns dd.MM
 */ 
export function dayAndMonth(iso: string): string {
  return `${iso.slice(8, 10)}.${iso.slice(5, 7)}`
}
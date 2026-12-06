export type KoreanJosaType =
  | '은/는'
  | '이/가'
  | '을/를'
  | '과/와'
  | '으로/로'
  | '이에요/예요'
  | '이니까/니까';

/**
 * Determines final consonant (받침) properties for a non-negative integer
 * when read in Sino-Korean (일, 이, 삼, 사, 오, 육, 칠, 팔, 구, 십...).
 */
function getSinoBatchim(n: number): { hasBatchim: boolean; isRieul: boolean } {
  const abs = Math.abs(Math.trunc(n));
  if (abs === 0) {
    // 영 (ㅇ 받침)
    return { hasBatchim: true, isRieul: false };
  }
  const lastDigit = abs % 10;
  if (lastDigit === 0) {
    // 십(ㅂ), 백(ㄱ), 천(ㄴ), 만(ㄴ) — all have non-ㄹ 받침
    return { hasBatchim: true, isRieul: false };
  }
  // 1(일:ㄹ), 3(삼:ㅁ), 6(육:ㄱ), 7(칠:ㄹ), 8(팔:ㄹ)
  const hasBatchim = lastDigit === 1 || lastDigit === 3 || lastDigit === 6 || lastDigit === 7 || lastDigit === 8;
  const isRieul = lastDigit === 1 || lastDigit === 7 || lastDigit === 8;
  return { hasBatchim, isRieul };
}

function pickJosa(hasBatchim: boolean, isRieul: boolean, type: KoreanJosaType): string {
  switch (type) {
    case '은/는':
      return hasBatchim ? '은' : '는';
    case '이/가':
      return hasBatchim ? '이' : '가';
    case '을/를':
      return hasBatchim ? '을' : '를';
    case '과/와':
      return hasBatchim ? '과' : '와';
    case '으로/로':
      return hasBatchim && !isRieul ? '으로' : '로';
    case '이에요/예요':
      return hasBatchim ? '이에요' : '예요';
    case '이니까/니까':
      return hasBatchim ? '이니까' : '니까';
  }
}

/**
 * Attaches the grammatically natural Korean postposition to a Sino-Korean number.
 * Examples: josaNumber(3, '으로/로') -> '3으로', josaNumber(2, '을/를') -> '2를'
 */
export function josaNumber(n: number, type: KoreanJosaType): string {
  const { hasBatchim, isRieul } = getSinoBatchim(n);
  return `${n}${pickJosa(hasBatchim, isRieul, type)}`;
}

/**
 * Attaches the grammatically natural Korean postposition to a fraction `numerator/denominator`.
 * In Korean, `a/b` is read as `b분의 a`, so the postposition follows the numerator's reading.
 * Examples: josaFraction(2, 3, '과/와') -> '2/3와', josaFraction(1, 2, '과/와') -> '1/2과'
 */
export function josaFraction(numerator: number, denominator: number, type: KoreanJosaType): string {
  const { hasBatchim, isRieul } = getSinoBatchim(numerator);
  return `${numerator}/${denominator}${pickJosa(hasBatchim, isRieul, type)}`;
}

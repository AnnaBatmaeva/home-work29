
const { ageClassification, weekFn } = require('../main');


describe('ageClassification', () => {
    test('wrong less value 1', () => {
        expect(ageClassification(-1)).toBe(null);
    });
    test('wrong less value 2', () => {
        expect(ageClassification(0)).toBe(null);
    });
    test('Childhood 1', () => {
        expect(ageClassification(1)).toBe('Дитинство');
    });
    test('Childhood 2', () => {
        expect(ageClassification(24)).toBe('Дитинство');
    });
    test('Youth 1', () => {
        expect(ageClassification(24.01)).toBe('Молодість');
    });
    test('Youth 2', () => {
        expect(ageClassification(44)).toBe('Молодість');
    });
    test('Maturity 1', () => {
        expect(ageClassification(44.01)).toBe('Зрілість');
    });
    test('Maturity 2', () => {
        expect(ageClassification(65)).toBe('Зрілість');
    });
    test('Eld 1', () => {
        expect(ageClassification(65.1)).toBe('Старість');
    });
    test('Eld 2', () => {
        expect(ageClassification(75)).toBe('Старість');
    });
    test('Longevity 1', () => {
        expect(ageClassification(75.01)).toBe('Довголіття');
    });
    test('Longevity 2', () => {
        expect(ageClassification(90)).toBe('Довголіття');
    });
    test('Record 1', () => {
        expect(ageClassification(90.01)).toBe('Рекорд');
    });
    test('Record 2', () => {
        expect(ageClassification(122)).toBe('Рекорд');
    });
    test('wrong more value 1', () => {
        expect(ageClassification(122.01)).toBe(null);
    });
    test('wrong more value 2', () => {
        expect(ageClassification(150)).toBe(null);
    });

});

describe('weekFn', () => {
    test('Monday', () => {
        expect(weekFn(1)).toBe('Понеділок');
    });
    test('Tuesday', () => {
        expect(weekFn(2)).toBe("Вівторок");
    });
    test('Wednesday', () => {
        expect(weekFn(3)).toBe('Середа');
    });
    test('Thursday', () => {
        expect(weekFn(4)).toBe('Четвер');
    });
    test('Friday', () => {
        expect(weekFn(5)).toBe('П\'ятниця');
    });
    test('Saturday', () => {
        expect(weekFn(6)).toBe('Субота');
    });
    test('Sunday ', () => {
        expect(weekFn(7)).toBe('Неділя');
    });
    test('wrong value 1', () => {
        expect(weekFn(9)).toBe(null);
    });
    test('wrong value 2', () => {
        expect(weekFn(1.5)).toBe(null);
    });
    test('wrong value 3', () => {
        expect(weekFn('2')).toBe(null);
    });

});
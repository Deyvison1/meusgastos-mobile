import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export class CustomValidators {
  /**
   * Validator que impede valor zero
   * @returns ValidatorFn
   */
  static nonZero(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value) {
        return null; // deixa o required cuidar do campo vazio
      }

      // Remove tudo que não é número e transforma em decimal
      const numericValue =
        parseFloat(control.value.toString().replace(/\D/g, '')) / 100;

      if (isNaN(numericValue) || numericValue <= 0) {
        return { nonZero: true };
      }

      return null;
    };
  }
}

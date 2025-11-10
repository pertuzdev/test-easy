import { object, string, ref, number } from 'yup';
import valid from 'card-validator';

const emailRegex = new RegExp(
  /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
);

// Validación común para phoneNumber
const phoneNumberValidation = number()
  .min(8, 'El número de teléfono debe tener al menos 8 caracteres.')
  .required('El número de teléfono es requerido.')
  .typeError('El número de teléfono debe ser un número.');

export const loginSchema = object().shape({
  password: string().required('La contraseña es requerida.'),
  email: string()
    .trim()
    .email('El correo es incorrecto.')
    .min(3, 'El correo es incorrecto.')
    .required('El correo es requerido.'),
});

export const forgotSchema = object().shape({
  email: string()
    .trim()
    .email('El correo es incorrecto.')
    .min(3, 'El correo es incorrecto.')
    .required('El correo es requerido.'),
});

export const signupSchema = (isDuiRequired = false) => object().shape({
  confirmPassword: string()
    .min(8, 'La contraseña debe tener al menos 8 caracteres.')
    .oneOf([ref('password'), null], 'Las contraseñas no coinciden.')
    .required('Las contraseñas no coinciden.'),
  password: string()
    .min(8, 'La contraseña debe tener 8 caracteres.')
    .matches(/[0-9]/, 'La contraseña requiere un número.')
    .matches(/[a-z]/, 'La contraseña requiere una letra minúscula.')
    .matches(/[A-Z]/, 'La contraseña requiere una letra mayúscula.')
    .matches(/[^\w]/, 'La contraseña requiere un símbolo.')
    .required('La contraseña es requerida.'),
  email: string()
    .email('El correo es incorrecto.')
    .min(3, 'El correo es incorrecto.')
    .required('El correo es requerido.')
    .matches(emailRegex, 'El correo es incorrecto.'),
  lastName: string()
    .required('Se requiere apellido.')
    .max(25, 'el apellido debe tener menos de 26 caracteres.')
    .matches(/^[aA-zZ\s]+$/, 'Solo se permiten letras en el nombre.'),
  firstName: string()
    .max(25, 'el nombre debe tener menos de 26 caracteres.')
    .required('Se requiere el primer nombre.')
    .matches(/^[aA-zZ\s]+$/, 'Solo se permiten letras en el nombre.'),
  identifyCode: isDuiRequired
    ? string().required('Es necesario un número de identificación.')
    : string(),
});

export const accountProfileSchema = object().shape({
  height: number()
    .positive('La altura debe ser un número positivo.')
    .typeError('la altura debe ser un número.')
    .transform((value, originalValue) => (/\s/.test(originalValue) ? NaN : value)),
  weight: number()
    .positive('La peso debe ser un número positivo.')
    .typeError('el peso debe ser un numero.')
    .transform((value, originalValue) => (/\s/.test(originalValue) ? NaN : value)),
});

export const changePasswordSchema = object().shape({
  currentPassword: string().required('Se requiere contraseña actual.'),
  newPassword: string()
    .min(8, 'La contraseña debe tener 8 caracteres.')
    .matches(/[0-9]/, 'La contraseña requiere un número.')
    .matches(/[a-z]/, 'La contraseña requiere una letra minúscula.')
    .matches(/[A-Z]/, 'La contraseña requiere una letra mayúscula.')
    .matches(/[^\w]/, 'La contraseña requiere un símbolo.')
    .required('La contraseña es requerida.'),
  confirmPassword: string()
    .min(8, 'La contraseña debe tener al menos 8 caracteres.')
    .oneOf([ref('newPassword'), null], 'Las contraseñas no coinciden.')
    .required('confirmar Se requiere contraseña.'),
});

export const ProfileSchema = object().shape({
  firstName: string()
    .max(25, 'El nombre debe tener menos de 26 caracteres.')
    .required('Se requiere el primer nombre.')
    .matches(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/, 'Solo se permiten letras en el nombre.'),
  lastName: string()
    .max(25, 'El nombre debe tener menos de 26 caracteres.')
    .required('Se requiere el primer nombre.')
    .matches(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/, 'Solo se permiten letras en el nombre.'),
  email: string()
    .email('El correo es incorrecto.')
    .required('El correo es requerido.')
    .min(3, 'El correo es incorrecto.'),
  phoneNumber: phoneNumberValidation,
});

export const MedicalSchema = object().shape({
  height: number()
    .positive('La altura debe ser un número positivo.')
    .typeError('la altura debe ser un número.')
    .transform((value, originalValue) => (/\s/.test(originalValue) ? NaN : value)),
});

// Beneficiary
export const AdultBeneficiarySchema = object().shape({
  email: string()
    .email('El correo es incorrecto.')
    .required('El correo es requerido.')
    .min(3, 'El correo es incorrecto.'),
});

export const CancelPlanSubscribeSchema = object().shape({
  subscribeReason: string().required('razón requerida.'),
});

export const CancelPlanOtherReasonSchema = object().shape({
  otherReason: string().required('razón requerida.'),
});

export const CancelPlanUnSubscribeSchema = object().shape({
  UnsubscribeReason: string().required('razón requerida.'),
});

export const YoungerBeneficiarySchema = object().shape({
  younger_firstName: string()
    .max(25, 'el nombre debe tener menos de 26 caracteres.')
    .required('Se requiere el primer nombre.'),
  younger_lastName: string()
    .max(25, 'el nombre debe tener menos de 26 caracteres.')
    .required('Se requiere el primer nombre.'),
  email: string()
    .email('El correo es incorrecto.')
    .required('El correo es requerido.')
    .min(3, 'El correo es incorrecto.'),
  height: number()
    .required('se requiere altura.')
    .positive('La altura debe ser un número positivo')
    .typeError('la altura debe ser un número.')
    .transform((value, originalValue) => (/\s/.test(originalValue) ? NaN : value)),
  weight: number()
    .required('se requiere peso.')
    .positive('La peso debe ser un número positivo.')
    .typeError('el peso debe ser un numero.')
    .transform((value, originalValue) => (/\s/.test(originalValue) ? NaN : value)),
});

//  Payment Card Validations

// Extra Test Cases

//  Check the card number is valid or not
const isValidCardNumber = (value) => {
  const cardNumber = value ? String(value).replace(/\s/g, '') : '';

  const validationResult = valid.number(cardNumber);
  return validationResult.isValid;
};

// Check the month is expired or not
const isValidMoth = (value) => {
  const validMonth = valid.expirationMonth(value);
  return validMonth.isValid;
};

// Check the year is expired or not
const isValidYear = (value) => {
  const validYear = valid.expirationYear(value);
  return validYear.isValid;
};

// Check the year is expired or not
const isValidCvv = (value) => {
  const validCvv = valid.cvv(value, 3);
  return validCvv.isValid;
};

export const PaymentCardSchema = object().shape({
  cardholderName: string()
    .max(25, 'el nombre debe tener menos de 26 caracteres.')
    .required('Se requiere el primer nombre.')
    .matches(/^[aA-zZ\s]+$/, 'Solo se permiten letras en el nombre.'),
  cardNumber: number()
    .test('isValidCardNumber', 'Tarjeta no valida.', isValidCardNumber)
    .required('El número de tarjeta es obligatorio.'),
  // To be changed in the case if number is not work (default is string)
  cvv: string().required('se requiere cvv.').test('isValidcvv', 'Cvv no es válida.', isValidCvv),
  expMonth: string()
    .test('isValidMonth', 'Por favor ingrese el mes de vencimiento.', isValidMoth)
    .required('se requiere mes de vencimiento.'),
  expYear: string()
    .test('isValidYear', 'Por favor ingrese el año de vencimientor.', isValidYear)
    .required('año de vencimiento requerido.')
    .min(4, 'el año debe tener 4 dígitos.'),
  address: string().required('La dirección es necesaria.').max(60, 'máximo 60 palabras.'),
  city: string().required('se requiere ciudad.').max(60, 'máximo 60 palabras.'),
});

// Address Validation
export const AddresssValidation = object().shape({
  address: string()
    .required('La dirección es necesaria.')
    .min(5, 'La dirección debe contener 5 letras.'),
  houseNum: string()
    .required('Se requiere el número de casa.')
    .min(2, 'El número de casa debe contener 2 letras.'),
  municipality: string().required('municipio es campo obligatorio.'),
  department: string().required('se requiere departamento.'),
});

export const couponsValidation = object().shape({
  couponValue: string().required('Se requiere cupón.'),
});

export const contactNumberValidation = object().shape({
  phoneNumber: phoneNumberValidation,
});

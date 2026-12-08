import * as Yup from 'yup';

export type AppointmentFormValues = {
  name: string;
  phone: string;
  time: string;
  email: string;
  comment: string;
};

export const appointmentFormSchema: Yup.ObjectSchema<AppointmentFormValues> =
  Yup.object({
    name: Yup.string()
      .trim()
      .min(2, "Ім'я має містити щонайменше 2 символи")
      .max(50, "Ім'я має містити не більше 50 символів")
      .required("Введіть ім'я"),

    phone: Yup.string()
      .trim()
      .test('phone-length', 'Введіть коректний номер телефону', value => {
        const digits = value?.replace(/\D/g, '') ?? '';
        return digits.length >= 10 && digits.length <= 15;
      })
      .required('Введіть номер телефону'),

    time: Yup.string()
      .required('Оберіть час зустрічі')
      .matches(/^([01]\d|2[0-3]):[0-5]\d$/, 'Оберіть коректний час'),

    email: Yup.string()
      .trim()
      .email('Введіть коректну електронну адресу')
      .max(64, 'Пошта має містити не більше 64 символів')
      .required('Введіть електронну адресу'),

    comment: Yup.string()
      .trim()
      .max(500, 'Коментар має містити не більше 500 символів')
      .required('Введіть коментар'),
  });

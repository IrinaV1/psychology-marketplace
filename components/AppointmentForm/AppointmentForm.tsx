'use client';

import Image from 'next/image';
import Button from '../Button/Button';
import css from './AppointmentForm.module.css';
import TimePicker from '../TimePicker/TimePicker';
import {
  appointmentFormSchema,
  AppointmentFormValues,
} from './appointmentForm-schema';
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';

import toast from 'react-hot-toast';
import { addAppointment } from '@/lib/firebase/database';
import { Appointment, Psychologist } from '@/types/psychologist';
type AppointmentFormProps = {
  psychologistId: Psychologist;
  onClose: () => void;
};

export default function AppointmentForm({
  psychologistId,
  onClose,
}: AppointmentFormProps) {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<AppointmentFormValues>({
    resolver: yupResolver(appointmentFormSchema),
    mode: 'onChange',
    defaultValues: {
      name: '',
      phone: '',
      time: '09:30',
      email: '',
      comment: '',
    },
  });
  const onSubmit = async (data: AppointmentFormValues) => {
    try {
      const appointment: Appointment = {
        ...data,
        psychologistId: psychologistId.id,
        createdAt: Date.now(),
      };

      await addAppointment(appointment);

      toast.success('Your appointment request has been sent successfully!');
      onClose();
    } catch (error) {
      console.error('Failed to create appointment:', error);
      toast.error('Failed to send appointment request');
    }
  };
  return (
    <div className={css.mainContent}>
      <div className={css.containerTitle}>
        <h1 className={css.formTitle}>
          Make an appointment with a psychologists
        </h1>
        <p className={css.formText}>
          You are on the verge of changing your life for the better. Fill out
          the short form below to book your personal appointment with a
          professional psychologist. We guarantee confidentiality and respect
          for your privacy.
        </p>
      </div>
      <div className={css.containerPsychologists}>
        <Image
          className={css.appointmentAvatar}
          src={psychologistId.avatar_url || '/user.jpg'}
          alt={psychologistId.name || 'Psychologist'}
          width={44}
          height={44}
        />
        <div className={css.wrapperAbout}>
          <p className={css.profession}>Psychologist</p>
          <p className={css.userName}>{psychologistId.name}</p>
        </div>
      </div>
      <form onSubmit={handleSubmit(onSubmit)} className={css.form} noValidate>
        <div className={css.formGroup}>
          <label htmlFor="name" className={css.visuallyHidden}>
            Name
          </label>
          <input
            id="name"
            type="text"
            className={css.input}
            placeholder="Name"
            {...register('name')}
          />
          {errors.name && <p className={css.error}>{errors.name.message}</p>}
        </div>

        <div className={css.formRow}>
          <div className={css.formGroup}>
            <label htmlFor="phone" className={css.visuallyHidden}>
              Phone
            </label>
            <input
              id="phone"
              type="tel"
              className={`${css.phone} ${css.input}`}
              placeholder="+380"
              {...register('phone')}
            />
            {errors.phone && (
              <p className={css.error}>{errors.phone.message}</p>
            )}
          </div>

          <div className={css.formGroup}>
            <label htmlFor="time" className={css.visuallyHidden}>
              Meeting time
            </label>
            <input
              id="time"
              type="text"
              value={watch('time')}
              className={`${css.time} ${css.input}`}
              readOnly
            />
            <input type="hidden" {...register('time')} />
            <TimePicker
              time={watch('time')}
              onTimeChange={value => {
                setValue('time', value, {
                  shouldValidate: true,
                  shouldDirty: true,
                });
              }}
            />
            {errors.time && <p className={css.error}>{errors.time.message}</p>}
          </div>
        </div>

        <div className={css.formGroup}>
          <label htmlFor="email" className={css.visuallyHidden}>
            Email
          </label>
          <input
            id="email"
            type="email"
            className={css.input}
            placeholder="Email"
            {...register('email')}
          />
          {errors.email && <p className={css.error}>{errors.email.message}</p>}
        </div>

        <div className={css.formGroup}>
          <label htmlFor="comment" className={css.visuallyHidden}>
            Comment
          </label>
          <div className={css.commentWrapper}>
            <textarea
              id="comment"
              className={`${css.textarea} ${css.input}`}
              placeholder="Comment"
              {...register('comment')}
            />
            {errors.comment && (
              <p className={css.error}>{errors.comment.message}</p>
            )}
          </div>
        </div>

        <div className={css.actions}>
          <Button type="submit" className={css.btnAppointment}>
            Send
          </Button>
        </div>
      </form>
    </div>
  );
}

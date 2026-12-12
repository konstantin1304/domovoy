import { useMemo, useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { Alert, Box, Button, TextField } from '@mui/material';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router';
import { useTranslation } from 'react-i18next';

import { useAppDispatch } from '@/app/store/hooks';
import { setMockSession } from '@/entities/session/model/sessionSlice';
import {
  createMockAuthenticatedSession,
  persistMockSession,
} from '@/entities/session/model/mockSessionStorage';
import { createLoginSchema, type LoginFormValues } from '@/pages/login/loginSchema';
import { isMockAuthEnabled } from '@/shared/config/mockAuth';

export function LoginPage() {
  const [notice, setNotice] = useState(false);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { t } = useTranslation('auth');
  const loginSchema = useMemo(
    () => createLoginSchema({ email: t('validation.email'), password: t('validation.password') }),
    [t],
  );
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({ resolver: zodResolver(loginSchema) });

  function onSubmit(values: LoginFormValues) {
    if (!isMockAuthEnabled()) {
      setNotice(true);
      return;
    }

    const mockSession = createMockAuthenticatedSession(values.email);
    persistMockSession(mockSession);
    dispatch(setMockSession(mockSession));
    navigate('/dashboard', { replace: true });
  }

  return (
    <Box component="form" className="login-form" noValidate onSubmit={handleSubmit(onSubmit)}>
      <span className="eyebrow">{t('login.eyebrow')}</span>
      <h1>{t('login.title')}</h1>
      <p className="login-form__subhead">{t('login.subtitle')}</p>
      <Box className="login-form__fields">
        <TextField
          {...register('email')}
          label={t('login.emailLabel')}
          type="email"
          autoComplete="email"
          error={Boolean(errors.email)}
          helperText={errors.email ? t('validation.email') : undefined}
          fullWidth
        />
        <TextField
          {...register('password')}
          label={t('login.passwordLabel')}
          type="password"
          autoComplete="current-password"
          error={Boolean(errors.password)}
          helperText={errors.password ? t('validation.password') : undefined}
          fullWidth
        />
        <Button
          className="login-form__submit"
          type="submit"
          variant="contained"
          disabled={isSubmitting}
          fullWidth
        >
          {t('login.continue')}
        </Button>
      </Box>
      {notice && (
        <Alert className="login-form__notice" severity="info">
          {t('login.signInUnavailable')}
        </Alert>
      )}
      <p className="login-form__notice">{t('login.accessHelp')}</p>
    </Box>
  );
}

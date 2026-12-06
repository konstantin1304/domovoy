import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { Alert, Box, Button, TextField } from '@mui/material';
import { useForm } from 'react-hook-form';

import { loginSchema, type LoginFormValues } from '@/pages/login/loginSchema';

export function LoginPage() {
  const [notice, setNotice] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({ resolver: zodResolver(loginSchema) });

  function onSubmit() {
    setNotice(true);
  }

  return (
    <Box component="form" className="login-form" noValidate onSubmit={handleSubmit(onSubmit)}>
      <span className="eyebrow">WELCOME BACK</span>
      <h1>Good to see you.</h1>
      <p className="login-form__subhead">Sign in to your community workspace.</p>
      <Box className="login-form__fields">
        <TextField
          {...register('email')}
          label="Work email"
          type="email"
          autoComplete="email"
          error={Boolean(errors.email)}
          helperText={errors.email?.message}
          fullWidth
        />
        <TextField
          {...register('password')}
          label="Password"
          type="password"
          autoComplete="current-password"
          error={Boolean(errors.password)}
          helperText={errors.password?.message}
          fullWidth
        />
        <Button
          className="login-form__submit"
          type="submit"
          variant="contained"
          disabled={isSubmitting}
          fullWidth
        >
          Continue
        </Button>
      </Box>
      {notice && (
        <Alert className="login-form__notice" severity="info">
          Sign-in will be available when the backend authentication service is connected.
        </Alert>
      )}
      <p className="login-form__notice">
        Need access? Ask your community administrator for an invitation.
      </p>
    </Box>
  );
}
